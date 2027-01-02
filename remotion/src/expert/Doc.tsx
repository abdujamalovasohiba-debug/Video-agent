import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {Item} from './types';

// "Hujjatli tarix" referensi (asos.arch uslubi): markazda KATTA Montserrat qatorlar (oq + to'q sariq),
// yozuv mashinkasidek chiqadigan qog'oz lenta, qizil ramkali yorliq, yashil "skaner" HUD, qora yakuniy kadr.
type P<T> = {item: T; u: number; w: number; h: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ORANGE = '#F7931E';
const useNow = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {now: frame / fps, fps};
};
const fade = (now: number, s: number, e: number) =>
  Math.min(interpolate(now, [s, s + 0.12], [0, 1], clamp), interpolate(now, [e - 0.15, e], [1, 0], clamp));
const shadow = (u: number) => `0 ${4 * u}px ${18 * u}px rgba(0,0,0,0.55), 0 ${2 * u}px ${4 * u}px rgba(0,0,0,0.45)`;

// KATTA qatorlar: har biri o'z vaqtida sakrab chiqadi (scale 0.7 -> 1.06 -> 1).
export const DTitle: React.FC<P<Extract<Item, {type: 'dtitle'}>>> = ({item, u, w, h}) => {
  const {now, fps} = useNow();
  return (
    <AbsoluteFill style={{opacity: fade(now, item.start, item.end)}}>
      <div style={{position: 'absolute', top: h * (item.top ?? 0.4), left: w * 0.05, right: w * 0.05, textAlign: 'center',
                   fontFamily: 'Montserrat', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.02}}>
        {item.lines.map((ln, i) => {
          const s = spring({frame: (now - ln.t) * fps, fps, config: {damping: 11, mass: 0.55}});
          return (
            <div key={i} style={{fontSize: (ln.size ?? 92) * u, color: ln.color === 'orange' ? ORANGE : ln.color ?? '#FFFFFF',
                                 textShadow: shadow(u), transform: `scale(${0.7 + 0.3 * s})`, opacity: Math.min(1, s * 2),
                                 letterSpacing: 1 * u}}>
              {ln.w}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Krem qog'oz lenta (yirtiq chetli), ichida mono shriftda yozuv mashinkasidek chiqadigan 1-2 qator.
export const DPaper: React.FC<P<Extract<Item, {type: 'dpaper'}>>> = ({item, u, w, h}) => {
  const {now} = useNow();
  const p = interpolate(now, [item.start, item.start + 0.3], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const typed = (txt: string, t0: number) => txt.slice(0, Math.max(0, Math.floor((now - t0) / 0.05)));
  const teeth = Array.from({length: 24}, (_, i) => `${(i / 23) * 100}% ${i % 2 ? 0 : 6}%`).join(',');
  const teethB = Array.from({length: 24}, (_, i) => `${100 - (i / 23) * 100}% ${i % 2 ? 100 : 94}%`).join(',');
  return (
    <AbsoluteFill style={{opacity: fade(now, item.start, item.end)}}>
      <div style={{position: 'absolute', top: h * (item.top ?? 0.16), left: w * (item.inset ?? 0.12), right: w * (item.inset ?? 0.12),
                   transform: `translateY(${(1 - p) * -30 * u}px) rotate(${item.tilt ?? -1.5}deg)`}}>
        <div style={{background: '#F3EAD6', clipPath: `polygon(${teeth},${teethB})`, padding: `${26 * u}px ${30 * u}px`, boxSizing: 'border-box',
                     minHeight: h * (item.minH ?? 0), display: 'flex', flexDirection: 'column', justifyContent: 'center',
                     boxShadow: `0 ${8 * u}px ${22 * u}px rgba(0,0,0,0.35)`, textAlign: 'center', fontFamily: 'SpaceMono', color: '#2B2B2B'}}>
          <div style={{fontSize: (item.size ?? 54) * u, letterSpacing: 2 * u, lineHeight: 1.15, minHeight: (item.size ?? 54) * 1.15 * u}}>{typed(item.line1, item.start + 0.2)}</div>
          {item.line2 ? (
            <div style={{fontSize: (item.size ?? 44) * u, letterSpacing: 2 * u, lineHeight: 1.15, marginTop: 4 * u, minHeight: (item.size ?? 44) * 1.15 * u, fontWeight: 700}}>
              {typed(item.line2, item.start + 0.2 + item.line1.length * 0.05)}
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Qizil ramkali yorliq (mono, yozuv mashinkasidek), qizil shaffof fon.
export const DRed: React.FC<P<Extract<Item, {type: 'dred'}>>> = ({item, u, w, h}) => {
  const {now} = useNow();
  const n = Math.max(0, Math.floor((now - item.start - 0.1) / 0.04));
  return (
    <AbsoluteFill style={{opacity: fade(now, item.start, item.end), alignItems: 'center'}}>
      <div style={{position: 'absolute', top: h * (item.top ?? 0.62), border: `${3 * u}px solid #FF3B30`,
                   background: item.solid ? '#5E0C0A' : 'rgba(160,0,0,0.35)', boxSizing: 'border-box',
                   minWidth: w * (item.minW ?? 0), minHeight: h * (item.minH ?? 0), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `${12 * u}px ${22 * u}px`, fontFamily: 'SpaceMono',
                   color: item.solid ? '#FFFFFF' : '#FF6B60', fontSize: 42 * u, letterSpacing: 2 * u, textAlign: 'center', lineHeight: 1.25,
                   textTransform: 'uppercase', maxWidth: w * 0.84, whiteSpace: 'pre-line', textShadow: `0 0 ${8 * u}px rgba(255,40,40,0.5)`}}>
        {item.text.slice(0, n)}
      </div>
    </AbsoluteFill>
  );
};

// Yashil "skaner" HUD: burchak qavslari, "SCAN • REC" miltillaydi, gorizontal chiziq pastga yuradi.
export const DScan: React.FC<P<Extract<Item, {type: 'dscan'}>>> = ({item, u, w, h}) => {
  const {now} = useNow();
  const g = '#39FF7A';
  const c = 70 * u, t = 5 * u, m = 60 * u;
  const corner = (st: React.CSSProperties) => <div style={{position: 'absolute', width: c, height: c, ...st}} />;
  const y = interpolate((now - item.start) % 1.6, [0, 1.6], [0.15, 0.85]);
  return (
    <AbsoluteFill style={{opacity: fade(now, item.start, item.end)}}>
      {corner({top: m * 2, left: m, borderTop: `${t}px solid ${g}`, borderLeft: `${t}px solid ${g}`})}
      {corner({top: m * 2, right: m, borderTop: `${t}px solid ${g}`, borderRight: `${t}px solid ${g}`})}
      {corner({bottom: m * 2, left: m, borderBottom: `${t}px solid ${g}`, borderLeft: `${t}px solid ${g}`})}
      {corner({bottom: m * 2, right: m, borderBottom: `${t}px solid ${g}`, borderRight: `${t}px solid ${g}`})}
      <div style={{position: 'absolute', top: m * 2 + 14 * u, right: m + c + 10 * u, fontFamily: 'SpaceMono', fontSize: 30 * u, color: g,
                   opacity: Math.floor(now * 2.5) % 2 ? 1 : 0.35}}>{item.label ?? 'SCAN • REC'}</div>
      <div style={{position: 'absolute', left: m, right: m, top: h * y, height: 3 * u, background: g, opacity: 0.6,
                   boxShadow: `0 0 ${14 * u}px ${g}`}} />
    </AbsoluteFill>
  );
};

// Yakuniy qora kadr: markazda brend nomi.
export const DEnd: React.FC<P<Extract<Item, {type: 'dend'}>>> = ({item, u}) => {
  const {now, fps} = useNow();
  const s = spring({frame: (now - item.start) * fps, fps, config: {damping: 14}});
  const bg = interpolate(now, [item.start, item.start + 0.25], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: `rgba(0,0,0,${bg})`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${0.8 + 0.2 * s})`, opacity: s, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900,
                   textTransform: 'uppercase'}}>
        <div style={{fontSize: 84 * u, color: '#FFFFFF', letterSpacing: 3 * u}}>{item.title}</div>
        {item.sub ? <div style={{fontSize: 36 * u, color: item.subColor ?? ORANGE, marginTop: 10 * u, letterSpacing: 4 * u}}>{item.sub}</div> : null}
      </div>
    </AbsoluteFill>
  );
};
