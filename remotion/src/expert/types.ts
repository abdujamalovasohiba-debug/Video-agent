// Montaj rejasi (Python agent yaratadi, plan.json orqali tahrirlash mumkin).
export type Word = {w: string; t: number}; // t - so'z paydo bo'ladigan vaqt (s)
export type Line = {style: 'caps' | 'sans' | 'small'; align?: 'left' | 'center' | 'right'; words: Word[]};

export type Item =
  | {type: 'hook'; start: number; end: number; small: string; big: string; top?: number}
  | {type: 'card'; start: number; end: number; lines: Line[]}
  | {type: 'caption'; start: number; end: number; top?: number; lines: Line[]}
  | {type: 'number'; start: number; end: number; n: number; total: number; lines: Line[]; top?: number}
  | {type: 'leak'; start: number; dur: number}
  | {type: 'flash'; start: number; dur: number}
  | {type: 'bubble'; start: number; end: number; text: string; top?: number}
  | {type: 'duo'; start: number; end: number; top?: number; caps: Word[]; script: Word[]}
  | {type: 'gold'; start: number; end: number; top?: number; words: Word[]}
  | {type: 'stat'; start: number; end: number; top?: number; words: Word[]}
  | {type: 'headline'; start: number; end: number; top?: number; lines: string[]; big: string; bigAt?: number; framed?: boolean; emojis?: string[]; bg?: string; size?: number}
  | {type: 'plain'; start: number; end: number; top?: number; glow?: boolean; color?: string; caps: Word[]; script: Word[]}
  | {type: 'point'; start: number; end: number; top?: number; label?: string; color?: string; size?: number; n: number; total: number; caps: Word[]; script: Word[]}
  | {type: 'tri'; start: number; end: number; top?: number; size?: number; pre?: Word[]; pill?: string; big: Word[]; post?: Word[]; wave?: boolean; tag?: string}
  | {type: 'keys'; start: number; end: number; top?: number; pre?: Word[]; keys: {c: string; t: number}[]; post?: Word[]; tag?: string}
  | {type: 'stamps'; start: number; end: number; top?: number; pre?: Word[]; cards: {icon: string; label: string; t: number}[]; tag?: string}
  | {type: 'white'; start: number; end: number; pre?: string; quote?: string; size?: number; post?: string;
     app?: {icon?: string; image?: string; label: string; pill?: string; total?: number}}
  | {type: 'glow'; start: number; dur: number}
  | {type: 'panel'; start: number; end: number; height?: number; label?: string; icon?: string; word: string; size?: number; pill?: string; tone?: 'good' | 'bad'}
  | {type: 'diag'; start: number; end: number; top?: number; n?: number; total?: number; label?: string; icon?: string; word: string; size?: number; pill?: string; tone?: 'good' | 'bad'}
  | {type: 'karaoke'; start: number; end: number; top?: number; words: Word[]}
  | {type: 'story'; start: number; end: number; top?: number; left?: number; align?: 'left' | 'center'; hook?: boolean; size?: number;
     tone?: 'yellow' | 'white' | 'red'; pre?: Word[]; big: Word[]; post?: Word[]}
  | {type: 'labels'; start: number; end: number; top?: number; left?: number; lines: Word[]}
  | {type: 'quote'; start: number; end: number; top?: number; size?: number; big: Word[]; post?: Word[]}
  | {type: 'ask'; start: number; end: number; rect?: [number, number, number, number]; title: string; question: string; size?: number}
  | {type: 'plaque'; start: number; end: number; top?: number; size?: number; lines: string[]; pill?: string}
  | {type: 'numscreen'; start: number; end: number; n: number; title: Word[]; lines: Word[][]}
  | {type: 'duet'; start: number; end: number; top?: number; size?: number; broll?: boolean; caps: Word[]; small?: Word[]}
  | {type: 'profile'; start: number; end: number; top?: number; image?: string; name: string; stats?: string[]}
  | {type: 'ptitle'; start: number; end: number; top?: number; size?: number; kicker?: string; typing?: boolean; quick?: boolean; accentColor?: string; accent?: number; lines: Word[]}
  | {type: 'plower'; start: number; end: number; top?: number; name: string; role: string}
  | {type: 'pstep'; start: number; end: number; top?: number; size?: number; n: number; icon?: string; total?: number; label?: string; title: string; sub?: string; subAt?: number; color?: string}
  | {type: 'pcount'; start: number; end: number; top?: number; value: number; prefix?: string; suffix?: string; caption: string}
  | {type: 'dtitle'; start: number; end: number; top?: number; lines: {w: string; t: number; color?: string; size?: number}[]}
  | {type: 'dpaper'; start: number; end: number; top?: number; tilt?: number; line1: string; line2?: string; inset?: number; minH?: number; size?: number}
  | {type: 'dred'; start: number; end: number; top?: number; text: string; solid?: boolean; minW?: number; minH?: number}
  | {type: 'dscan'; start: number; end: number; label?: string}
  | {type: 'dend'; start: number; end: number; title: string; sub?: string; subColor?: string}
  | {type: 'psub'; start: number; end: number; top?: number; color?: string; words: Word[]}
  | {type: 'follow'; start: number; end: number; image: string; label?: string; done?: string};

export type Palette = {brown: string; cream: string; hookBg: string; keyword: string; text: string};

export const PALETTE: Palette = {
  brown: '#683B18',
  cream: '#F6EDB4',
  hookBg: '#FAF7BE',
  keyword: '#F3E7A6',
  text: '#F8F6ED',
};

export const GOLD = '#F2C443';
