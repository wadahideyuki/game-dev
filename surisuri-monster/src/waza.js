// 技の一覧。lv のレベルになると使えるようになる（順番・レベルはここで変える）
import { SHAPES, svgPath } from './shape.js';
const I = { naname: 'M-8 8L8-8M-8 8v-7M-8 8h7M8-8v7M8-8h-7', tap: '', line: 'M-10 0h20M-10 0l4-4M-10 0l4 4M10 0l-4-4M10 0l-4 4M0-10v20', zig: 'M-10 5l5-10 5 10 5-10 5 10', circ: 'M1-9a9 9 0 1 1-8 5M-10-8l3 5 5-3', hold: '' };
export const WAZA = [
  { k: 'naname', lv: 1, name: 'ななめぎり', how: 'ななめの せんに あわせて こする', em: 'コンボの きほん', p: 1 },
  { k: 'tap', lv: 1, name: 'れんだパンチ', how: 'トントン タップ', em: 'てきが よわったら とどめに', p: 1 },
  { k: 'line', lv: 3, name: 'たて・よこぎり', how: 'たてや よこの せんに あわせて こする', em: 'てきの よわてんを ねらえる', p: 1 },
  { k: 'cross', lv: 4, how: 'ばつを かく（2ほん）', em: 'はやく だせる', p: 2 },
  { k: 'zig', lv: 6, name: 'いなずま', how: 'ギザギザに うごかす', em: 'みずの てきに つよい', p: 1 },
  { k: 'vee', lv: 8, how: 'ブイを ひとふでで かく', em: 'すばやく だせる', p: 2 },
  { k: 'circ', lv: 10, name: 'たつまき', how: 'まるく 2しゅう ぐるぐる', em: 'どく・ほのおの てきに つよい', p: 1 },
  { k: 'tri', lv: 12, how: 'さんかくを ひとふでで かく', em: 'ダメージ ちゅう', p: 3 },
  { k: 'hold', lv: 14, name: 'はどうほう', how: 'ながく おして はなす', em: 'いわ・やみの てきに つよい', p: 2 },
  { k: 'maru', lv: 16, how: 'まるを ひとつ かいて はなす', em: 'つぎの てきの ターンの ダメージが へる', p: 1 },
  { k: 'zed', lv: 19, how: 'ゼットを ひとふでで かく', em: 'ダメージ ちゅう', p: 3 },
  { k: 'heart', lv: 22, how: 'ハートを ひとふでで かく', em: 'たいりょくが かいふく（1ターンに 1かい）', p: 1 },
  { k: 'sq', lv: 25, how: 'しかくを ひとふでで かく', em: 'ダメージ だい', p: 4 },
  { k: 'inf', lv: 29, how: 'よこむきの 8を ひとふでで かく', em: 'ダメージ とくだい', p: 5 },
  { k: 'star', lv: 33, how: 'ほしを ひとふでで かく', em: 'いちばん つよい！', p: 6 },
].map((w) => ({ ...w, name: w.name || SHAPES[w.k].move }));
export const icon = (k) => `<svg viewBox="-12 -12 24 24">${k === 'tap' || k === 'hold' ? `<circle r="9"/><circle r="${k === 'tap' ? 3 : 6}" class="f"/>` : `<path d="${SHAPES[k] ? svgPath(k, 9) : I[k]}"/>`}</svg>`;
