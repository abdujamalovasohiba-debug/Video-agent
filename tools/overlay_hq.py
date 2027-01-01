"""Yozuvlarni asl video ustiga bitta siqish bilan qo'yadi (sifat yo'qolmasin).

Oddiy `agent.py` yo'li videoni bir necha marta qayta siqadi; bu yerda shaffof qatlam
(ProRes 4444) alohida chiqadi va asl faylga bir martada qo'yiladi, ovoz o'zgarmaydi.

python tools/overlay_hq.py asl.mov reja.json chiqish.mp4 [--mb 28 | --crf 17] [--top-shade 0.6] [--overlay qatlam.mov]
"""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from video_agent.config import MotionConfig  # noqa: E402
from video_agent.motion import MotionJob, MotionText, RemotionRenderer  # noqa: E402

p = argparse.ArgumentParser()
p.add_argument("src"); p.add_argument("plan"); p.add_argument("out")
p.add_argument("--mb", type=float, help="fayl hajmi chegarasi (2-pass)")
p.add_argument("--crf", type=int, default=17)
p.add_argument("--preset", default="medium")
p.add_argument("--top-shade", type=float, default=0.6, help="tepa soyasi kuchi, 0 - yo'q")
p.add_argument("--overlay", help="tayyor qatlam: bor bo'lsa ishlatiladi, yo'q bo'lsa shu yerga yoziladi")
p.add_argument("--patch", action="append", default=[], help="video@x,y,kadr - tuzatilgan bo'lak (yuz xira, o'chirilgan yozuv), takrorlash mumkin")
a = p.parse_args()

info = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate:format=duration",
                                  "-of", "json", a.src], capture_output=True, text=True, check=True).stdout)
dur = float(info["format"]["duration"])
work = Path(tempfile.mkdtemp(prefix="overlay_hq_"))
layer = Path(a.overlay).resolve() if a.overlay else work / "layer.mov"
if not layer.exists():
    job = MotionJob("9x16", "ExpertOverlay", (1080, 1920), 30, dur, layer.with_suffix(""), alpha=True,
                    props={"items": json.loads(Path(a.plan).read_text(encoding="utf-8"))["items"]})
    RemotionRenderer().render_all([job], MotionConfig(), MotionText())

fc = "[0:v]fps=30,scale=1080:1920:flags=lanczos,setsar=1[b0];"
extra = []
for i, spec in enumerate(a.patch):
    f, pos = spec.rsplit("@", 1)
    x, y, n = pos.split(",")
    extra += ["-i", f]
    fc += (f"[{i + 2}:v]setpts=N/30/TB+{n}/30/TB,format=yuv420p[p{i}];"
           f"[b{i}][p{i}]overlay={x}:{y}:eof_action=pass[b{i + 1}];")
fc += f"[b{len(a.patch)}]null[b];"
if a.top_shade > 0:
    fc += (f"color=black:s=1080x1920:r=30,format=rgba,geq=r=0:g=0:b=0:a='if(lt(Y,520),pow((520-Y)/520,1.4)*{a.top_shade}*255,0)',"
           "trim=end_frame=1,loop=-1:1:0,setpts=N/30/TB[g];[b][g]overlay=shortest=1[b2];")
else:
    fc += "[b]null[b2];"
fc += "[1:v]format=yuva444p10le[l];[b2][l]overlay=eof_action=pass,format=yuv420p[v]"
base = ["ffmpeg", "-v", "error", "-y", "-i", a.src, "-i", str(layer), *extra, "-filter_complex", fc, "-map", "[v]",
        "-c:v", "libx265", "-preset", a.preset, "-tag:v", "hvc1", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709"]
audio = ["-map", "0:a?", "-c:a", "copy", "-t", f"{dur:.3f}", "-movflags", "+faststart", a.out]
if a.mb:
    rate = f"{int(a.mb * 8e6 / dur / 1000) - 160}k"
    log = f"log-level=error:stats={work / 'x265.log'}"
    subprocess.run([*base, "-b:v", rate, "-x265-params", f"pass=1:{log}", "-an", "-f", "null", "/dev/null"], check=True)
    subprocess.run([*base, "-b:v", rate, "-x265-params", f"pass=2:{log}", *audio], check=True)
else:
    subprocess.run([*base, "-crf", str(a.crf), "-x265-params", "log-level=error", *audio], check=True)
print("tayyor:", a.out, f"{Path(a.out).stat().st_size / 1e6:.1f} MB")
