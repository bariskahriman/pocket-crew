// The office floor plan and cast. Edit freely: this file needs no rebuild.
// Teams come from teams.toml, in order. Four room styles are used in turn, so any number of teams fits.
// Furniture names are Pixel Agents asset ids; col and row are 16-pixel tiles.
// On a phone the rooms stand in one column, so the drawing stays large.
export const PHONE = matchMedia('(max-width: 600px)').matches;
const ROOM_WIDTH = 11, FLOOR = 7;
const RIGHT = 2, UP = 3; // directions
const tint = (h, s, b, c = 0) => ({ h, s, b, c, colorize: true });

// Wardrobe pieces. Every lead wears a crown, every specialist a headset; both in the room's colours.
const base = { v: 35, eyeShape: 'plain', body: 'flat', under: 'basic', hair: 'short', pants: 'jeans', shoes: 'sneakers' };
const bust = { body: 'bust', utop: 'basic', eyeShape: 'lashes' };
const hair = { black: tint(20, 12, -62, -30), brown: tint(24, 42, -35, 0), red: tint(12, 62, -12, 8), blond: tint(38, 58, 14, 8) };
const skin = palette => ({ h: 0, s: 0, b: 0, c: 0, palette });
const WHITE = tint(220, 15, 62), DARK = tint(222, 18, -45), WALL = tint(222, 24, -58);

// Palettes from Adobe Color: one base colour and one harmony rule per room. `use` picks colours by position (1-5).
// `extra` is the furniture that makes a room its own.
const STYLES = [
  { accent: '#c9b48a', palette: ['#1f3a5f', '#5e491f', '#5c779e', '#b39f77', '#b8c8de'], // navy and bronze
    use: { wall: 1, floor: 3, carpet: 2, edge: 4, seat: 1, lead: 1, specialist: 4 },
    cast: [{ hair: 'slicked_back', colors: { hair: hair.brown } },
      { ...bust, hair: 'bob', shades: 'glasses', colors: { hair: hair.black, skin: skin('Tan') } }],
    extra: [['WHITEBOARD', 5, -2], ['CLOCK', 8, -2], ['DOUBLE_BOOKSHELF', 9, -2], ['HANGING_PLANT', 0, -2],
      ['SOFA_FRONT', 1, 4], ['PLANT', 10, 3], ['POT', 0, 5]] },
  { accent: '#5fcf90', palette: ['#2fa866', '#a83a2f', '#37694e', '#533633', '#28332d'], // green and brick
    use: { wall: 1, floor: 3, carpet: 1, edge: 5, seat: 2, lead: 2, specialist: 2 },
    cast: [{ ...bust, hair: 'long', colors: { hair: hair.red } }, { hair: 'spiky', colors: { hair: hair.blond } }],
    extra: [['SMALL_PAINTING', 5, -2], ['WHITEBOARD', 6, -2], ['WHITEBOARD', 8, -2], ['HANGING_PLANT', 10, -2],
      ['SMALL_TABLE_FRONT', 1, 4], ['COFFEE', 1, 5], ['PLANT_2', 10, 3]] },
  { accent: '#f07fbd', palette: ['#e0409a', '#417fe0', '#48e041', '#e0ac41', '#8b5775'], // four corners of the wheel
    use: { wall: 1, floor: 5, carpet: 1, edge: 4, seat: 3, lead: 1, specialist: 3 },
    cast: [{ ...bust, hair: 'shoulder_length', colors: { hair: hair.black, skin: skin('Dark') } },
      { hair: 'mop', colors: { hair: hair.brown, skin: skin('Pale') } }],
    extra: [['LARGE_PAINTING', 5, -2], ['SMALL_PAINTING', 7, -2], ['SMALL_PAINTING_2', 8, -2], ['LARGE_PAINTING', 9, -2],
      ['SOFA_FRONT', 1, 4], ['LARGE_PLANT', 9, 3], ['CACTUS', 0, 4]] },
  { accent: '#f2dc3d', palette: ['#3d5af1', '#f2dc3d', '#f2b03d', '#565b73', '#736f56'], // blueprint and highlighter
    use: { wall: 1, floor: 4, carpet: 1, edge: 2, seat: 3, lead: 1, specialist: 2 },
    cast: [{ hair: 'parted', beard: 'stubble', colors: { hair: hair.brown } },
      { hair: 'short', shades: 'glasses', colors: { hair: hair.black, skin: skin('Dark') } }],
    extra: [['WHITEBOARD', 5, -2], ['CLOCK', 8, -2], ['DOUBLE_BOOKSHELF', 9, -2],
      ['SMALL_TABLE_FRONT', 1, 4], ['PC_FRONT_OFF', 1, 4], ['BIN', 10, 5], ['PLANT', 10, 3]] },
];
// The engine tints grey art: turn a palette colour into the shift that lands art of lightness `art` on it.
const shift = (hex, art) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const top = Math.max(r, g, b), low = Math.min(r, g, b), d = top - low, l = (top + low) / 2;
  const h = !d ? 0 : top === r ? ((g - b) / d + 6) % 6 : top === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: Math.round(h * 60), s: Math.round(100 * (d ? d / (1 - Math.abs(2 * l - 1)) : 0)), b: Math.round((l - art) * 200), c: 0, colorize: true };
};
const paint = (style, place, art) => shift(style.palette[style.use[place] - 1], art);
const dress = (style, i) => {
  const person = style.cast[i];
  const [clothes, colors] = i === 0
    ? [{ top: 'long_sleeved_shirt', hat: 'custom_crown' }, { top: paint(style, 'lead', 0.5), pants: DARK }]
    : [{ top: 'tshirt', hat: 'custom_headset' }, { top: WHITE, hat: paint(style, 'specialist', 0.5) }];
  return { ...base, ...person, ...clothes, colors: { ...person.colors, ...colors } };
};

// Two items drawn by us, placed on the head in each of the 24 frames (front, back, side rows).
// x and y are the head's left column and top row; the head is 12 wide from the front and 13 from the side.
const HEAD = [[2, 3, 2, 7, 7, 7, 8, 7], [2, 3, 2, 2, 2, 2, 3, 2], [5, 4, 5, 5, 5, 5, 6, 5]].map(row => row.map(y => [2, y]));
function item(id, pattern) {
  const data = new Uint8ClampedArray(128 * 96 * 4);
  HEAD.forEach((row, side) => row.forEach(([x, y], frame) => pattern(side).forEach(([c, r, tone]) => {
    const X = frame * 16 + x + c, Y = side * 32 + y + r;
    if (x + c < 0 || x + c > 15 || y + r < 0) return;
    data.set([...[1, 3, 5].map(i => parseInt(tone.slice(i, i + 2), 16)), 255], (Y * 128 + X) * 4);
  })));
  return { id, piece: 'hat', label: id, base: id === 'custom_headset' ? 'plain_cap' : '', data };
}
const box = (c, r, w, h, tone) => Array.from({ length: w * h }, (_, i) => [c + i % w, r + Math.floor(i / w), tone]);
const items = [
  item('custom_headset', side => side === 2
    ? [...box(4, 0, 3, 1, '#1f1f1f'), ...box(5, 1, 2, 5, '#6e6e6e'), ...box(3, 6, 5, 5, '#1f1f1f'), ...box(4, 7, 3, 3, '#a0a0a0')]
    : [...box(2, 0, 8, 1, '#1f1f1f'), ...box(2, 1, 8, 1, '#8a8a8a'), ...box(0, 2, 2, 4, '#6e6e6e'), ...box(10, 2, 2, 4, '#6e6e6e'),
      ...box(-1, 6, 3, 5, '#1f1f1f'), ...box(10, 6, 3, 5, '#1f1f1f'), ...box(-1, 7, 2, 3, '#a0a0a0'), ...box(11, 7, 2, 3, '#a0a0a0')]),
  item('custom_crown', () => [...box(2, 0, 8, 2, '#f2c230'), ...box(2, 2, 8, 1, '#a8721a'),
    ...[2, 5, 6, 9].map(c => [c, -2, '#ffe58a']), ...[2, 3, 5, 6, 8, 9].map(c => [c, -1, '#f2c230']), [4, 1, '#d8344a'], [7, 1, '#d8344a']]),
];

/** Lay out one room per team, two side by side (one on a phone), and seat its lead and specialist. */
export function makePlan(teams) {
  const across = PHONE || teams.length === 1 ? 1 : 2, down = Math.ceil(teams.length / across);
  const cols = 1 + across * 12, rows = 3 + down * 8;
  const tiles = Array(cols * rows).fill(255), tileColors = Array(cols * rows).fill(null);
  const carpetTiles = Array(cols * rows).fill(null), furniture = [], people = [], doors = [], ROOMS = {};
  const set = (col, row, kind, color) => { tiles[row * cols + col] = kind; tileColors[row * cols + col] = color; };
  const gap = across === 2 && teams.length % 2; // an odd number of teams leaves the last corner outside
  for (let row = 1; row < rows - 1; row++) for (let col = 0; col < cols; col++) {
    if (!(gap && col > 12 && row > rows - 10)) set(col, row, 0, WALL);
  }
  teams.forEach((team, n) => {
    const style = STYLES[n % STYLES.length], x = 1 + n % across * 12, y = 2 + Math.floor(n / across) * 8;
    for (let r = 0; r < 7; r++) for (let c = 0; c < ROOM_WIDTH; c++) set(x + c, y + r, FLOOR, { ...paint(style, 'floor', 0.72), c: -45 });
    for (let c = 0; c < ROOM_WIDTH; c++) set(x + c, y - 1, 0, paint(style, 'wall', 0.72));
    for (let r = 1; r < 5; r++) for (let c = 4; c < 10; c++) carpetTiles[(y + r) * cols + x + c] = { variant: 0, color: paint(style, 'carpet', 0.5), accentColor: paint(style, 'edge', 0.5) };
    const put = (type, c, r, uid = `${team}-${furniture.length}`) => furniture.push({ uid, type, col: x + c, row: y + r, ...(/SOFA|CHAIR|BENCH/.test(type) && { color: paint(style, 'seat', 0.38) }) });
    // The lead faces us from behind the desk; the specialist's screen lights up while working.
    put('CUSHIONED_CHAIR_FRONT', 2, 1, `${team}-lead`);
    put('DESK_FRONT', 1, 1);
    put('PC_BACK', 3, 1);
    put('DESK_FRONT', 6, 1);
    put('PC_FRONT_OFF', 7, 1);
    put('CUSHIONED_BENCH', 7, 3, `${team}-specialist`);
    for (const [type, c, r] of style.extra) put(type, c, r);
    ['lead', 'specialist'].forEach((role, i) => people.push({ id: n * 2 + i, koltuk: `${team}-${role}`,
      gorunum: { ...dress(style, i), id: `${team}-${role}`, name: role } }));
    ROOMS[team] = { x, y, accent: style.accent, lead: n * 2, specialist: n * 2 + 1,
      // Where each stands when visiting the other's desk.
      toLead: [x + 2, y + 3, UP], toSpecialist: [x + 6, y + 3, RIGHT] };
    if (across === 2 && n % 2) doors.push([12, y + 4], [12, y + 5]);
    if (n >= across) doors.push([x + 4, y - 1]);
  });
  for (const [c, r] of doors) set(c, r, FLOOR, tint(30, 20, -40, -20));
  // These names are the engine's own; see office/motor.ts.
  return { PLAN: { yerlesim: { version: 1, layoutRevision: 1, cols, rows, tiles, tileColors, carpetTiles, furniture },
    kapilar: doors, kisiler: people, esyalar: items }, ROOMS, SIZE: [cols, rows] };
}
