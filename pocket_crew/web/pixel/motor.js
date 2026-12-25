// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = [
	"down",
	"up",
	"right"
];
8 * t.length;
// ../core/src/assets/colorUtils.ts
function n(e, t, n, r) {
	if (r < 2) return "";
	let i = `#${e.toString(16).padStart(2, "0")}${t.toString(16).padStart(2, "0")}${n.toString(16).padStart(2, "0")}`.toUpperCase();
	return r >= 255 ? i : `${i}${r.toString(16).padStart(2, "0").toUpperCase()}`;
}
var r = (e, t, n) => (.299 * e + .587 * t + .114 * n) / 255;
function i(e, t, n) {
	let r = e / 255, i = t / 255, a = n / 255, o = Math.max(r, i, a), s = Math.min(r, i, a), c = (o + s) / 2;
	if (o === s) return [
		0,
		0,
		c
	];
	let l = o - s, u = c > .5 ? l / (2 - o - s) : l / (o + s), d;
	return d = o === r ? ((i - a) / l + (i < a ? 6 : 0)) * 60 : o === i ? ((a - r) / l + 2) * 60 : ((r - i) / l + 4) * 60, [
		d,
		u,
		c
	];
}
// ../core/src/characters/art/artColors.ts
var a = {
	clothesSquare: "White",
	hairHex: "#342218"
}, o = {
	walk: [
		0,
		1,
		2,
		1
	],
	type: [3, 4],
	read: [5, 6],
	seated: 7
}, [s, c] = o.type;
// ../core/src/assets/characterSheet.ts
function l(e, r) {
	let i = {
		down: [],
		up: [],
		right: []
	};
	return t.forEach((t, a) => {
		for (let o = 0; o < 8; o++) {
			let s = [];
			for (let t = 0; t < 32; t++) {
				let i = [];
				for (let s = 0; s < 16; s++) {
					let c = ((a * 32 + t) * r + o * 16 + s) * 4;
					i.push(n(e[c], e[c + 1], e[c + 2], e[c + 3]));
				}
				s.push(i);
			}
			i[t].push(s);
		}
	}), i;
}
// ../core/src/characters/sheet.ts
var u = 128, d = 32 * t.length, f = (e) => e >= 2, p = (e, t) => ((Math.floor(e / 8) * 32 + Math.floor(t / 16)) * u + e % 8 * 16 + t % 16) * 4;
// ../core/src/characters/color.ts
function m(e) {
	let t = parseInt(e.slice(1), 16);
	return [
		t >> 16 & 255,
		t >> 8 & 255,
		t & 255
	];
}
var h = (e) => e.toString(16).padStart(2, "0"), g = (e, t, n) => "#" + h(e) + h(t) + h(n), _ = (e) => r(...m(e));
function v(e, t, n) {
	let [r, a, o] = i(e, t, n);
	return [
		r / 360,
		a,
		o
	];
}
function ee(e, t, n) {
	if (t === 0) {
		let e = Math.round(n * 255);
		return [
			e,
			e,
			e
		];
	}
	let r = n < .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r, a = (e) => (e = (e + 1) % 1, e < 1 / 6 ? i + (r - i) * 6 * e : e < 1 / 2 ? r : e < 2 / 3 ? i + (r - i) * (2 / 3 - e) * 6 : i);
	return [
		Math.round(a(e + 1 / 3) * 255),
		Math.round(a(e) * 255),
		Math.round(a(e - 1 / 3) * 255)
	];
}
var te = (e) => (e % 360 + 360) % 360, ne = (e) => `${e.h}|${e.s}|${e.b}|${e.c}|${+!!e.colorize}|${e.palette ?? ""}`;
function y(e, t, n) {
	let a = t.palette ? n?.[t.palette] : void 0, o = a ? new Map(Object.entries(a).map(([e, t]) => [e, m(t)])) : null, s = t.colorize || t.h || t.s || t.b || t.c, c = new Uint8ClampedArray(e.length), l = (100 + t.c) / 100;
	for (let n = 0; n < e.length; n += 4) {
		if (!f(e[n + 3])) continue;
		let a = e[n], u = e[n + 1], d = e[n + 2], p = o?.get(g(a, u, d));
		if (p && ([a, u, d] = p), !s) {
			c[n] = a, c[n + 1] = u, c[n + 2] = d, c[n + 3] = e[n + 3];
			continue;
		}
		let m, h, _;
		if (t.colorize) m = t.h / 360, h = t.s / 100, _ = r(a, u, d);
		else {
			let [e, n, r] = i(a, u, d);
			m = te(e + t.h) / 360, h = Math.max(0, Math.min(1, n + t.s / 100)), _ = r;
		}
		t.c !== 0 && (_ = .5 + (_ - .5) * l), _ = Math.max(0, Math.min(1, _ + t.b / 200));
		let [v, ne, y] = ee(m, h, _);
		c[n] = v, c[n + 1] = ne, c[n + 2] = y, c[n + 3] = e[n + 3];
	}
	return c;
}
// ../core/src/constants.ts
var b = [
	0,
	220,
	120,
	55,
	275,
	185,
	320,
	28,
	90,
	245,
	160,
	340
], x = [
	"under",
	"utop",
	"pants",
	"top",
	"full",
	"jacket",
	"shoes",
	"hat"
];
function S(e) {
	return (e - 1) % b.length;
}
function re(e, t) {
	if (t <= 0) return e;
	let n = b[S(t)], r = { ...e.colors };
	for (let t of x) {
		let i = e.colors?.[t];
		r[t] = {
			...i,
			h: n,
			s: 70,
			b: i?.b ?? 0,
			c: i?.c ?? 0,
			colorize: !0
		};
	}
	return {
		...e,
		colors: r
	};
}
function ie(e) {
	return e <= 0 ? 0 : Math.round((S(e) + 1) * 360 / (b.length + 1));
}
// ../core/src/isRecord.ts
var C = (e) => !!e && typeof e == "object" && !Array.isArray(e), ae = [
	"body",
	"utop",
	"under",
	"hair",
	"beard",
	"top",
	"jacket",
	"pants",
	"shoes",
	"full",
	"hat",
	"necklace",
	"lanyard",
	"earrings",
	"shades",
	"hairshades",
	"watch"
], oe = [
	"top",
	"bottom",
	"both"
], se = (e, t) => `${e}:${t}`;
[...ae.filter((e) => e !== "body")];
// ../core/src/characters/wardrobe.ts
var ce = "body", le = ["under", "utop"], ue = [
	"whites",
	...oe.map((e) => `iris.${e}`),
	"lashes"
], de = {
	glasses: "props/reading-glasses",
	paper: "props/paper"
}, fe = { full: ["tie"] }, w = (e, t) => `${e}/${t}`, pe = (e, t, n) => `eyes/${e}/${t}${n ? `.${n}` : ""}`;
function me(e, t) {
	let n = new Set(Object.values(de)), r = /* @__PURE__ */ new Set();
	for (let [t, i] of Object.entries(e.parts)) for (let { id: e } of i) {
		n.add(w(t, e));
		for (let n of fe[t] ?? []) r.add(w(n, e));
	}
	for (let { id: t } of e.parts[ce] ?? []) for (let e of le) n.add(w(e, t));
	for (let e of t) for (let t of ue) r.add(pe(e, t));
	return {
		required: n,
		optional: r
	};
}
function he(e, t, n) {
	let { required: r, optional: i } = me(e, n), a = [...r].filter((e) => !t.has(e)), o = [...t.keys()].filter((e) => !r.has(e) && !i.has(e)), s = [...t].filter(([, e]) => e.width !== u || e.height !== d), c = [
		a.length && `missing ${a.join(", ")}`,
		o.length && `not in wardrobe.json: ${o.join(", ")}`,
		s.length && `not ${u}x${d}: ${s.map(([e]) => e).join(", ")}`
	].filter(Boolean);
	if (c.length) throw Error(`[Wardrobe] wardrobe art: ${c.join("; ")}`);
	let l = {
		manifest: e,
		art: /* @__PURE__ */ new Map(),
		neutral: /* @__PURE__ */ new Set(),
		swaps: /* @__PURE__ */ new Map()
	};
	for (let [e, n] of t) l.art.set(e, n.data);
	for (let [t, n] of Object.entries(e.parts)) for (let e of n) e.neutral && l.neutral.add(w(t, e.id)), e.swaps && l.swaps.set(w(t, e.id), e.swaps);
	return l;
}
var ge = (e) => C(e) && typeof e.id == "string" && typeof e.label == "string", _e = (e) => C(e) && Array.isArray(e.squares) && C(e.values) && Object.values(e.values).every(Array.isArray);
function ve(e) {
	return C(e) && C(e.parts) && Object.values(e.parts).every((e) => Array.isArray(e) && e.every(ge)) && C(e.palettes) && Object.values(e.palettes).every(_e);
}
function ye(e) {
	if (!ve(e)) throw Error("[Wardrobe] wardrobe.json is not a wardrobe manifest");
	return e;
}
function be(e, t) {
	if (!t.length) return e;
	let n = { ...e.manifest.parts }, r = { ...e.manifest.palettes }, i = {
		manifest: {
			parts: n,
			palettes: r
		},
		art: new Map(e.art),
		neutral: new Set(e.neutral),
		swaps: new Map(e.swaps)
	};
	for (let a of t) {
		let t = e.manifest.parts[a.piece]?.find((e) => e.id === a.base), o = w(a.piece, a.id);
		n[a.piece] = [...n[a.piece] ?? [], {
			id: a.id,
			label: a.label,
			base: a.base,
			neutral: t?.neutral
		}], i.art.set(o, a.data);
		let s = w(a.piece, a.base);
		e.neutral.has(s) && i.neutral.add(o);
		let c = e.swaps.get(s);
		c && i.swaps.set(o, c);
		let l = r[a.piece], u = l?.values[a.base];
		l && u && (r[a.piece] = {
			...l,
			values: {
				...l.values,
				[a.id]: u
			}
		});
	}
	return i;
}
// ../core/src/characters/slots.ts
var xe = (e) => ae.includes(e);
[
	{
		key: "body",
		label: "Body",
		pickers: [{
			key: "skin",
			label: "Skin"
		}],
		piece: "body"
	},
	{
		key: "eyes",
		label: "Eyes",
		pickers: [{
			key: "eyes",
			label: "Eyes"
		}, {
			key: "lashes",
			label: "Lashes"
		}],
		piece: "whites"
	},
	{
		key: "hair",
		label: "Hair",
		pickers: [{
			key: "hair",
			label: "Colour"
		}],
		piece: "hair",
		inner: "beard"
	},
	{
		key: "top",
		label: "Top",
		pickers: [{
			key: "top",
			label: "Colour"
		}],
		piece: "top",
		under: "utop"
	},
	{
		key: "jacket",
		label: "Jacket",
		pickers: [{
			key: "jacket",
			label: "Colour"
		}],
		piece: "jacket"
	},
	{
		key: "pants",
		label: "Pants",
		pickers: [{
			key: "pants",
			label: "Colour"
		}],
		piece: "pants",
		under: "under"
	},
	{
		key: "shoes",
		label: "Shoes",
		pickers: [{
			key: "shoes",
			label: "Colour"
		}],
		piece: "shoes"
	},
	{
		key: "full",
		label: "Outfit",
		pickers: [{
			key: "full",
			label: "Colour"
		}, {
			key: "tie",
			label: "Tie"
		}],
		piece: "full"
	},
	{
		key: "hat",
		label: "Hat",
		pickers: [{
			key: "hat",
			label: "Colour"
		}],
		piece: "hat"
	},
	{
		key: "acc",
		label: "Accessories",
		pickers: [],
		piece: null
	}
].flatMap((e) => e.key !== "body" && xe(e.key) ? [e.key] : []);
var Se = {
	flat: {
		eyes: "plain",
		utop: !1
	},
	bust: {
		eyes: "lashes",
		utop: !0
	}
}, Ce = [
	{
		kind: "part",
		pix: "body",
		sel: "body",
		color: "skin",
		label: "Body",
		chip: 0
	},
	{
		kind: "part",
		pix: "under",
		sel: "body",
		color: "under",
		label: "Under bottom",
		chip: 6,
		when: "under",
		neutral: !0
	},
	{
		kind: "part",
		pix: "utop",
		sel: "body",
		color: "utop",
		label: "Under top",
		chip: 5,
		when: "utop",
		neutral: !0
	},
	{
		kind: "eye",
		pix: "whites",
		filedBy: "body",
		color: null,
		label: "Eyes",
		chip: 1
	},
	{
		kind: "eye",
		pix: "iris",
		filedBy: "body",
		color: "eyes",
		label: "Iris",
		chip: 2,
		rows: !0
	},
	{
		kind: "eye",
		pix: "lashes",
		filedBy: "shape",
		color: "lashes",
		label: "Lashes",
		chip: 3
	},
	{
		kind: "part",
		pix: "pants",
		sel: "pants",
		color: "pants",
		label: "Pants",
		chip: 10
	},
	{
		kind: "part",
		pix: "top",
		sel: "top",
		color: "top",
		label: "Top",
		chip: 8
	},
	{
		kind: "part",
		pix: "full",
		sel: "full",
		color: "full",
		label: "Outfit",
		chip: 12
	},
	{
		kind: "part",
		pix: "tie",
		sel: "full",
		color: "tie",
		label: "Tie",
		chip: 21
	},
	{
		kind: "part",
		pix: "jacket",
		sel: "jacket",
		color: "jacket",
		label: "Jacket",
		chip: 9
	},
	{
		kind: "part",
		pix: "lanyard",
		sel: "lanyard",
		color: "lanyard",
		label: "Lanyard",
		chip: 15
	},
	{
		kind: "part",
		pix: "necklace",
		sel: "necklace",
		color: "necklace",
		label: "Necklace",
		chip: 14
	},
	{
		kind: "part",
		pix: "watch",
		sel: "watch",
		color: "watch",
		label: "Wristband",
		chip: 19
	},
	{
		kind: "part",
		pix: "shoes",
		sel: "shoes",
		color: "shoes",
		label: "Shoes",
		chip: 11
	},
	{
		kind: "part",
		pix: "hair",
		sel: "hair",
		color: "hair",
		label: "Hair",
		chip: 7
	},
	{
		kind: "part",
		pix: "earrings",
		sel: "earrings",
		color: "earrings",
		label: "Earrings",
		chip: 16,
		behind: "hair"
	},
	{
		kind: "part",
		pix: "beard",
		sel: "beard",
		color: "beard",
		label: "Beard",
		chip: 20
	},
	{
		kind: "part",
		pix: "shades",
		sel: "shades",
		color: "shades",
		label: "Glasses",
		chip: 17
	},
	{
		kind: "part",
		pix: "hairshades",
		sel: "hairshades",
		color: "hairshades",
		label: "Shades on hair",
		chip: 18
	},
	{
		kind: "part",
		pix: "hat",
		sel: "hat",
		color: "hat",
		label: "Hat",
		chip: 13
	}
], we = (e) => {
	let t = Ce.find((t) => t.pix === e);
	if (!t) throw Error(`Unknown piece ${e}`);
	return t;
}, Te = new Map([...Ce].reverse().flatMap((e) => e.color ? [[e.color, e]] : []));
[...Ce].sort((e, t) => e.chip - t.chip), [
	{
		key: "necklace",
		styles: "Style"
	},
	{ key: "lanyard" },
	{ key: "earrings" },
	{ key: "shades" },
	{
		key: "hairshades",
		label: "Sunglasses on hair"
	},
	{
		key: "watch",
		styles: "Wrist"
	}
].map((e) => ({
	key: e.key,
	label: "label" in e ? e.label : we(e.key).label,
	styles: "styles" in e ? e.styles : void 0
}));
var Ee = [
	{
		id: "plain",
		label: "Plain",
		title: "Eyes without the lash flick"
	},
	{
		id: "lashes",
		label: "Lashes",
		title: "A lash flick at the outer corner of each eye"
	},
	{
		id: "lidded",
		label: "Lidded",
		title: "Heavy lids half over the eyes",
		drawn: !0,
		bare: !0
	},
	{
		id: "stern",
		label: "Stern",
		title: "Brows drawn low over the eyes",
		drawn: !0,
		bare: !0,
		blinkLashes: !0
	},
	{
		id: "closed",
		label: "Closed",
		title: "Eyes shut, a lid line in the lashes colour",
		drawn: !0
	}
], De = (e) => Ee.find((t) => t.id === e), Oe = De("closed"), ke = (e) => De(e.eyeShape) ?? De(Se[e.body]?.eyes) ?? Ee[0];
function Ae(e, t) {
	let n = ke(e);
	return n !== Oe && !(t && n.bare);
}
var je = (e) => e.blink ? Oe : ke(e);
function Me(e, t) {
	let n = ke(e);
	return e.blink && t.pix === "lashes" && n.blinkLashes ? `closed-${n.id}` : je(e).id;
}
var Ne = [...Ee.map((e) => e.id), ...Ee.filter((e) => e.blinkLashes).map((e) => `closed-${e.id}`)];
function Pe(e, t) {
	if (t.kind === "part") return e[t.sel];
	let n = je(e);
	return t.filedBy === "shape" || n.drawn ? n.id : e.body;
}
var Fe = (e, t) => se(t, Pe(e, we(t)) ?? ""), Ie = (e, t) => e.edits?.[Fe(e, t)], Le = (e) => ({
	utop: !!e.utop && !e.top && !e.full,
	under: !!e.under && !e.pants && !e.full
});
function Re(e, t) {
	if (t.kind === "eye") {
		let n = t.rows ? e.eyeRows ?? "bottom" : void 0;
		return {
			path: pe(Me(e, t), t.pix, n),
			layer: t,
			part: null
		};
	}
	let n = e[t.sel];
	return n ? {
		path: w(t.pix, n),
		layer: t,
		part: n
	} : null;
}
function ze(e, t) {
	return t.when && !Le(e)[t.when] ? null : Re(e, t);
}
function T(e, t) {
	let n = Te.get(t);
	return !n || n.when && !e[n.when] ? null : Re(e, n);
}
// ../core/src/characters/renderer.ts
var Be = {
	eyes: .9,
	lashes: .55
}, E = {
	glint: .92,
	outlineAt: .05,
	flatSpread: .08,
	flatLift: .55,
	highlightAt: .98,
	maxLight: .97,
	outlineFloor: .4,
	minContrast: .35,
	maxContrast: 2
}, Ve = {
	tint: 600,
	layer: 300,
	sheet: 200
}, He = class {
	tintCache = /* @__PURE__ */ new Map();
	layerCache = /* @__PURE__ */ new Map();
	sheetCache = /* @__PURE__ */ new Map();
	beardCache = /* @__PURE__ */ new Map();
	editsKeys = /* @__PURE__ */ new WeakMap();
	wardrobe;
	constructor(e) {
		this.wardrobe = e;
	}
	colorOf(e, t) {
		let n = e.colors?.[t];
		if (n) return n;
		if (t === "tie") return this.colorOf(e, "full");
		if (t !== "beard") return this.defaultColor(e, t);
		if (!e.beard || !e.hair) return null;
		let r = this.hairHex(e);
		if (!r) return null;
		let i = `${e.beard}|${r}`, a = this.beardCache.get(i);
		return a || (a = this.swatchValue(T(e, "beard"), r, "beard"), this.beardCache.set(i, a)), a;
	}
	defaultColor(e, t) {
		let n = T(e, t);
		if (!this.isNeutral(n)) return null;
		let r = this.paletteFor(n);
		if (!r) return null;
		let i = x.includes(t), o = r.squares.findIndex((e) => t === "hair" ? e.hex === a.hairHex : i && e.label === a.clothesSquare);
		return o >= 0 ? r.row[o] : null;
	}
	isNeutral(e) {
		return !!e && (this.wardrobe.neutral.has(e.path) || !!e.layer.neutral);
	}
	paletteFor(e) {
		let t = e?.part ? this.wardrobe.manifest.palettes[e.layer.pix] : void 0, n = e?.part ? t?.values[e.part] : void 0;
		return t && n ? {
			squares: t.squares,
			row: n
		} : null;
	}
	source(e) {
		return e ? this.wardrobe.art.get(e.path) : void 0;
	}
	tint(e, t, n, r) {
		let i = `${e}|${ne(n)}`, a = this.tintCache.get(i);
		return a || (a = y(t, n, r ? this.wardrobe.swaps.get(r) : void 0), this.tintCache.size > Ve.tint && this.tintCache.clear(), this.tintCache.set(i, a)), a;
	}
	swatchValue(e, t, n) {
		let [i, a, o] = v(...m(t)), s = this.source(e), c = [];
		if (s) for (let e = 0; e < s.length; e += 4) {
			if (!f(s[e + 3])) continue;
			let t = r(s[e], s[e + 1], s[e + 2]);
			t < E.glint && c.push(t);
		}
		c.sort((e, t) => e - t);
		let l = c.length ? c[Math.floor(c.length * E.outlineAt)] : 0, u = c.length ? c.reduce((e, t) => e + t, 0) / c.length : .5, d = 0, p, h = Be[n];
		if (h) p = (o * h - u) * 200;
		else if (u - l < E.flatSpread) p = (o * E.flatLift - u) * 200;
		else {
			let e = Math.min(l, o * E.outlineFloor), t = c[Math.floor(c.length * E.highlightAt)] || u, n = t > u ? (E.maxLight - o) / (t - u) : E.maxContrast, r = Math.max(E.minContrast, Math.min(E.maxContrast, n, (o - e) / (u - l)));
			d = (r - 1) * 100, p = (o - .5 - (u - .5) * r) * 200;
		}
		let g = (e) => Math.max(-100, Math.min(100, Math.round(e)));
		return {
			h: Math.round(i * 360),
			s: Math.round(a * 100),
			b: g(p),
			c: g(d),
			colorize: !0
		};
	}
	wayHex(e, t) {
		let n = this.source(e);
		return !e || !n ? null : Ge(t ? this.tint(`${e.path}|way`, n, t, e.path) : n);
	}
	hexValue(e, t, n) {
		let [r, i] = v(...m(t)), a = {
			h: Math.round(r * 360) % 360,
			s: Math.round(i * 100),
			b: 0,
			c: n,
			colorize: !0
		}, o = this.source(e);
		if (!o) return a;
		let s = m(t), c = (e) => {
			let t = Ge(y(o, e, void 0));
			return t ? m(t).reduce((e, t, n) => e + (t - s[n]) ** 2, 0) : Infinity;
		}, l = c(a), u = (e) => {
			let t = c(e);
			t < l && ([a, l] = [e, t]);
		};
		for (let e = -100; e <= 100 && l > 0; e++) u({
			...a,
			b: e
		});
		let { h: d, s: f } = a;
		for (let e = -3; e <= 3; e++) for (let t = -3; t <= 3 && l !== 0; t++) u({
			...a,
			h: (d + e + 360) % 360,
			s: Math.max(0, Math.min(100, f + t))
		});
		return a;
	}
	hairHex(e) {
		let t = T(e, "hair"), n = this.source(t);
		if (!t || !n) return null;
		let i = this.colorOf(e, "hair"), a = i ? this.tint(t.path, n, i, t.path) : n, o = 1;
		for (let e = 0; e < a.length; e += 4) f(a[e + 3]) && (o = Math.min(o, r(a[e], a[e + 1], a[e + 2])));
		let s = 0, c = 0, l = 0, u = 0;
		for (let e = 0; e < a.length; e += 4) {
			if (!f(a[e + 3])) continue;
			let t = r(a[e], a[e + 1], a[e + 2]);
			t > o && t < E.glint && (s += a[e], c += a[e + 1], l += a[e + 2], u++);
		}
		return u ? g(Math.round(s / u), Math.round(c / u), Math.round(l / u)) : null;
	}
	shownColor(e, t, n) {
		let r = we(t), i = r.color ? this.colorOf(e, r.color) : null;
		if (!i) return n;
		let a = this.tint(`swatch:${n}`, Uint8ClampedArray.from([...m(n), 255]), i, T(e, r.color)?.path ?? null);
		return g(a[0], a[1], a[2]);
	}
	piecePalette(e, t) {
		let n = this.source(ze(e, we(t))), r = /* @__PURE__ */ new Set();
		if (n) for (let e = 0; e < n.length; e += 4) f(n[e + 3]) && r.add(g(n[e], n[e + 1], n[e + 2]));
		for (let n of Object.values(Ie(e, t)?.cells ?? {})) for (let e of Object.values(n)) e && r.add(e);
		return [...r].sort((e, t) => _(e) - _(t));
	}
	layerBase(e, t) {
		let n = ze(e, t), r = this.source(n);
		if (!n || !r) return null;
		let i = Ie(e, t.pix), a = `${n.path}|${this.editsKey(i)}`, o = this.layerCache.get(a);
		if (o) return o;
		let s = new Uint8ClampedArray(r);
		for (let [e, t] of Object.entries(i?.cells ?? {})) for (let [n, r] of Object.entries(t)) {
			let t = p(+e, +n);
			r === null ? s.fill(0, t, t + 4) : s.set([...m(r), 255], t);
		}
		let c = {
			data: s,
			key: a
		};
		return this.layerCache.size > Ve.layer && this.layerCache.clear(), this.layerCache.set(a, c), c;
	}
	layerPixels(e, t) {
		let n = this.layerBase(e, t);
		if (!n) return null;
		let r = t.color ? this.colorOf(e, t.color) : null;
		return r ? this.tint(n.key, n.data, r, T(e, t.color)?.path ?? null) : n.data;
	}
	buildSheet(e, t = {}) {
		let n = new Uint8ClampedArray(u * d * 4), r = /* @__PURE__ */ new Map();
		for (let i of Ce) {
			if (t.only && i.pix !== t.only || t.except && i.pix === t.except) continue;
			let a = this.layerPixels(e, i);
			a && (We(n, a, i.behind ? r.get(i.behind) : void 0), r.set(i.pix, a));
		}
		return !t.only && t.props !== !1 && (ke(e).bare || We(n, this.wardrobe.art.get(de.glasses)), We(n, this.wardrobe.art.get(de.paper))), n;
	}
	sheet(e) {
		let t = this.sheetKey(e), n = this.sheetCache.get(t);
		return n || (n = this.buildSheet(e), this.sheetCache.size > Ve.sheet && this.sheetCache.clear(), this.sheetCache.set(t, n)), n;
	}
	editsKey(e) {
		if (!e) return "";
		let t = this.editsKeys.get(e);
		return t === void 0 && (t = JSON.stringify(e.cells), this.editsKeys.set(e, t)), t;
	}
	sheetKey(e) {
		let t = Object.entries(e.edits ?? {}).map(([e, t]) => `${e}=${this.editsKey(t)}`), n = {
			...e,
			name: void 0,
			v: void 0,
			edits: void 0
		};
		return JSON.stringify([n, t]);
	}
}, Ue = [32 * u * 4, 64 * u * 4];
function We(e, t, n) {
	for (let r = 0; r < t.length; r += 4) {
		let i = t[r + 3];
		if (!f(i) || n && r >= Ue[0] && r < Ue[1] && f(n[r + 3])) continue;
		if (i === 255) {
			e[r] = t[r], e[r + 1] = t[r + 1], e[r + 2] = t[r + 2], e[r + 3] = 255;
			continue;
		}
		let a = e[r + 3] / 255, o = i / 255, s = o + a * (1 - o);
		for (let n = 0; n < 3; n++) e[r + n] = (t[r + n] * o + e[r + n] * a * (1 - o)) / s;
		e[r + 3] = s * 255;
	}
}
function Ge(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n = 0; n < e.length; n += 4) {
		if (!f(e[n + 3])) continue;
		let r = g(e[n], e[n + 1], e[n + 2]);
		t.set(r, (t.get(r) ?? 0) + 1);
	}
	if (!t.size) return null;
	let n = [...t.keys()].reduce((e, t) => _(t) < _(e) ? t : e);
	t.size > 1 && t.delete(n);
	let r = [];
	for (let [e, n] of t) for (let t = 0; t < n; t++) r.push(_(e));
	r.sort((e, t) => e - t);
	let i = r[r.length >> 1], a = null, o = 0;
	for (let [e, n] of t) _(e) >= i && n > o && (a = e, o = n);
	return a;
}
// ../core/src/characters/art/beard/full_beard.png?inline
var Ke = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEpklEQVR4Ae3BQWok2RUF0BtlEUhESoQemBz4fYQ8a/h+Q2+gwYO/ld6EtJdegqgFtDzWIKiJoGf6k5wEiSARxrivIyE1cGFVRpKl7nb5ngMREREREREREREREREREfnmhRuxR7gR7yTciD3CjZD3E24sORGTkhNLTsSk5MRwI74g3Ig9wo34gnBjyYmYlJxYciImJSeGGyHvL9xYciJ2Sk4MN2KGcGPJiZiUnFhyIiYlJ4YbMUO4seRE7JScGG6EfHUN3hBu9L7DVl1vMNSxwUzhRu87fPz01GBScmJdbzDUscFM4UbvO2zV9QZDHRvIV9fgnYQbve+wVdcbDHVsIPKewo3YI9yIN4QbsUe4EW8IN2KPcCPeSbgRe4Qb8S0LN5aciEnJiSUnYlJyYrgRe4QbS07EpOTEkhMxKTkx3Ig9wo0lJ2JScmLJiZiUnBhuxBeEG7FHuBFfEG4sORGTkhNLTsSk5MRwI/4fhBtLTsROyYnhRswUbiw5ETslJ4YbMVO4seRE7JScGG7EDOHGkhMxKTmx5ERMSk4MN2KGcGPJidgpOTHciP+iwTcq3Oh9h6263mCoY4MDhBu977BV1xsMdWxwgHCj9x226nqDoY4NZgo3et/h46enBpOSE+t6g6GODWYKN3rfYauuNxjq2EBEREREREREREREREREREREREREREREvlnhRswUbsRXFm7ETOFGfCbciJnCjfhMuBEzhRvxmXAjZgo34isLN2KmcCO+tnAjZgo3Qv5DuBEzhRshIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIvIuwo2Q36UPmCHciCN43+EY4UYcIdyII4QbcYRwI35D4Ua84QNm8L7DsUpOxE7JiTiA9x2O4X2HY3jf4RjedzhGuBFH8L7DWz5gppITsVNyImYKN2Lnh++/4w/ff8fr5QLhRhyg5ETslJyIA5WciJ2SE3GgkhOxU3IiDlRyInZKTsQBvO9wrJITsVNyInYa7BFu9L7D1vVygVf3jysMdWwwQ7jR+w7XywWuluf48aefMdSxwQzhRu87bF0vF3h1/7jCUMcGe4Qbve+wdb1c4NX94wpDHRvsEW70vsPW9XKBV/ePKwx1bLBHuNH7DlvXywVe3T+uMNSxwQwlJ2Ly8dNTg0nJiR8/PTWYIdzofYet6+UCr+4fVxjq2PwBe6yeX27P2pObi9MWl4sWV8tz3D08Yahjg5lWzy+3Z+3JzS//Av7+uMJQxwYzrZ5fbs/ak5uL0xaXixZXy3PcPTxhqGODGVbPL7dn7cnNxWmLy0WLq+U57h6eMNSxwQyr55fbs/bk5uK0xeWixdXyHHcPTxjq2GCG1fPL7Vl7cnNx2uJy0eJqeY67hycMdWwwQ7jx4rTF1t/+8qebv/75jzeXixb/+OcvN6vnl1vssXp+uT1rT24uTltcLlpcLc9x9/CEoY4NJg1mCjd636GuNxjq2OBXFm70vkNdbzDUscGBwo3ed6jrDYY6NviVhRu971DXGwx1bHCAcKP3Ha6XC1wtz/HjTz9jqGODA4Qbve9Q1xsMdWwg/1vCjZiEGyEiIiIiIiIiIiJykH8DuY66hMU7NYwAAAAASUVORK5CYII=", qe = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAACVElEQVR4Ae3BMYrkVhSG0f96KjG4HAjDSwQVKtMOtLeqvcxK5u3gZg8mKXjJTW7QSdM0tGzlbgap7bKn+c4RAAAAAAAAAAAAAAD4dEzvmMdhXaaiTW0h72l6oHkc1mUq2tQW8p4m/ONO+oFLOau20F7zOKzLVLSpLeQ9TQdcylm1hfDv+EXv8J5WW+jrt+/ynqaDLuWsI7yn1Rb6+u27vKcJP595HNZ5HFYB+H8yfVLzOKzLVLSpLeQ9TTvM47AuU9GmtpD3NO0wj8O6TEWb2kLe0/RA8zisy1S0qS3kPU1/46RP7lLOqi101KWcVVvoqEs5q7bQXvM4rMtUtKkt5D1NB1zKWbWF3vNFn1Q8Pd9eXt+ufk95T9NO8fR8e3l9u/o95T1NO8XT8+3l9e3q95T3NO1Ufv/1evnjN13KWX5PxdPzTTvE0/Pt5fXt6veU9zQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgsUwPNI/DukxFm9pC3tOE/9RJO8zjsC5T0aa2kPc0HVBbyHuadprHYV2mok1tIe9p2mEeh3WZija1hbynaYd5HNZlKtrUFvKeph3mcViXqWhTW8h7mh5oHod1mYo2tYW8p510QG0h72k6oLaQ9zR9QG0h72k6qLaQ9zQdVFvIe5oOqi3kPU07zeOwLlPRpraQ9zQdUFvIe5r+ctJOtYW8p+kA72n6oNpC3tN0UG0h72k6wHua99RH1BbynqYPqC3kPU0H1Bbynib8nOZxWAUAAAAAAAAAu/wJILwg3O0g8dEAAAAASUVORK5CYII=", Je = "data:image/png;base64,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", Ye = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABPElEQVR4Ae3BsW1gIRBF0TctkJBMPhkdUD0dkJGTkNACFvmupS95/9rWPUcAAAAAAAAAAAAAAODXMf1F8XRqZF1tLPW5TS8qnk6NrKuNpT63CV/O9I8UT6dG1tXGUp/bBAAAvgvTL1U8nRpZVxtLfW7TA8XTqZF1tbHU5zY9UDydGllXG0t9btOLiqdTI+tqY6nPbfoDE76l4unUyLraWOpzmwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8EKYXFU+nRtbVxlKf24T/yvRA8XRqZF1tLPW5TS8qnk6NrKuNpT636YHi6dTIutpY6nObHiieTo2sq42lPrfpgeLp1Mi62ljqc5teVDydGllXG0t9bjPhxyieTo2sq42lPrcJAAAAAAAAAADgEx8WhXAILBF5ZgAAAABJRU5ErkJggg==", Xe = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAACFElEQVR4Ae3BUY0jCQxF0ZfhYQZGYkSGYERGYgYmsvNRH1FUUarU3buj2XuOAAAAAAAAAAAAAAD/C+GWeiPcUj8s3FJvhFsK3+qhE+GWOtGzpQ/CLXu2dCLcsmdLH4Rb6kTPlvCtHnoj3FJPerZ0UbilTvRs6aJwSz3p2RK+3UM/JNxST3q2BAA/KtxSb4Rb6oNwS70RbqkPwi31Rrilfli4pd4It9SLh/5C4ZY60bOlC8ItdaJnSxeEW+pEz5Y+CLfs2dKJcMueLX0QbqkTPVt68dBfKtxST3q2dEO4pZ70bOmGcEs96dnSReGWOtGzpYvCLfWkZ0snHsIfKdxST3q2BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAiXBL4Y/0SxeEW+qLwi11CLfUDeGW+oJwS31BuKW+INxS/6FwS73xSxeFW+oQbqmLwi11CLcMt+zZ0k3hljqEW+qmcEsdwi11U7ilDuGWuincUodwS90QbqkvCrfUIdxSh4c+CLfUi54t3RBuqUPPlm4It9SLni1dFG6pFz1buijcUi96tnRRuKVe9GzphnBL/dazpd/CLXu2dEG4pV70bOnw0AXhljr0bOlfFm6pQ8+Wbgq31KFnSzeFW+rQs6Wbwi116NnSDeGWetGzpRvCLXXo2dKTh/DHC7fUoWdLAAAAAAAAAABc9w/Z7b2a39163AAAAABJRU5ErkJggg==", Ze = "data:image/png;base64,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", Qe = "data:image/png;base64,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", $e = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABmElEQVR4Ae3BsYkdUQyG0d8vdQu3AUfKFamuKcC1qKNBhUysTV5gX1gQzIDXy3eOAAAAAAAAAAAAAADfWqW3hiq99bBKbw1VeguPeOltWWhqWWhX6a2hSm9tloWmloXwxVzn0Rq6zqMFAMAzKr01VOmtTaW3hiq9tan01lCltx5W6a2hSm+9vfRNLAtNLQvtloWmloV2y0JTy0K7Sm8NVXprsyw0tSyEL+Y6j9bQdR4tAAAAAAAAAAAAAAAAAAAAAAD+UOmtoUpvPazSW0OV3tpUemuo0lubSm8NVXprU+mtoUpvPazSW0OV3np76W1ZaGpZaFfpraFKb22WhaaWhXbLQlPLQrtloallod2y0NSy0K7SW0OV3tosC00tCz3uOo/W0HUeLfzlOo/W0HUeLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4RqW38OW99IlKb92wLHRHpbduqPTWDZXeuqHSW/9QpbcGXvrEstAdP3/9/qEbloXuWBa6Y1nojmWhOyq9dcOyEP5j13m0AAAAAAAAAAAAgDs+AIyxnBgWtfEPAAAAAElFTkSuQmCC", et = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAWElEQVR4Ae3BoRHAMAwAMW/4+0/jkuDcBZVIGgAAAAAAAAAAAOCq2jmqHXhR7RzVDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+QDw4Qexi5RQdQAAAABJRU5ErkJggg==", tt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAWElEQVR4Ae3BoRHAMAwAMW/4+0/jkuDcBZVIGgAAAAAAAAAAAOCq2jmqHXhR7RzVDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+QDw4Qexi5RQdQAAAABJRU5ErkJggg==", nt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAkklEQVR4Ae3BMQ7CQAAEsfn/p5fyGoooEqAI2wEAAAAAAADwT1atY9X6nlXrWLV4jFXrWLUAAD5r1TpWretWrWPVum7VOlat71m1jlWLx1i1jlULAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOCtVYvHWrV+Z9W6b9W6b9W6b9X6nVWLx1q1AAAAAAAA4IoXHu4v0aKJzdsAAAAASUVORK5CYII=", rt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAWElEQVR4Ae3BsQ3AIBAAsdt/6QcqKqR0aWwHAAAAAAAAAAAAPM1WTdccwRezVdM1RwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8YQF/tRPtlmzddgAAAABJRU5ErkJggg==", it = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABJ0lEQVR4Ae3BsW3DABAEwS3pqvhivv/8HBJgYAkEZIrwziBJkiRJkiRJkv6XnXQn5WQn3Un5sJ10J+VkJ91J0XfbSXdSTnbSnRRJ369AORQof6dAORQoeowC5VCgSJ+2k+6knOykOykv7KQ7KSc76U7KCzvpTsrJTrqT8mE76U7KyU66k6LvtpPupJzspDspkl4rUA4FyvsKlEOB8r4C5VCg/J0C5VCg6DEKlEOBIkmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEnSL3bSnRQ90066k3KTnXQn5aKddCflop10J+WinXQn5SY76U6Knmkn3Ul5sAJFj1Wg3KdAua5Aua5Aua5AuU+BoscqUCRJkiRJkiRJkqR3/AAaUomhv2fFigAAAABJRU5ErkJggg==", at = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAt0lEQVR4Ae3BwU0CUBBAwZUGX61UuF7+wYtGJIAJMzMAAAAAAADAu6l2jmrnyaqdo9rhIS7zINXOUe3wXqqdo9oBgOeodo5q50bVzlHt3KjaOaqdJ6t2jmrnG5fhX6p2jmqH91LtHNUOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPyo2uHfuMyNqp0XqnbuUO3codq5Q7XzQtXOF5d5suv1+jH8WbXD+6p2AAAAAAAA4Dc+AQRCOdnaOGH+AAAAAElFTkSuQmCC", ot = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAlElEQVR4Ae3BwQkCURBAsenw9V/NePlXQVlYWUwyAAAAAAAAAPyVaueodm5W7RzVDs9S7RzVDgDADaqdo9r5UrVzVDtfqnaOaudm1c5R7fAs1c5R7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvFft8FzVzg9VOxdUOxdUOxdUOz9U7fBc1Q4AAAAAAAB84gX2CS4hNHxjugAAAABJRU5ErkJggg==", st = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAlElEQVR4Ae3BwQkCURBAsenw9V/NePlXEVlYWUwyAAAAAAAAwL+pdo5q52bVzlHt8CzVzlHtAADcoNo5qp0vVTtHtfOlaueodm5W7RzVDs9S7RzVDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAe9UOz1Xt/FC1c0G1c0G1c0G180PVDs9V7QAAAAAAAAB89AJpnC4h6yWxDQAAAABJRU5ErkJggg==", ct = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAsElEQVR4Ae3BSY7CAAAEsfr/p3uOuUxEBGITtgMAAAAAAOD3rFqHVet1Vq3DqsVLrHPrmlXrsGpds84tPt46twDgqVatw6p13ap1WLW+x6p1WLV+xDq3blvn1m3r3Hq+dW7x8da5BQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/WbX4WqvWfdbjVq37rVr3W7W+16p1p/Ve6zHrMesx670WX20BAAAAAAAAXPYHOrs7xc/bAlQAAAAASUVORK5CYII=", lt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAw0lEQVR4Ae3BMW4bUQBEsWfd/86Tv9WmcOEIsWxAJAMAAAAAAADeyY5q3XbpRXZU67ZL/HePvsGOat12ifewo1q3XQKA77WjWrdd+qId1brt0hftqNZtl15kR7Vuu/SJR/w6O6p12yXew45q3XYJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD61o1r8Go/+wY5q/ZAd1XrSjmo9aUe1nrSjWj9kR7X+8uiFPo7qI56yo1q8px3VAgAAAAAAgK/4AwdhkH0LCF9BAAAAAElFTkSuQmCC", ut = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAA10lEQVR4Ae3BMW4bUQBEsffvf+hJoWKLRRxBgpHIIRkAAAAAAAA/1+luXU4P63L6XutyeliXE99u3a3nrFq1LqtWreesu8XHWHcLgH/I6edZl9PDupy+ti6nh3U5fW1dTg/rcvpe63J6WJfTf2Ddreetu/W8dbees2rVuqxatZ6z7hYfY90tAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPidVYuPtWq9Z71u1XrdqvW6Vet1q9bfs2q9af1d6z3rPes963Wr1nsWH20BAAAAAAAA/NEvdEo/z4LIrHoAAAAASUVORK5CYII=", dt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAt0lEQVR4Ae3BwU0CUBBAwZUGX61UuF7+wYtGJIAJMzMAAAAAAADAu6l2jmrnyaqdo9rhIS7zINXOUe3wXqqdo9oBgOeodo5q50bVzlHt3KjaOaqdJ6t2jmrnG5fhX6p2jmqH91LtHNUOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPyo2uHfuMyNqp0XqnbuUO3codq5Q7XzQtXOF5d5suv1+jH8WbXD+6p2AAAAAAAA4Dc+AQRCOdnaOGH+AAAAAElFTkSuQmCC", ft = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAlElEQVR4Ae3BwQkCURBAsenw9V/NePlXQVlYWUwyAAAAAAAAAPyVaueodm5W7RzVDs9S7RzVDgDADaqdo9r5UrVzVDtfqnaOaudm1c5R7fAs1c5R7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvFft8FzVzg9VOxdUOxdUOxdUOz9U7fBc1Q4AAAAAAAB84gX2CS4hNHxjugAAAABJRU5ErkJggg==", pt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAlElEQVR4Ae3BwQkCURBAsenw9V/NePlXEVlYWUwyAAAAAAAAwL+pdo5q52bVzlHt8CzVzlHtAADcoNo5qp0vVTtHtfOlaueodm5W7RzVDs9S7RzVDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAe9UOz1Xt/FC1c0G1c0G1c0G180PVDs9V7QAAAAAAAAB89AJpnC4h6yWxDQAAAABJRU5ErkJggg==", mt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAgElEQVR4Ae3BMQ7CQAAEsfn/p5fyWhQJUILtAAAAAAAA+D+r1rFqfc+qdaxa3MaqdaxaAACftWodq9b7Vq1j1bqPVetYtQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeKJVi9tatX5n1bpu1bpu1bqvVQsAAAAAAAAAeLQXcOwj3SJzw2UAAAAASUVORK5CYII=", ht = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAw0lEQVR4Ae3BMW4bUQBEsWfd/86Tv9WmcOEIsWxAJAMAAAAAAADeyY5q3XbpRXZU67ZL/HePvsGOat12ifewo1q3XQKA77WjWrdd+qId1brt0hftqNZtl15kR7Vuu/SJR/w6O6p12yXew45q3XYJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD61o1r8Go/+wY5q/ZAd1XrSjmo9aUe1nrSjWj9kR7X+8uiFPo7qI56yo1q8px3VAgAAAAAAgK/4AwdhkH0LCF9BAAAAAElFTkSuQmCC", gt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABnUlEQVR4Ae3BgW3jMBBE0SGQgraKLWYLYjGsgh3NCfABDCTEdqQYuVz+ewIAAAAAAAAAAL9LZbgyrJ3KcGVYL1YZrgxrpzJcGRa+VNORtTTdWEvTHZVhbfqYTe9UhrXpYzbdZy1NN9bShJezjqznWJIlWYslWZL1HOvIwo9hHVkA8FKV4cqwdirDlWE9UBmuDGunMlwZ1gOV4cqwdirDlWG9WGW4MqydynBlWDtN/x9rabqxlqb7rKXpxlqa7rOWphtrabqjMqxNH7PpncqwNn3MpvuspenGWpp+AevIep51ZD3POrKeY0mWZC2WZEnWc6wjCz+GdWQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8pDJcGRb+GW/6hMqwNn3MphP6mLqiMqxNH7PphMqwNn3MphMqw9r0MZtOqAxr08ds+gaVYW36mE1/vekT+pi6qEmyTupj6oo+pq7oY+qKPqauqAxr08dsOqGPqa9gfS/rGusa6xrrPEuyrrHwo1kAAAAAAAAAAAAA8NAfehOdbDzLpnEAAAAASUVORK5CYII=", _t = "data:image/png;base64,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", vt = "data:image/png;base64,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", yt = "data:image/png;base64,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", bt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEnElEQVR4nO2dv44TMRDGQ+QrKGmuQEhXQEMBOtDVFHQU8BoU8DhQ3GscxXUUNJScoKDhikgIJF6AZqVDE2kix6ztGY/tTbLfT1ol2d3P492ZtZ2V/ywWAAAAAAAAAAAAAAAAAAAAAAAAADh4nHM3qWOp4zVs5+y3sj1XluENPnnxOnoyHaOt1BE553L6KfsIgkYB4Dv//ss3NwQfo++0L5cYpZE6T+rAlH0EQcMSgFhdnq8/H7x6u9nH3+kYbWNOkAZQSsvpp+yDxgHA+DebHTMMwy3aUglaHMjp+4Eg0YEGAZAidMhY2yHlwLFSoJaTrY1IN7Heitb+VgBcf3gffbp9p0lKAg1+ermGaCqPkkaspCE6pd56XGt/EwBWh5JjUs7RnpdiLK+WNkhNfera6FhOn/IDHaud/9EqgBt6JKKNG2ipjEUPFmi09kMtcXR0tNnH3yVprIz6qTHnn//K0cZFjv9bovc1YVqt7PN5/qd/LH/l24T6WNq7ivT6nSQxbeRzUcQ6fsGjfYoLSpQujhkqtn+mJloFsBO4gVa74RdjzF74tzBGqv6VvMiSnGttv/RgLP+xa/qvBKjh5NBZlrqzZtBRUZhLz+1B8Z4iV02G11/0HkDzBPcuQRhu7eb+GrXST400/ztfnFmeAAq48InQlgBDkMa+6UOalwBTE16g/1tSAg2J8/dRr71+AAAAAAAAAAAAAAAAAAAAAAAAABwg3PU5pFd3aKv9fddb0drf6iEi6f/Gg0RTGaA0fly829pPA0Sl2lL70Dv1/dt80XR+jDnB4gCrfehd0f2Lzg8QE8aQOiA3QLLUPiijeqfQqR2Ys08DO8ZKoGEY1oNWrfmfSi/Nf3j94uHhqXO0fedjpUCpfY3eyrXBPjuplb6EouHhLboXW+337PI8FNr351eorS9FNDhUAkdm7q+O9DzQB1ejrm4xPwDoQ7I+94d38+/aQ5Nq20/lQRqobkb6bvMDaNKxlgDWOnKYkT4bAL3Hk4294Olpf25UaQO0Ztfyc0hUf7qtbQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADsFtJ1AsEOjw62OpBX/yS0AWENoH3XW5Hazw4PL3Wg36WbZgcp6Q0cBpBGy/b2Ve+MASS1Hw2AcMj3lEun+evgSvHzT3ptADpPTwHM+3rZZywBJLG/lDifboBmXLqfWc2SsWN6TmNsf8kaeiV6f/nbnvYtASi1v2w5KseyVHwYOLml1WMB/Pfn9yp6QnotLey30i9z041MvWqmdVjY7XsPt5xYql9dnhc9gbXst9Ivey1dWnLz/FHFpQ7gm2DVW6hhv5Ve3AjUGKcSxH9y/ZXIe9a9bNtSkq0OXB+dcDFWJ5fUQxpdzP7xo2frzz/fPqkmqfAvnIrCX18+qiaYOAn0VvtT68PrH50hhG82QQb9RDSzdFgCILRJeaK8ECWzhJCeisI7vz8vrq6+qmc6OZ6Lnuvtu0+eb17+8PyzPN+sdM5cf8ud7+vOzp5ubJamE8sPpw29oArwo4T2nZ4+Xn+XRqDmfKtOmjZ9lqbpZq5Xv8wofWqnfo8OwGIu/AO44wJq80Gq6QAAAABJRU5ErkJggg==", xt = "data:image/png;base64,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", St = "data:image/png;base64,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", Ct = "data:image/png;base64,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", wt = "data:image/png;base64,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", Tt = "data:image/png;base64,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", Et = "data:image/png;base64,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", Dt = "data:image/png;base64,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", Ot = "data:image/png;base64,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", kt = "data:image/png;base64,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", At = "data:image/png;base64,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", jt = "data:image/png;base64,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", Mt = "data:image/png;base64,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", Nt = "data:image/png;base64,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", Pt = "data:image/png;base64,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", Ft = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADsElEQVR4Ae3BsW3jWBQF0PsxE9mAM98iHLoCF8EeFlQTIsEeFlAFLIANsAJnYqRAAQP7mZGl7/Tt/MUPBMGyRViDnZ2550BERERE/jwBGUnHDGYWcEEkHTOYWYB8WcABkl6UDfquRTKNA5KibNB3LZJpHGBmAUdIOmYws4AjJL0oG/Rdi2QaByRF2aDvWiTTOMDMAuQivuFAjLGOu32FbLtZhxhjHXf7Ctl2sw54R4yxvr6+roqygT094+rmFm+vL0iKsoE9PePq5hZvry8ws4B3xBjruNtXyLabdYgx1nG3r5BtN+sAuZiAC7u7f3Bkw2Mf8MPd/YMjGx77ABH5NQT8Jkg6ZjCzgAMkHTOYWcABko4ZzCzggkg6ZjCzgB8CfiMkvSgb9F2LZBoHJEXZoO9aJNM4wMwC3kHSi7JB37VIpnFAUpQN+q5FMo0DzCzgHSS9KBv0XYtkGgckRdmg71ok0zjAzAKOkHTMYGYBR0h6UTbouxbJNA5IirJB37VIpnGAmQVk3/AbiTHWcbevkG036xBjrONuXyHbbtYBJ8QY67jbV8i2m3WIMdZxt6+QbTfrgBNijHXc7Stk2806xBjruNtXyLabdcA7Yoz19fV1VZQN7OkZVze3eHt9QVKUDezpGVc3t3h7fYGZBbwjxljH3b5Ctt2sQ4yxjrt9hWy7WQccCJBfyt39gyMbHvuAH+7uHxzZ8NgHiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIgcIek4E0nHhZF0nImk4whJx5lIOo6QdJyJpOMISceZSDoujKTjTCQdh0g6ZiLpOEDScSaSjgMkHTORdGQkHTORdGQkHTORdGQkHTORdBwg6TgTSccBko6ZSDouhaRjJpIO+RdJx0wkHSIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIvLHCfhJSDpOMLMA+SV8xwkkHSeYWcAHSLqZBWSL5cr7rkUyjQPOQdJxgpkFfIKk4wQzC/gESccJZhbwCZKOE8ws4Ccj6TjBzAKy73gHSTezgGyxXHnftUimccBHSLqZBRz4u/4rYAaSbmYB2WK58r5rkUzjgM+QdDMLyBbLlfddi2QaB3yGpJtZQLZYrrzvWiTTOOAzJN3MArLFcuV91yKZxgHnIOk4wcwCPkDSzSwgWyxX3nctkmkc8CGSjv8QSccXkHR8AUnHF5B0fBFJx4HFcuV39w9+d//gJB0fIOmQ/y+SDhERERERERERERERERERERERERERERGR8/wDY2nWn1e+6ocAAAAASUVORK5CYII=", It = "data:image/png;base64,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", Lt = "data:image/png;base64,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", Rt = "data:image/png;base64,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", zt = "data:image/png;base64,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", Bt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAIDklEQVR4Ae3BsY3byhaA4X/8NjpwDwwcMWHMCk4LU4BbUEz4KlYLjDaaFk4BxsRMJroBQzVw0nkiYAGCIMlar/2ur998H03TNE3TNE3TNE3TNE3TNE3TNE3TNE3TNM0fTFXrPM+VO+Z5rqpa+UVUtc7zXLljnueqqpXmpwl8o6o1xsi6rrg7t4gIXdeRUsLMAldUtcYY+fz5c+CGeZ5rSgkzC1xR1RpjZF1X3J1bRISu60gpYWaB5t1euEFE2OScGceRjbvj7pRSuEVVa4yRdV3Z7XaVG9Z1JcbISTWzwJVSCmciQs6ZcRxpfp0XLpRSEBHcHRHh0uFwCDxJRNjknBnHkWeYWTAzzqZpqlxwd0SEUgrNz/PCN2YWzAxVrTFGSimcuTuPqGodhoFSCiKCuyMiXHJ3RIRSCsMwcFLNLHCHu3Pm7vR9T0oJMws0P80HbiilcObubOZ5rtxhZuFwOITD4RByzvR9j7tz5u70fU/OmcPhEA6HQzCzwB3zPFe+cXc2pRS+R1XrPM+VO+Z5rqpauUNV6zzPlTvmea6qWrlDVes8z5U75nmuqlq5Q1Ur36GqlTtUtc7zXLljnueqqpULgSuqWnnAzAIPqGodhoHNsiwMw8DZsiyYWeABVa08YGaBG1S1DsOAiODu3CIidF1HSgkzC1xQ1RpjZF1X3J1bRAR3Z1kWzCxwQVVrjJHPnz8HHpjnuaaUMLPABVWtwzBwOBwCD+x2u7osC2YWuKCqNcbIuq64O7eICF3XkVLCzAInL1wxs8A7LcvC2bIsvIWZBX5Q3/es64qIsMk5MwwDIsJZKYV7SimICCLCJufMMAyICGd937MsC7eUUvieUgr39H3Pe5RSEBFEhE3OmWEYEBHOSilcCvwhVLUOw4CI4O6ICDlnhmFARNjv94E3mKap5pwZhgERwd0REdydZVkws8BvbJqmmnNmGAZEhP1+H7jhhT+EmQUzQ1XrMAy4OxsRwd15K3dnIyK4O5ucM2YW+BdwdzYigrtzzwf+cO7OZrfbVZ602+0q37g7/za73a7yjbuz2e12lRv+wx/m06dPX15fX8PHjx+/cHI8Hjkej7y+vgae9PXr178+fvz4hZPj8cjxeOT19TV8+vTpy99///0Xv7mvX7/+9fHjxy+cHI9Hjscjr6+vgaZpmqZpmqZpmqZpmqZpmqZpmqZpmqZpmqZpmqZp/liBC6paY4yUUril73tSSphZ4BdQ1RpjpJTCLX3fk1LCzAI3qGqNMVJK4Za+70kpYWaBG1S1xhgppXBL3/eklDCzwA2qWmOMlFK4pe97UkqYWeAGVa0xRkop3NL3PSklzCxwg6rWGCOlFG7p+56UEmYW+CbwjarWGCPruvJI13WklDCzwBVVrTFGSinc0vc9KSXMLHBFVWuMkXVdeaTrOlJKmFnggqrWGCPruvJI13WklDCzwAVVrTFG1nXlka7rSClhZoELqlpjjKzryiNd15FSwswCF1S1xhhZ15VHuq4jpYSZBS6oao0xsq4rj3RdR0oJMwucfOAnUdUaY2RdV0QEEUFEEBFEBBFhXVdijKhqpfktfOBCKYWNu3PN3XF3Sin8KqUU3B1355q7syml8D3uzjV351nuzjV351nuzjV351nuzjV351nuzjV355bAFVWtMUZKKYgIG3fncDgE7lDVOgwDGxHB3RERLrk7IoK7s1mWBTML3LHb7aqIsHF3+r4npYSZBb5jmqbKBXen73tSSphZ4AFVrTFGSimICJf2+33gO1S1xhgppSAibNydvu9JKWFmgQdUtcYYKaUgImzcnb7vSSlhZoEHVLXGGCmlICJs3J2+70kpYWaBCy/cUEph4+48w8yCmbFR1RpjpJSCiLBxd/q+J6WEmQWe5O6clVJ4lrsjIpyJCG8lIlxyd95CRDgTEd5KRDgTEd5KRDgTEe554YZlWbimqtXMAk8opbBxd85KKTxLVeuyLPyoZVm4lnPmWSkl3iOlxLWcM89KKXEt58yzUkpcyzlzS+AnU9XKA2YWaJqmaZqmaZqmaZqmaZqmaZqmaZqmaZqmaZqmaZqmaZqmaZqmaZrmNzdNU6X5bX3gO6ZpqvwAVa3TNFVOVLWqauUHTNNUeYdpmirvME1T5R2maar8g6ZpqjwQuENV6ziObHLOnJlZ4AmqWsdxZJNzZmNmgSepah3HkU3XdaSUMLPAk1S1juPIpus6UkqYWeBJqlrHcWTTdR0pJcws8CRVreM4sum6jpQSZhZ4kqpWMwvTNNX9fh94I1Wt4ziy6bqOlBJmFrjygTcYx5FnqGrlxN1xdzYxRlS18i+0rivjOPK/Nk1T5WSe56qqlV/gA3eYWXB33J1NjJGcM88ys3A4HMLhcAhmFngDVa3jOHK2rivjOPIsVa3DMLBxd9Z1ZRxHnqWqdRgGNu7OW6lqHYaBjbuzrivjOPIsVa3DMLBxd9Z1ZRxHnqWqdRgGNu7Ouq6M48gtLzxwOBwCJ9M0Vd6plMI/QUR4DxFhk3PmR4gI7yEivIeI8MgHvmOapurulFJ4i2maKt9M01T7vuct3B13x91xd3LOvEfOmfeIMaKqlR+Uc+Y9cs68R86ZW154YJqmyomI0HUdy7LwDDMLZsbZfr8PvJGIcCnGyEk1s8ATRITNfr8PnMzzXIFqZoEniAib/X4fOJnnufIGIsJmv98HTuZ5rkA1s8ATRITNfr8PnMzzXIFqZoEniAib/X4fOJnnuQLVzAJN0zRN0zRN0/wf+y960GFGvgZ0UwAAAABJRU5ErkJggg==", Vt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAENUlEQVR4nO2dz3HqMBCHDZNTykgBObsHd0Aq4ZBTDqmEdOAefKaAlMGVN5sXZYTR35WFwf6+GSZ5tn9aybsSgpddNw0AAAAAAAAAAAAAAAAAAAAsnq7rzqFzofNT2I7Zr2V7rWzHN3i323kvNue0jkhxbsw+QVApAIzzv7+/m4+PjytHyTE5F3KQtHE4HM5aB6baJwgqrQByg0MMw9B8fX01bdteOSEngFxaaVPaFhshYn2EPJ7GB06nU/P8/Hx1oTim7/uN/N627VnrnNA1pv2maZzt+/oGE60AqYxnqZnBxkk+zDnXChKb+amUbiK7mfWl5Nq/CID39/fN8Xh0im2nyUy1ZusFPn3onN2eHUwuvfTR137KJjZ2g3Yz60vP59r/CwDboa5ZHJrZgjgm5Jyc62L2XcFnAie2B3GtPlPq397evGOTczG9b2IJcm7q/qveAlwds/+dEkChgZaQ8hZUUz83uf2/2gQuldiq0/9/G1K3n6r39aO23qebZAW4B8yKIvuEGjP1dDr97WFqrV5zsJgAiM3y/X6fvAPfB65N2efMjav/vjE9pS4ln5+fNxl4Tfuy+YnN3q7rzq5PK6FPN/eEr/++8U++B5g7gIRHdmAtfONf1FvAPdB5Pqun/k9qqR4833jl3Lxu5XoAAAAAAAAAAAAAAAAAAAB4bLwJFi8vLxfHJanAzg+sRan9R9eXkmt/48vwdSGNSgZvaBAlN6DUPvou+/5tUm9eihNKHFBqH32nun9Z9QFC16Q4IFbgoTS9HPLZTpkbN4UDb2HftQL1fb8p7f+c+pz+2+N3pof7kjt96dlT1AcosW/rffbluOxBYvphGLxjkONafan9WnpneniM0LUxB2raTLl27tzAfqL+a/VaJssMMpEV+/vz1OvgNngzg+xZFJtRmoiMaXLso9ffP+8KYBdjkt9znWAXdNI4UGv/N7B+VpfX19efYzlp3f3K9NUKRJQGUAlmoNqCD/2K9M4AmDuTdm77a2Ly76Vjm7slVdcAAAAAAAAAAAAAAAAAAAAAAAAAAAC4C6r9ha5dKCL0ONWQXn7yV8R1iT406nA4qHP4xPkl+fwSQCX2hUfXlxKzvw3NQBGXOLC0mIMJoJyHPrr673qYcq6+y3xq1xT25adGm2N/GzKudeD4RmkzgY19SS3TPDbN7n+pvm3bn9ct7RvHaQIw1b53BbAHq3Vg6iPlQwUn7P6k7gdq6IXUsdxj/316ZwDIhabahLxyI3+JDMOwyJoG0U2g1vmSmmyWnSkCqNQBcztwmLn/Pn1wE6h1nKwgkuErQSAvMZ5LaTr5WJ+zhK5J790EmuIC98LvQ6mTb4CpFaQNpONK9Fuf8+0CD7cs7mCjtWsXjNIUjepXpH8KOd8ItQUbNLrx6hOrLuZjtFpkv3f2K9FflVtNaKwqrj7wdTAAQFOBf/3+jkT12lhRAAAAAElFTkSuQmCC", Ht = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAH80lEQVR4Ae3BIXMbSRMG4HdyDjvWYLFZaqjJEpMmhkNM9AsEZSy0IssH+mcME2pissR0q4yWmAwYKCJw/UlV3q9UKkmRrNzlkuvngTHGGGOMMcYYY4wxxhhjjDHGGGOM+Y0xs8YYFUfEGJWZFX8TZtYYo+KIGKMys8L8MA4fmFlDCMg5Y6uUgufnZ4eN6XSqRIStqqqQUoKIOOxhZg0hYDabORwQY9SUEkTEYQ8zawgBOWdslVLw/PzssDGdTpWIsFVVFVJKEBEHc7UbHEFEGBERvoeZNYSAnDPm87mWUvD8/OywMZ1OlYiQc0YIARsqIg4nEBFGRATz97jBAaUUEBF2tW3rcAEiwoiI8D0i4kQEo/l8rthRSgERwfxYN/ggIk5EwMwaQkDf9xiVUnAKM2sIATlnbJVSQETYVUoBESHnjBACNlREHI4opWBUSoH3HikliIiD+WG+4AgiwoiIEGNUHCEibjabubZtXdd18N6jlIJRKQXee3Rdh7Zt3Ww2cyLicESMUYkIIyLCOZhZY4yKI2KMysyKI5hZY4yKI2KMysyKI5hZY4yKI2KMysyKI5hZ8R3MrDiCmTXGqDgixqjMrNjxB/bc3t42b29veH9/xzAMC2x8/fq1eXt7w+3tbTMMwwIn3N7eNt++fcNff/2Fl5eXBTYeHh6aP//8E29vbxiGYYETmFnf3t7w/v6OYRgW2Pj69Wvz9vaGrWEYFjiAmTWEgJwz7u/vG+998/r6usDGdDrVh4eHZrVa4e7uDuv1uhmGYYEdzKwhBOSccX9/33jvm9fX1wU2ptOpPjw8NKvVCnd3d1iv180wDAvsYGYNIWA2mzkcsVwuF09PT816vW6GYVhgBzNrCAHL5XKBE56enpr1et0Mw7DADmbWEAJyzri/v2+8983r6+sCG9PpVB8eHprVaoW7uzus1+tmGIYFNm6wR0Qc9oiIwwVSStjVdR3OJSIOe0TE4UJEhBER4VJEhBER4VdDRBgREY65wQ8mIg57RMThH1RKARFhV9u2DieIiBMRjObzuWJHKQVEhGNExIkIvmc2mzkcICJORPA9s9nM4QARcSKC0Xw+V+xo29bhgBv8JkTEiQiYWUMI6Pseo1IKLlVKwaiUAu89UkoQEYdfQCkFo1IKjvmC3xQRYUREiDEqzhRjVCLCiIjwK4kxKhFhRESIMSr+C5hZscHMig/MrLgQMys+MLNig5kVvwhmVnxgZoUxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGN+aw47mFlDCOj7Hod475FSgog4/A2YWUMI6Pseh3jvkVKCiDgcwMwaQkDf9zjEe4+UEkTE4QBm1hAC+r7HId57pJQgIg4HMLOGEND3PQ7x3iOlBBFxOICZNYSAvu9xiPceKSWIiMMBzKwhBPR9j0O890gpQUQcPjh8YGYNISDnjFOqqkJKCSLisIeZNYSAvu9xiPceKSWIiMMeZtYQAnLOOKWqKqSUICIOO5hZQwjIOeOUqqqQUoKIOOxgZg0hIOeMU6qqQkoJIuKwg5k1hICcM06pqgopJYiIww5m1hACcs44paoqpJQgIg47mFlDCMg545SqqpBSgog4bNzgB2FmDSEg5wwiwiE5Z4QQsKEi4mB+ui84oJSCfaUU/FNKKdhXSsG5SinYV0rBuUop2FdKwblKKdhXSsG5SinYV0rBuUop2FdKwSEOe5hZQwjo+x5EhK1SCrz3SClBRBz2MLOGEJBzxlYpBUSEXaUUEBG2qqpCSgki4rCHmTWEgL7vQUTYKqXAe4+UEkTE4YT5fK7YU0qB9x4pJYiIwwnMrCEE9H0PIsK+tm0dTmBmDSGg73sQEbZKKfDeI6UEEXE4gZk1hIC+70FE2CqlwHuPlBJExOEEZtYQAvq+BxFhq5QC7z1SShARhx03OIKIMCIinCIiTkSwxcwaQkDf9yAibJVS4L1HSgki4nAGIsKIiHCurusQQkDOGSMiwqWICLuqqkJKCeciIoyICJciIoyICJciIoyICMfc4ICUEq5FRBgRES6RUsI1Ukq4RkoJ10gp4RopJVwjpYRzOfxgzKw4QUQcjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDH/cjFGhfnX+oLviDEqPoGZNcaoOWcws+KTYoyKK8QYFVeIMSquEGNU/EQxRsUJf+AIZtanp6cm54z7+/vm5eVlwcw6DMMCZ7i9vW2+ffuG1WqF9/d3DMOwwAWYWSeTSbNarfD4+Ngsl8sFLsDMOplMmtVqhcfHx2a5XC5wAWbWyWTSrFYrPD4+Nuv1uhmGYYEzMbNOJpNmtVrh8fGxWS6XC1yAmXUYhsV8PteXl5cFLsTMOplMmtVqhcfHx2a5XC5wwBeciZk1hIBzMLPiB2NmxRWYWfFJOWfUdY1rMLPiQvP5XLERY1RmVlyBmRUH3OAIEXF1XSs2uq6DiDgRwblExIkIPoOZta5rjHLOCCFARHAOZta6rjHKOaOua4gIzsHMWtc1PouZta5rjHLOqOsaIoJzMLPWdY1Rzhl1XUNEcA5m1rquMco5o65riAj2fcEJbdu6tm1dXdf42XLO+Jm6rsPv6Au+Yz6fKz4hxqj4MJ/PFVfqug7X6LoO1xARhyt0XYdrdF2Ha3Rdh0NucMJ8Pld8gog4EcGobVuHK4mIwye0betwhbZtHa7Qtq3DFdq2dbhC27YOxhhjjDHGGPN//wPDeiNjqjp2JQAAAABJRU5ErkJggg==", Ut = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADuklEQVR4Ae3BMZLbOBAF0A+Wkw6IDKfjFVBdnfYJkCrALZWBgcJeB9SWSmVZojQjezz/PRARERERERERERERERERERHRP87MAjeYWeCTmVngBjML0IeacEVEYGaBK2YWIoJ7zCxwg5kF7hARmFngipmFiIA+1oQrrbUkIlDVwEZVQ0TQWku4Q0RgZoErZhYigntaa0lEoKqBjaqGiKC1lkAfasKDWmsJD2itJRGBqgY2qhoigtZawgNaawn0FhPoW5vwIHcPvIm7B55kZoEbzCxwh5kFbjCzwB1mFrjBzAKfzMwCN5hZ4MqEf4yIwMwCV8wsRAT3iAjMLHDFzEJEcM/hcEi44XA4JHwyEYGZBa6YWYgI3sLdQ1UDG1UNdw+8ibuHqgY2qhruHniQu4eqBjaqGu4e+CLcPVQ1sFHVcPfAd+HuoaqBjaoGdlLVwEZVw90DX4iqBjaqGrhhAn1rE74Jdw88yN0DX5i7B664e+A7UdXARlUDO6lqYKOqgS9GVQMbVQ0QERERERERERERERERERERERER0T8t4RdqrTHPMy6t64ree8Ib1FpjnmdcWtcVvfeEB9RaY55nXFrXFb33hAfUWmOeZ1xa1xW994QH1FpjnmdcWtcVvfeEB9RaY55nXFrXFb33hAfUWmOeZ1xa1xW994QrP/AJaq0xzzMureuK3nsC/VUm0Lc2gb61CTfknHGWc0bvPeFNeu8p54yznDNekXPGXjlnvCLnjLOcM/bKOeMs54y9cs44yznjlgk3jDFwNsbAXjlnnOWcsdcYA2djDLxijIG9xhh4xRgDZ2MM7DXGwNkYA3uNMXA2xsAtEx5Uaw3sMMbA2RgDe9RaA/QWCZ+g1hrzPOPSuq7ovScQERERERERERERERERERERERERERERERER0RdgZgH6usws8IRSSmBTSgk8ycwCLzCzwAvMLPACMwv8QWYW+I0JN5RSAj+JCMws8GallHD3EBG4e2CnUkq4e4gI3D2wUykl3D1EBGYW2KmUEu4eIgJ3D+xUSgn85O6BJ5RSwt1DRODugRsmfIJSSuADnU4nvOJ0OuFPOp1OeIa7B34ys8ALTqcTbpnwC6WUOB6PCS84Ho8Jm+PxmLBDKSWWZcGzSimxLAueVUqJZVnwrFJKLMuCZ5VSYlkWPKuUEsuy4BETfuF4PCZsWmsJ9M+acIe7B57g7oGNmQXor/QDv+HugSccj8fUWsPZ4XBI+ENaawkvaK0lvKC1lvCC1lrCC1prCURERERERP/7D1/pnsW/PvGIAAAAAElFTkSuQmCC", Wt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABV0lEQVR4Ae3B242jUABEwQZ1dDcIf3RgBOH4kHqNxPfMGOTX+lQJAAAAAAAAAAAAAAAAwDdIUu2SVE+WpNolqfB8SZqkOiBJtUtSHZCkSSo8jPUgy7JMSaqbZVkm4S3NAh4lSZNUwLMlqXZJqjslqXZJqg+TpNolqb5RkiapDkrSJNWHStIk1Q9m4avNAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8MtsV3tasX9iuThhjaGO7OsB2dYLt6gTb1Qm2qxeyXf1g1i/GGNrYrg64Xq9Tkq7rOtmu7rSu66QTxhja2K4OGGNoY7s6YIyhje3qANvVCWMMbWxXRyWpbmxXd7Jd3SSp7epFklQvlKQ6wXZ1QpLqjCS1XR1gu7pJUuGtzPqjZVmmy+Ui/F9mPcG6rpPtCp8tSfXFklTfzHYFAAAAAPhg/wA/7nn0JngYagAAAABJRU5ErkJggg==", Gt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAACPElEQVR4Ae3Bsa0aYRAE4MFyRA2gDV9IviIgpgI6Wek6cCdTBoH1cqLThpYowcRjBxc5sMR/Mtaz5/tgZmZmZmZmZmZmZmZmZmZmZmb/A1YIC1YIL8YKYcEKwV6vmWqmMIAVwoIVwoBmqpmC/TGf8Ru7wwnb/RnAEc+6fPm2aabw09vlfYMBu8MJ2/0ZwBH2AT3mSfr+VTAzeylWCAtWCE9ihbBghfAkVggLVggvxgphwQrhf9RMNVMY1Ew1UxjUTDVTGMAKYcEKYUAz1UzhNz7jH7Y7nLDdnwEcMWJ3OGG7PwM4YsTucMJ2fwZwxLMuX75tmin89HZ532DA7nDCdn8GcIR9QI95kr5/FczMzMzMzMzMzMzMzMzMzMzMzMzMzIawQliwQngxVggLVghPYoWwYIXwJFYIC1YIT2KFsGCF8GKsEBasEEY0U80UBrBCWLBCGNBMNVMY1Ew1UxjUTDVTGNRMNVMYwAphwQphQDPVTOFvaaaaKdiQZqqZgpmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZnZn8QKNVOwj4kVaqawUjOFAaxQM4VBrFAzhUGsUDOFQaxQM4W/hBVqprBWM4WVHvMkDGqmsEIzhRWaKazQTGEAK9RMYaVmCms95klYoZnCCo95ElZ4zJOwwmOehBUe8yQMaqaw0mOehF98whPutyvWeLu8b7DC/XbFGvfbFWvcb1escb9dMert8r55zJOwwv12hX1gzRTMzMzMzMzMxv0A7H4jTE6qCagAAAAASUVORK5CYII=", Kt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABfUlEQVR4Ae3BUZEjQQxEwWIiHiImSkVJaOp+msD0xNnh2JcpAAAAAAAAAAAAAAAAAH+Bp6LDU9GHeSo6PBXh89addUcXPBUdnoourDvrjvCb1p11RwAAfI6nosNT0UOeig5PRQ95Kjo8FX2Yp6LDU9FftO6sO7q07qw7urTurDu64Kno8FR0Yd1Zd4TftO6sOwIAAAAAAAAAAAAAAAAAAACA5zwVHZ6KPsxT0eGp6CFPRYenooc8FR2eih7yVHR4KvowT0WHp6Ib6866owueig5PRRfWnXVHl9addUeX1p11R5fWnXVHFzwVHZ6KLqw7646+Zd1Zd4Qr6866IwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP/JU1l3hN/kqaw7emnd0QVPZd3RJU9l3dElT2Xd0SVPZd3Rl3gq647eWnf00rqjS+uOXlh39MK6oxfWHV3wVNYdvbTu6K11R1+07uiFdUcvrDt6Yd3RpXVHL607wu9adwQAAAAAAHDpH5aQ8jk8wbTuAAAAAElFTkSuQmCC", qt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEJUlEQVR4Ae3BMWojWRcF4PP+UdapI4GjguZs4a6ht/AWI0EtRVuo1OlFqaIL4maVV9iZ37TAhqKQrVLbnvl7ON8HEREREREREREREREREREREREREREREfmTFSyYWeu6DiQxFxHITLh7wRcys9Z1HUhiLiKQmXD3Avk0G1xBEkskkZlYo9baSGIuInA4HApWIIklkshMyOf6H94REYgI3MPMGkkskYSZNdwhIhARkK+zwRXDMGAuM/E7IgIXJHGPYRgwl5mQr1Hwycys4R3uXvDFzKx1XYe5zIS7F6xgZq3rOsxlJty94A9gZq3rOsxlJty9YGGDT+buBf+yrutAElc0dy94h5m1rutAEkvujv93Zta6rgNJXNHcvWBmg/8YM2v4JSLwERGBJTNr7l7wB4gIrLHBf1Bm4iMyE7/LzBre4e4F7zCzhne4e8ENmQkRERERERERERERERERERERERERERERkT+RmTW8wcwabjCzhjeYWcMNZtbwBjNruMHMGt5gZg03mFnDG8ysYWGDBTNrXdeBJOYiAofDoeAfUGttJDEXEchMuHvBDbXWRhJzEYHMxBq11kYScxGBzMQatdZGEnMRgczEGrXWRhJzEYHMxBq11kYScxGBzMTSBleQxBJJmFlz94Ibaq2NJOYiAofDoeAGM2sksUQSmYk1SGKJJDITa5DEEklkJtYgiSWSyEysQRJLJJGZWIMklkgiM7G0wTsiAhcksZaZNZJYIgkza+5esFJE4IIk1nL3AqDhCncvuMHdC4CGK9y94AZ3LwAarnD3ghvcvQBouMLdC25w9wKg4Qp3L1jY4IphGDCXmfgdEYELkrjHMAyYy0zcw90LPsDdCz7A3Qs+wN0LPsDdC1Yq+GRm1vAOdy8QEREREREREREREREREREREREREREREREREREREZH7FXwRM2s/fvzARUQgM+HuBXfq+77hl2EY4O4Fd+r7vuHFMAxw94I79H3f8GIYBrh7wR36vm94MQwD3L3gDn3fN7wYhgHuXnCHvu8bXgzDAHcvmNngCjNrXdeBJF4NwwB3L/gHmFnrug4k8arrOrg71qi1NpJ4FRHITLh7wQq11kYSryICmQl3L1ih1tpI4lVEIDPh7gUr1FobSbyKCGQm3L1ghVprI4lXEYHMhLsXLPyFBTNr+GWaJjw/P+Ph4QEX379/x8+fP3ePj4+7cRz3uGEcx/3T09P+6elp/+3bt527F6z0+Pi4m6YJz8/PeHh4wDAMmKYJ4zjuscLpdNpvt9vd8XjE+XzGNE24GMdxjxVOp9N+u93ujscjzuczpmnCxTiOe6xwOp322+12dzwecT6fMU0TLsZx3GOF0+m03263u+PxiPP5jGmacDGO4x4rnE6n/Xa73R2PR5zPZ0zThItxHPcQERER+eVvUfkZ+02DAzcAAAAASUVORK5CYII=", Jt = "data:image/png;base64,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", Yt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADxElEQVR4Ae3BO27kWAwF0PsatRMljLkNxVyOIi9H8dvGjZlwLRwP4AYEoeyS258ZN+45EBEREREREREREREREREREREREREREZGfbODE3XtZFpgZjjITVQWSA1/I3XtZFpgZjjITVQWSA/JpbrjDzHBmZqgqXBERbWY4ykzs+z5wgZnhzMxQVZDP9QufzN3bzHBmZnD3hvyv/MIFc07MOUFy4IuRHHNOyPe44YTkANA4ITnwTUgOAI0TkgMXuHsvy4KjqgLJgQvcvZdlwVFVgeTAD+DuvSwLjqoKJAdOBr6AuzfuIDnwDSKizQxHmYmqAsmBN7h7L8sCM8NRZmLf94H/OXfvZVlgZjjKTFQVSA4c3PAFSA78R9y98Swz8RGZiTN3b5IDP0Bm4oob/kJVhY+oKvwpd2+8geTAG9y98QaSAw9UFUREREREREREREREREREREREREREREREfiJ3b7zC3RsPuHvjFe7eeMDdG69w98YD7t54hbs3HnD3xivcvXFyw4m797IsMDMcZSb2fR/4BhHRZoajzERVgeTAAxHRZoajzERV4YqIaDPDUWaiqnBFRLSZ4SgzUVW4IiLazHCUmagqXBERbWY4ykxUFc5uuMPMcGZmcPcmOfBARLSZ4Sgzse/7wAPu3maGMzNDVeEKM8OZmaGqcIWZ4czMUFW4wsxwZmaoKlxhZjgzM1QVrjAznJkZqgpnN3wyd28zw5mZwd2b5MAXIjkANO4gOfAAyQGgcQfJgQdIDgCNO0gOPEByAGjcQXLgAZIDQOMOkgMnN/yFSA58AMmBDyA58AEkBz6A5MBFN5yQHAAad5Ac+GIkB4DGHSQH5FMNfAF3b9xBckBERERERERERERERERERERERERERERERERERERE/tjAF3H3XtcVv2Um9n0feKdt2xrP5pwgOfBO27Y1Xsw5QXLgHbZta7yYc4LkwDts29Z4MecEyYF32Lat8WLOCZID77BtW+PFnBMkBw5uuMPde1kWmBl+m3OC5MA3cPdelgVmht+WZQFJXBURbWY4WtcVJHFFRLSZ4WhdV5DEFRHRZoajdV1BEldERJsZjtZ1BUlcERFtZjha1xUkcfQLJ+7eeFZVyEz8tq4rtm1rd29c9PT0NPAsM7Hv+8A7PT09DTzLTPwrIhoX7fs+cDDnRGbiqn3fBw7mnMhMXLXv+8DBnBOZiav2fR84mHMiM3HVvu8DB3NOZCYui4iOiI6IxrOI6IhoXOTujWfbtnVENP5QRHRENORLDLzB3RsvSA6IiMhf5B93V+SYscU5VQAAAABJRU5ErkJggg==", Xt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAFBUlEQVR4Ae3BoW4cyRaA4b+yiRY1PDDIIFJL5qXzDv0ihsPMMmhYv0Aeo/DQo8K2VCBSg2jggQMM685IsWRZidOeu15ld8/3EUIIIYQQQgghhBBCCCGEEEIIIYQQQgghhBBCCCGEf6zEM6rap2mitcayLFxdXXE2jiOlFMws8YZUtU/TRGuNZVnIOePujONIKQUzS4S/zHt+QkQQEdwdEWEtVe3TNNFaY1kWcs64O+M4UkrBzBIriAiPRITwNt7zglor9/f3HI/HxCuJCCLCmYiwlpklM+NsGIZ+fX1NzpnwNt7xE+7O2fF4TFzoy5cv1Fq51PF4TJy4O+Ft/MEzh8Nhu9/vt3d3d9vD4bDllT5+/Pj506dPfPv2jQ8fPnD2559/IiJ8/fqVw+Gw5RUOh8P27u5uu9/vt4fDYcsKu92u7/f7LU/sdrv+8PDw+XA4bHmBqvabm5vP+/1+yxO73a7v9/stvzlV7Tc3N5/3+/2WJ3a7XX94ePh8OBy2PJH4l1HVPk0T7s6ZuyMiiAi3t7eJFXa7XXd33B0R4UxEKKVgZonf3G636+6Ou3MmIogIt7e3if+SYRj6MAydCw3D0Idh6FxoGIY+DEPnQsMw9GEYOhcahqEPw9D5r1HVrqqd71S1q2pnJVXtqtr5TlW7qnZWUtWuqp3vVLWramclVe2q2vlOVbuqdlZS1a6qne9UtatqJ4QQQgghhBBCCCGEEEIIIYQQQgghhBBCCCGEEEII/yqJZ1S1T9NEaw0R4czdGceRUgpmlnhDqtqnaaK1hohw5u6M40gpBTNLvEBV+zRNuDu1VnLOuDvjOFJKwcwSL1DVPk0TrTVEhForOWdEhFIKZpZ4gar2aZporSEinLk74zhSSsHMEi9Q1T5NE601RIQzd2ccR0opmFniBarap2mitYaIcObujONIKQUzSzzxnp8QEc5qrVxdXbGWqvZpmmitISKcuTvjOFJKwcwSK9VayTkjIqxlZgnonOScOVuWhWVZMLPEL5hZAjonIkLOmVorZ2aW+AUzS0DnREQ4W5aFZVkws8QvmFkCOiciwtmyLCzLgpklfsHMEtA5ERHOlmVhWRbMLPFM4hlV7dM04e7UWrm/v+d4PCZWUtU+TRPuzlMiQikFM0usNAxDv76+JueMiFBKwcwS4S/zjp9wd86Ox2PiQrVWaq1c6ng8Jk7cnfA23vOMmSUz4//l7jxyd0SES5hZMjNCCCGEEEIIIYQQQgghhBBCCCGEEEIIIYQQQgghhBBCCCGEEAIk3oiq9pwzZyJCKQUzS/zNNptN52Se58QFNptN52Se58QFNptN52Se58QFNptN52Se58QFNptN52Se58QPJH5AVXvOmUciQikFM0uspKo954yIUErBzBIrqWrPOfNIRCilYGaJFVS155x5JCK4O/M8J1ZQ1Z5z5pGI4O7M85xYQVV7zplHIoK7M89zYgVV7TlnHokI7s48z4kVVLXnnHkkIrg78zwnnnnHb0ZVO8+UUngNM0u1VkQEEaG1hrujqp0VzCzVWhERRITWGu6OqnZWMLNUa0VEEBFaa7g7qtpZwcxSrRURQURoreHuqGpnBTNLtVZEBBGhtYa7o6qdZ97zA2aWcs5dRDgrpfB3yjnzSEQws8QrmVkCOidmlnglM0tA58TMEq9kZgnonJhZ4pXMLAGdEzNLvJKZJaBzYmaJfyJV7YQQQngj/wMh94etB7u3rQAAAABJRU5ErkJggg==", Zt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADQUlEQVR4Ae3BwW0bSxAE0BpAkcytU6gUlMJk4vNmwhQmhUphbp1KfxGQgcWCIpf6smEJ9R7MzMzMzMzMzMzMzMzMzMzMzMzMzMzM7DtrOCBZvXdEBPbWWshMSGr4g0hW7x0Rgb21FjITkhrsy7zghojAUUQgM3HGGKMiAntrLVwul4YTIgJHEYHMhH2tF9ww58RnkayIwFFEgGRJanhgzgn7Oxq+GMnCHZIa7J/R8AORrN479jITkhpOIFm9d+xlJiQ1fAMkq/eOvcyEpIaDF/xAvXdEBG4oSQ13kKzeOyICR5LwryNZvXdEBG4oSQ07L/hhSBberLXwf6y1cESyJDV8A2stnPGCHygz8X9kJj6LZOEOSQ13kCzcIanhgcyEmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdl3RLLwAZKFB0gWPkCy8ADJwgdIFh4gWfgAycIDJAsfIFk4eMEByeq9IyKwt9bC5XJp+AvGGBUR2FtrITMhqeGBMUZFBPbWWshMnDHGqIjA3loLmYkzxhgVEdhbayEzccYYoyICe2stZCbOGGNURGBvrYXMxNELbogIHEUESJakhgfGGBUR2Ftr4XK5NDxAsiICRxGBzMQZEYGjiEBm4oyIwFFEIDNxRkTgKCKQmTgjInAUEchMnBEROIoIZCaOGg5IFu6Q1HAHyXp9fcUtc05IariDZOEOSQ0PkCzcIKnhBJKFGyQ1nECycIOkhhNIFm6Q1HACycINkhoOGr4YycIdkhrMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzsSQ1/CMl6fX3F1VoLmQlJDU/atq3wZs4JSQ1P2rat8G7OCUkNT9i2rfBuzglJDU/Ytq3wbs4JSQ1P2Lat8G7OCUkNT9i2rfBuzglJDTsvuIFk9d4REfhtzglJDX8Byeq9IyLwm6SGJ4wxKiJwtdZCZkJSw0ljjIoIXK21kJmQ1HDSGKMiAldrLWQmJDWcNMaoiMDVWguZCUkNJ40xKiJwtdZCZkJSw0HDAcnCu947IgJXv379anhDsiQ1/EEkC29674gIzDlxJanhk0iWpIZPIlmSGj6JZElq+CSSJanhk0iWpAYzMzOzN/8B7AuZPNz/K3wAAAAASUVORK5CYII=", Qt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADjklEQVR4Ae3BbY0rRxAF0FvRQ9AICkJpEDSGQWIE+2MQGEnJEBrB6EIoBKbQ2flhKbL2bUbebD5e7jkQEREREREREREREREREREREREREREREZH/LMOTiJjrumLfd7g7xhhwdyzLgswEScM3ioi5riv2fUdVofeOqsKyLMhMkDTIX+YHfsLd8XC73ex2u+GMiJjrumLfd7g7DlWFZVmQmSBp+ARJI4lDREy8c3fI9/gNP1FVGGOApOEF7o4Hd8crSNoYA1UF+R4/8ISkkcRXVRWqCgd3R2sNryBpJHG73SByyrZtE0+2bZsRMfEnImJu2zbxZNu2if+AiJjbtk082bZtRsTEE8MvJiLmuq7Y9x3ujjEG3B3LsuDt7c1wwrZtc993VBV676gqLMuCzARJw7/ctm1z33dUFQ7ujmVZ8Pb2ZhARERERERERERERERERERERERERERERERGRX4DhSUTMdV2x7zvcHWMMuDuWZUFmgqThG0XEXNcV+76jqtB7R1VhWRZkJkgaPhER091xcHccqgqHqgJJwyciYro7Du6OQ1XhUFUgafhEREx3x8HdcagqHKoKJA2fiIjp7ji4Ow5VhUNVgaThExEx3R0Hd8ehqnCoKpA0/IHhSUTMdV1xv99xGGOApOGkiJjrumLfd7g7DlWFZVmQmSBpOCkiZu8dh9YaMhMkDX8iIiY+QNJwQkRMfICk4YSImPgAScMJETHxAZKGEyJi4gMkDU9+4CeqClUFkoYXuDse3B2vIGkAprujtYazSBq+gKThC0gavoCk4QtIGk76gSckjSS+qqpQVTi4O1preAVJI4nb7QYRERERERERERERERERERERERERERERERERERERkf81wzeJiLmuKw73+x1jDJA0/M0ul8vEu+v1anjB5XKZeHe9Xg0vuFwuE++u16vhBZfLZeLd9Xo1vOByuUy8u16vhg8YPhARs/eOh9YaMhMkDSdFxFzXFff7HWMMkDScFBGz946H1hoyEyQNJ0TE7L3jobWGzARJwwkRMXvveGitITNB0nBCRMzeOx5aa8hMkDScEBGz946H1hoyEyQNJ0TE7L3jobWGzARJw5Pf8AGShn9IRMzeOx5aa8hMkDScRNLGGHjITJA0nETSxhh4yEyQNJxE0sYYeMhMkDScRNLGGHjITJA0nETSxhh4yEyQNHzA8Ilt2ybeZSZIGkRERORX8Tv8TdKBbTBeJAAAAABJRU5ErkJggg==", $t = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEVElEQVR4Ae3By3Hj2BIE0KwOuXBNyRUNuO7AgFrCAJrS22sAVmkKttzXgBFSPAaDIkh9eqb18hyYmZmZmZmZmZmZmZmZmZmZmZmZmZnZXy5wwzRNhRuWZYGkwDciWYfDAbccj8eAfakXXCFZ2LTW8GZdVzxjmqbCDcfjMfCg1houresKkiUpYF/mF3as64pnkCxsWmtoraG1htYazkgWHrSuK9Z1xWdM01TTNBU+aJqmmqap8JeapqmmaSrc8YIblmXBm8PhgH/T79+/Yd8nsINk4YKkwB0kC3dICtxBsnBBUuAJJOtwOOB4PAa+0DRNtSwLJAV+kMAPQ7IOhwNuOR6PgQdM01S4YVkWSAr8x03TVLjheDwGrvzCD9VaQ2sNrTW01nBGsrCDZGHTWkNrDa01tNbwtyBZ2LTW0FpDaw2tNZyRLFx5wQ+1ris+Y11X/M3WdcUjXvADLcuCM0lBsvCkZVnwRlKQLDyIZOGCpCBZeCUpcAfJwgVJQbLwSlJgx7IsMDMzMzMzMzMzMzMzMzMzMzMzMzMzM7P/C4ErJKv3jmtjDEgK/AEkq/eOa2MMSArYl3nBg3rv2JSkwI7MLNwwz3NgB8nqveOjSFbvHbfM8xx4QGYWbhhjQFJgR2YWbpjnOfCAzCzcMM9z4AGZWbhhnufAlV94wBgDYww8gmThHSQLDxhjYIyBr0aysINk4RNIFt5BsrCDZOEdJAs7SBbeQbJw5QU3jDFwSVLgD5EU+J/CkyQFgMKm946zMQbOJAV2SAoAhU3vHWdjDJxJCuyQFAAKm947zsYYOJMU2CEpABQ2vXecjTFwJimwQ1IAKGx67zgbY+BMUuBK4IuRLNwhKWBmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZm/x0ki2ThX0Ky8CozC08iWXiVmZWZhSeQLLzKzMKTSBZeZWbhSSQLrzKzcMcvfJPeO0gWycrMIln4wzKzsMnMwgdkZuEVycKTMrOwyczCB2RmYZOZhQ/IzMImMwvvCLyDZPXecWme58ADSFbvHZfGGJAUeADJ6r3j2hgDkgI7SFbvHZdOpxOWZYGkwA6S1XvHpdPphGVZICmwg2T13nHpdDphWRZICuwgWb13XDqdTliWBZICO0hW7x2XTqcTlmWBpMCFFzyBZEkK7JAUAAoXJAU+YYwB+3qBO0hW7x1v5nkOkiUp8I1IVu8db8YYOJMUeBDJwhVJkZk1xoCkwB0kC1ckRWbWGAOSAneQLFyRFJlZYwxICtxBsnBFUmRmjTEgKXAHycIVSZGZNcaApMDmBTvGGDiTFNj03rEpSYE7SJakwIZkSQo8gGRJCgCFC5ICT5AU+ARJgU+QFPgESYFPkBR4QOBBJKv3jrMxBiQF7iBZvXecjTEgKfAAktV7xzzPgS9GsrCRFPgAkoWNpMAHkCxsJAU+gGRhIynwASQLG0mBjyBZJAsPIlkkC08iWSQLZva9/gFe1DSr0h7nTAAAAABJRU5ErkJggg==", en = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABaElEQVR4Ae3BsW3CQBiG4Q/kGX43iOo8AdWZJWiQaBgAKS1T0CJlhSySo8oEl8pyc17iIhdIqRBgOxHS+zwCAAAAAAAAAAAAAAAAAAAAALyymTAqby7rhkv3PdMN3lzWDZfue6YRFcLoPr4+tVyYfmvaTrvVWvf4+PrUcmH6rWk77VZrja0QRrdcmOqy0tXhfNJ+u9G9lgtTXVa6OpxP2m83mkIhTCKkqCFCivoLhTCJuqx0OJ/0/nZUL6SoR9RlpcP5pPe3o3ohRU2hEEbXtJ1Ciurttxv1mrbTvZq2U0hRvf12o17TdppCIYxut1priN1qLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIzEm8sawJvLGmgu/AtvLocU9SxvLocUNdRc+HPeXA4pqi4rPcObyyFF1WUlvBhvLve8uawneHO5581l4TV5c1kDeHNZAAAAAAAAwCN+AEHbY5oeHrpFAAAAAElFTkSuQmCC", tn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAn0lEQVR4Ae3BQUoDURBAwdf3P3S7mMVHCCg4YhKrKgAAAAAAAAAA4I1M3G07pst2TE9k4i7bZTq2y3Rsl+mx7Zgu2zHxlrbaPttq+2yr7SYTd9uO6bId0xOZeDbbMV22YwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABewsRv2x6bnsDEX9hq+p7tsYmXtf3Mxr+2AQAAAAAAwFc+AFCrFv4g9+cUAAAAAElFTkSuQmCC", nn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAACa0lEQVR4Ae3BQU4kSBAEwUhp3uD/f59/IrcOdUCIBtSAZhaFWaqqqqqqqqqqqqqqqur3mrwCbC51cgCbS538IGBzqZMD2FzqpL7N5AI2hzq5gM2hTi5gc6iTNwCbS50cwOZSJ28ANoc6uYDNoU4uYHOok/qyP7nUATafoE5eATaHOrmAzaFOLmBzqJMX1AE2n6BO6lv8yQvqAJtLnRzA5lInb1AH2HyCOnmDOsDmUicHsLnUSX2byTcDNpc6OYDNpU7qnzH5ZYDNpU4OYHOpk3cAm0udHMDmUifvADaXOjmAzaVOfhCwudTJAWwudfLC5JcANoc6uYDNoU4uYHOokxeAzaFOLmBzqJML2Bzq5AVgc6iTC9gc6uQCNoc6eQOwudTJAWwudfIGYHOokwvYHOrkAjaHOjn+5JdQB9h8gjp5RR1g8wnq5BV1gM0nqJNXgM2hTi5gc6iTC9gc6uQFdYDNJ6iTa/LLAJtLnRzA5lIn7wA2lzo5gM2lTt4BbC51cgCbS508AKw6uYDNoU4uYNXJA8DmUicHsLnUyQuT+qcAm0udHMDmUidVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX1fzH5QcDmAXVSf93kHcDmAXXyJGBzqJN3AJsH1MkHgM0D6uQDwOYBdfIBYPOAOvlhwOYBdXJMngBsDnXyBGDVyZOAzaFOngBsDnXyBGBzqJMnAJtDnbwD2DygTp4EbA518gxg8xcBmy8ANl8AbL4A2HwBsMDmScCm/r+ATVVVVVVVVVVVVVVVVdVH/gMtbGwmt1Vo/gAAAABJRU5ErkJggg==", rn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADa0lEQVR4Ae3BMU7kWBQF0PvUGUhkvEVUyApYhPOJXfHkZcv55LUCL8Ab8ArI7MiBA0vAK0fYj2z0hy/9ACEK5Bla043uOSAiIiIiIiIiIiIiIqLvS5CoasAGZib4QqoasIGZCeg/E7yiqiHLK7RNjWieekRZXqFtakTz1MPMBG+oasAGZiZ4Q1VDlldomxrRPPWIsrxC29SI5qmHmQnoS/zAK+5e+rIWSMahE3cvfVkLJOPQCd7h7uXl5WWR5RXs4REXV9d4fjohyvIK9vCIi6trPD+dYGaCd7h76ctaIBmHTty99GUtkIxDJ6AvI/hiu5vbgKS/awUvdje3AUl/1wqI6Ncg+CZUNWADMxO8oqoBG5iZ4BVVDdjAzARfSFUDNjAzwQvBN6KqIcsrtE2NaJ56RFleoW1qRPPUw8wE71DVkOUV2qZGNE89oiyv0DY1onnqYWaCd6hqyPIKbVMjmqceUZZXaJsa0Tz1MDPBG6oasIGZCd5Q1ZDlFdqmRjRPPaIsr9A2NaJ56mFmguQHvhF3L31ZCyTj0Im7l76sBZJx6ARnuHvpy1ogGYdO3L30ZS2QjEMnOMPdS1/WAsk4dOLupS9rgWQcOsE73L28vLwssryCPTzi4uoaz08nRFlewR4ecXF1jeenE8xM8A53L31ZCyTj0Im7l76sBZJx6ASvCOiXsru5DUj6u1bwYndzG5D0d62AiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiH4Lgp9IVQPOMDMB/e8EH1DVgDPMTLDR/nAMbVMjmqceZib4gKoGnGFmgk+oasAZZib4hKoGnGFmgk+oasAZZib4yVQ14AwzE7wQbLA/HEPb1IjmqYeZCTbY3dwGJP1dK9hofziGtqkRzVMPMxNssD8cQ9vUiOaph5kJNtgfjqFtakTz1MPMBBvsD8fQNjWieephZoIPqGrAGWYm2Gh/OIa2qRHNUw8zkx/YwJe1QDIOnWCj0/1Ynu7H8nQ/lvgXfFkLJOPQCTbyZS2QjEMn2MiXtUAyDp1gI1/WAsk4dIJPuHvp7qW7l+5e/vHnX4U9POLi6hry93Ph7iU28GUtkIxDJ3ghoN/G7uY2IOnvWgERERERERERERERERHRR/4BMzLcgUImFCwAAAAASUVORK5CYII=", an = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADmUlEQVR4Ae3BsY0jWRIE0PiDQTiRUrpTUvnxpVbLAHqQflAqdyjRiVDyqoE7gCBmp0nesHG7F+/BzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM/p4GHrCua2cmqgqSBt6IZM85cblccD6fB+ytfuALJDszERH4LhGBzATJhr3VwB2SPefE5XLBvu+QNEg2DpIGvgHJxkHSINnLsiAzUVWQNGB/zE/8QkTglqSBB5HsOSculwv2fcenZVmQmagqSBr4gqSBG5mJiID9eT9wR9LYtg1VBUkDL4gIZCb+IzMREXiFpFFV2LYNkgb+CyQbXyDZ+Bsj2fgLJBt3Bt6AZOMgaeBAsnGQNPBmJPt0OuF6vaKq8GnOiYjAtm2QNPAbJPt0OuF6vaKq8GnOiYjAtm2QNPAbJPt0OuF6vaKq8GnOiYjAtm2QNPAbJPt0OuF6vaKq8GnOiYjAtm2QNPAbJPt0OuF6vaKq8GnOiYjAtm2QNPBPR7Jxh2TjQSQbd0g2HkSycYdk40EkG3dINh5EsnGHZMPMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMz+OQYesK5rZyaqCpIG3ohkzzlxuVxwPp8H7K1+4AskOzMREfguEYHMBMmGvdXAHZI958TlcsG+75A0SDYOkga+AcnGQdIg2cuyIDNRVZA0YH/MT/xCROCWpIEHkew5Jy6XC/Z9x6dlWZCZqCpIGviCpIEbmYmIgP15P3FH0ti2rXGQNPCCiMCtzERE4BWSRlU1DpIG7H8fySbZ+DeSTbJhZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZm/1dINsnGi0g2ycaLSDbJxotINsnGi0g2ycaLSDbJxo2BOyR7WRacz+eBOyQbB0kD32xd18YhM1FVkDTwhHVdG4fMRFVB0sAT1nVtHDITVQVJA09Y17VxyExUFSQNPGFd18YhM1FVkDTwhHVdG4fMRFVB0sDhB26Q7GVZkJkg2bixrmsvy4I5J0g2vkCy13Xtj4+PJtl4EMle17U/Pj4aN/Z9R2YiIvCKfd+RmYgIvGLfd2QmIgKv2PcdmYmIwCv2fUdmIiLwin3fkZmICNz6iTuZiYjAvX3fMedEROBRmYmIwLMyExEBki1p4CBpVFXjIGngSZJGVTUOkgaeJGlUVeMgaeBJkkZVNQ6SBp4kaVRV4yBp4EmSRlU1DpIG/grJJtn4BZJNsvEgkk2y8SSSTbJhZu/1L2Z5qKuWeZPqAAAAAElFTkSuQmCC", on = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAC0UlEQVR4Ae3BsW1eRxCF0buA4y+fAqeCl2+wbWyBm08D458AA4KgKfJZFC35niMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMz+w0N/QDQmamI0FpLVTX0hYCec+qco723qmrIfh2g9QxoPQANtH4RoIGWfbmhV4Cec+qco723qmroGwGdmYoIrbVUVUP20wy9AWg9VNXQJwE959Q5R3tvPclMRYTWWqqqoU8CWg9VNfQvAF1VQ+8AuqqGflNAV9XQG4CuqqEXhr4A0HqoqqEHoPVQVUNfDOg5p8452nvrSWYqIrTWUlUNvQPoOafOOdp760lmKiK01lJVDb0D6Dmnzjnae+tJZioitNZSVQ29A+g5p8452nvrSWYqIrTWUlUNvQPoOafOOdp760lmKiK01lJVDf3pgNYrQOuDgNYrQOuDgNYrQOuDgNYrQOuDgNYrQMvMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM/hBDPwB0ZioitNZSVQ19IaDnnDrnaO+tqhqy7wU00PpFgAZa9uWGXgF6zqlzjvbeqqqhbwR0ZioitNZSVQ3ZTzP0BqD1UFVDnwT0nFPnHO299SQzFRFaa6mqhj4JaD1U1ZD99wENtJ4BDbTMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzsfwVooHUT0EDrJqCB1k1AA62bgAZaNwENtO4CGmh9o+u6GmjddF1XA62brutqoHXTdV0NtG66rquB1k3XdTXQevaXXgC6qoYegK6qoReqauibAJ2ZigjdAXRmKiJ0B9CZqYjQHUBnpiJCdwCdmYoI3QF0Zioi9NLQC0BnpiJCay1V1dAzoDNTEaG1lqpq6B1AZ6YiQmstVdXQBwCdmYoIrbVUVUPPgNZDVQ3dALQeqmroBqD1UFVDNwCth6oaugFoPVTV0A1A66Gqhv4J0EDrDUADrQ8CGmh9EtBAy8y+1t9APmApI75gCwAAAABJRU5ErkJggg==", sn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAAwUlEQVR4nO3dwQkCMRAF0FHsLp3YhNiEJ3sQBQ9WsSUp3mVdCJpN5j3IKZAJyWc3t4kAAAAAAAAAAACSKPvj8z2y1s9g+8vFXWDyALB+ApCcACQ3dABq3yCl80fokv3v5ibvp8MmGmpdP4PZANRyges39C+A7wQgOQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYw+V667YH78j+1jfw/JiipdZNoEvv9WsXaH0AfKZzaHICwDI+4QAAABC9ewF9UjJvIICAyAAAAABJRU5ErkJggg==", cn = "data:image/png;base64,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", ln = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEjklEQVR4Ae3BsW1b2xIF0H34VIIA5Yom2oWciOVMKGe3CLVgwNGpQBXsaCLmBm4P82l8C7ggRJG8NPWe5FkLpZRSSimllFJKKaWUUkoppZRSSinliyOZOIJk4sZIJo4gmSh/1B3e4O4ZEVgyM4wxcArJlNTwBpIpqeEEd8+IwJKZYYyB8mfd4QgzwyFJDWdw94wILJkZxhg4RVLrvaeZodzeBmeapqnhAmYGM4OZwcxwiWmaGsqH2KD81TY4k7snPoi7J1YimTiCZOIEkokjSCZOIJk4gmTixkgmjiCZOHCHIyICS2YGkimp4YZIJvYiAktmhnO5e0YElswMYwycw90zIrBkZhhj4BRJDUdIavgA7p4RgSUzwxgDh+5wQFKThGtFBJbMDOeQ1CThWmaGQ5IaTpDUeu9pZviMJLXee5oZDklqONDwxZDM3jsOTdPUcAF3TxwYY0BSwyfg7omFaZoa3rBB+att8Jdw98SZ3D3xibl74oC7J97wD76Yh4eHp+/fv7f7+/uneZ4xzzPmecbz83PDmV5eXr7d398/zfOMeZ4xzzOen5/bw8PD08+fP7/hP+7l5eXb/f390zzPmOcZ8zzj+fm5oZRSSimllFJKKaWUUkoppZRSSimllFJKKV9WwwGS2XtHRGDJzDDGgKSGGyKZvXdEBJbMDGMMSGp4B8nsvSMisGRmGGNAUsM7SGbvHRGBJTPDGAOSGt5BMnvviAgsmRnGGJDU8A6S2XtHRGDJzDDGgKSGd5DM3jsiAktmhjEGJDUs3OEIM8MaJLP3jojAkplhjAFJDWcwM1zDzHBIUsOZzAyHJDWcycxwSFLDmcwMhyQ1nMnMcEhSw4ENbsTMYGYwM5gZ/gtIJq5AMnEFkokrkExcgWTiwAYXkNRwY5IayofZ4EzTNDV8kGmaGlaS1HAjkhq+mA2OiAhEBP4tEYGIQLmtDU6ICEQE3D1xgYhARGANd0/8FhGICFwqIvAqInCpiMCriMClIgKvIgKXigi8ighcKiLwKiJwTMMfRjJ774gILJkZxhiQ1FBKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKeWW3D3dPXElkonyeZFMXIFk4gIk093T3RN7JBMXIJnunu6e2COZuADJdPd093T3xIVIprunuyf2SCZWcPfECiTT3dPdE3skE2+4ww2QTEkNC4+Pj9hLSQ1n6L3jlbvnGAOX6L3jl2maGvYkNVyg945fpmlqWKH3jl+maWrYk9RwAZLZe8c0TQ0r9N7xyzRNDXuSGt6wwZkeHx9BMvEBSCb2IgJrkEzsRQTWIJnYiwisQTKxFxFYg2T23hERWINkYi8icMoGZ3D3xCfl7okruHu6e2Ild09cwd0TV3D3xDs2OMHdEytst9vEb9vtNs0M/4YxBtw9SSZWGGPgl+12m1hhjAF3T6w0xoC7J1YaY8Ddk2TiDXd4x3a7TfxmZtjtdjiHpCYJr378+NGwgpnhGrvdDpKaJKyx2+0gqUnCGrvdDpKaJKyx2+0gqUnCGrvdDpKaJJRSSimllFLK//0POCBX2rYlqxkAAAAASUVORK5CYII=", un = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADz0lEQVR4Ae3B0WljSRAF0FtGmfir4IbSoHQqhA6oQymor4ml9olF8BCWJVmr2bHnngMRERERERERERERERERERER+eFINq4g2Xgxko0rSDbkP3XAByKiqwp77o61Fm4h2Zlp+ADJzkzDDRHRVYU9d8daC/LfOuAKd8elzDTcISK6qrDn7lhr4ZbMtDFGuzvk9d5wpzmn4QHuDneHu8Pd8Yg5p0F+iwMuZKaNMbqq8H+qKuy5OzLTIH++iOjj8djH47GPx2Mfj8eOiMZvQLJxBcnGDSQbV5Bs3ECycQXJxouRbFxBsnHB8MOQ7DEGqgp77o61FjLT8AmSPcZAVWHP3bHWQmYa/mAke4yBqsKeu2Othcw07BzwQ7k7nuHu+M7cHfc44C8x5zTcITMtMxERjW8oMy0zERGNnTmn4QMH/DCZaWOMrio8o6qw5+7ITMM3UVUQERERERERERERERERERERERERERGRv4HhAskeY6CqsOfuWGshMw0vRLLHGKgq7Lk71lrITMMnSPYYA1WFPXfHWguZafgEyR5joKqw5+5YayEzDZ8g2WMMVBX23B1rLWSm4RMke4yBqsKeu2Othcw0fIJkjzFQVdhzd6y1kJmGnQOucHdcykzDDSR7jIGqwp67Y62FzDR8IjNtjNHujme4Oy5lpuFO7o5LmWm4k7vjUmYa7uTuuJSZhju5Oy5lpuHCG17E3eHucHe4O/4EJBtPINl4AsnGE0g2nkCyceEN8ld7wxVVhapCVaGqMOc0/CZzTqsqVBWqClWFe2WmYVNVOKsqnGSm4YbMNGyqCmdVhZPMNNyQmYZNVeGsqnCSmYYbMtOwqSqcVRVOMtNwQ2YaNlWFs6rCSWYaLhheICK6qrDn7phzGkRERERERERERERERERERERERERERERERERERETkdSKiI6LxJJIN+b5INp5AsvEAkh0RHRGNDcnGA0h2RHRENDYkGw8g2RHREdER0XgQyY6IjojGhmTjCyKi8QUkOyI6Ihobko0PvOEFSDYuvL+/g2TjTmMMnEVEZ6bhAWMMnEVEZ6bhAWMMnM05DQ8aY+AsIjozDQ8g2RHR2ERE40FjDJxFRGem4QNvuNP7+ztINn4Dko1NVeFkzml4AMnGpqpwMuc0PIBkY1NV+AqSjU1V4WTOaXgAyR5joKpwMuc0PIBkY1NVOJlzGq54wx0iovEkd8d3FRGNH+qAGyKisXF3/Pr1C/fITMOFOafhQe6OOafhi9wdc07DF7k75pyGL3J3zDkNX+TumHMavsjdMec0iIiIiIiIiPzrH+YT7Q3HbLKtAAAAAElFTkSuQmCC", dn = "data:image/png;base64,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", fn = "data:image/png;base64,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", pn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADGElEQVR4Ae3B0Y0jNxAE0GIIHQ2BioDpKIH5mKgYQQGMpkNoD/+EhaCV5Dvbe673YGZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmP1bDFySr946IwL3MxFoLkhp+I5LVe0dE4F5mYq0FSQ32yzQ8QLJwGWNgm3Nik9TwDZLVe0dE4F5mYq0FSQ3fIFm4jDGwzTmxSWqwX6rhCZKFi6SGN5AsXMYY2Oac2CQ1vIFk4SKpwX4ekkWyYP9ZDX+g8zwLl8zEFhHY5pyQ1PAEyRpjYMtMbBGB7TiOhv84kjXGwJaZ2CIC25wTkhruNPyhSNYYA9ucE5Ia3kCyxhjY5pyQ1PCDkKwxBrY5JyQ1/N+QLJKFD5EskoUfimSRLJiZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdmfp+ELktV7R0TgXmZirQVJDb8Ryeq9IyJwLzOx1oKkhidIVu8dEYF7mYm1FiQ1PEGyeu+ICNzLTKy1IKnhCZLVe0dE4F5mYq0FSQ1PkKzeOyIC9zITay1IaniCZPXeERG4l5lYa0FSw52GB0gWLmMMbHNObJIavkGyeu+ICNzLTKy1IKnhGyQLlzEGtjknNkkNLyBZeEBSwwtIFh6Q1PACkoUHJDW8gGThAUkNLyBZeEBSwxcNT5AsXCQ1vIFk4TLGwDbnxCap4Q0kCxdJDfbzkCySBTMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMz+/safhOS1XtHRCAzsdaCpIZ/2HmehctxHA0fOM+zcDmOo+ED53kWLsdxNHzgPM/C5TiOhg+c51m4HMfR8EDDAySr946IwJaZWGtBUsOLSNYYA9ucE5IaXkSyeu+ICGyZibUWJDW86Ha7VURgy0ystSCp4UW3260iAltmYq0FSQ0vut1uFRHYMhNrLUhqeNHtdquIwJaZWGtBUsOLbrdbRQS2zMRaC5Iavmh4gmSNMbDNOSGp4Q0kCxdJDW8iWWMMbHNOSGp4E8nCRVLDB0gWLpIaPkCycJHU8AGShYukhg+QLFwkNXyKZJEs/AtIFsmCmZmZ/Wp/AUwclJGfdrYCAAAAAElFTkSuQmCC", mn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAADGElEQVR4Ae3B0Y0jNxAE0GIIHQ2BioDpKIH5mKgYQQGMpkNoD/+EhaCV5Dvbe673YGZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmP1bDFySr946IwL3MxFoLkhp+I5LVe0dE4F5mYq0FSQ32yzQ8QLJwGWNgm3Nik9TwDZLVe0dE4F5mYq0FSQ3fIFm4jDGwzTmxSWqwX6rhCZKFi6SGN5AsXMYY2Oac2CQ1vIFk4SKpwX4ekkWyYP9ZDX+g8zwLl8zEFhHY5pyQ1PAEyRpjYMtMbBGB7TiOhv84kjXGwJaZ2CIC25wTkhruNPyhSNYYA9ucE5Ia3kCyxhjY5pyQ1PCDkKwxBrY5JyQ1/N+QLJKFD5EskoUfimSRLJiZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdmfp+ELktV7R0TgXmZirQVJDb8Ryeq9IyJwLzOx1oKkhidIVu8dEYF7mYm1FiQ1PEGyeu+ICNzLTKy1IKnhCZLVe0dE4F5mYq0FSQ1PkKzeOyIC9zITay1IaniCZPXeERG4l5lYa0FSw52GB0gWLmMMbHNObJIavkGyeu+ICNzLTKy1IKnhGyQLlzEGtjknNkkNLyBZeEBSwwtIFh6Q1PACkoUHJDW8gGThAUkNLyBZeEBSwxcNT5AsXCQ1vIFk4TLGwDbnxCap4Q0kCxdJDfbzkCySBTMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMz+/safhOS1XtHRCAzsdaCpIZ/2HmehctxHA0fOM+zcDmOo+ED53kWLsdxNHzgPM/C5TiOhg+c51m4HMfR8EDDAySr946IwJaZWGtBUsOLSNYYA9ucE5IaXkSyeu+ICGyZibUWJDW86Ha7VURgy0ystSCp4UW3260iAltmYq0FSQ0vut1uFRHYMhNrLUhqeNHtdquIwJaZWGtBUsOLbrdbRQS2zMRaC5Iavmh4gmSNMbDNOSGp4Q0kCxdJDW8iWWMMbHNOSGp4E8nCRVLDB0gWLpIaPkCycJHU8AGShYukhg+QLFwkNXyKZJEs/AtIFsmCmZmZ/Wp/AUwclJGfdrYCAAAAAElFTkSuQmCC", hn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEkElEQVR4Ae3BoXJbyRYF0N0ekwtbNDBARLR/YX+RWBMLiPUXHRp46JABl4Y2bXZGevarcqmk6EpKMmPPXgsiIiIiIiIiIiIiIiIiIiIi8smRDFxAMvCLkQxcQDIgP9UTzmitRWst8Ka1Fq21wAIkAxeQDCzQWovWWuBNay1aawH56Z5xRu8dOWe01gJveu8ws4QFWmuBg+12m3DQWgscmBmuMbNUSomcM1prgTe9d8jP94wLeu9wdxyVUrDf7xMW6r0j54zWWuBN7x1L7ff7VGsNd8dRKQXyazzjhJklAIEDM0t4FbhR7x3ujqNSCm7l7jCzhFeBAzNLkH8/kkEy8IZkkAz8BiQDF5AMXEEycAHJwBUkAxeQDPxiJAMXkAycSPhkSAZJHG2324SD1lrgwMxgZgk/QDJI4mi73SYctNYCB2YGM0v4FyMZJHG03W4TDlprgQMzg5klvPOMT6j3jqPWWuCg945b9N5x1FoLHPTe8ZH03nHUWgsc9N5xScInQzJKKThydxyVUrDf7xNuUGsNd8dRKQVH7g4zS/gAaq3h7jgqpWC/3yec8YxPxswSgMCBmSW8CtzI3WFmCa8CB2aW8EG4O8ws4VVA5D+BZEBERERERERERERERERERERERERE/qds1oETZbMO/CZlsw6cKJt1YKGyWQdOlM06sFDZrAMnymYdWKhs1oETZbMO/CZlsw6cKJt1YAmSgQtIBhYom3XgRNmsAwuQDFxAMnAFycAFJANXkAxcQDJwBcnABSQDV5AMXEAycAXJwAUkAyeesBDJMLOEK0iG//lXwgn/869EMnCFmSWcQTIgP90zzqi1Bs4wM9yLZGChWmvgDHfHErXWwBnujiVqrYEz3B1L1FoDZ7g7lqi1Bs5wdyxRaw2c4e449YwLcs54r/eOpWqtgTPcHUvlnPFe7x23yDnjvd47bpFzxnu9d9wi54z3eu+4Rc4Z7/XecYucM97rveOcP3BinufdNE0vq9UKYwyMMTDGgLtjnucdrvj69evLly9fkHPGNE2YpgnTNGGMge/fv2Oe5x2u+Pbt266U8jLGwBgDYwzs9/s0z/MOV8zzvJum6WW1WmGMgTEGxhhwd5hZwhXzPO+maXpZrVYYY2CMgTEG3B1mlnDFPM+7aZpeVqsVxhgYY2CMAXeHmSVcMc/zbpqml9VqhTEGxhgYY8DdYWYJV8zzvJum6WW1WmGMgTEGxhhwd5hZwomEX4BklFLw3n6/TxARERERERERERERERERERERERERERERERGRD4pkQD4ukoF/EMnAA0gGHkAy8ACSgX8QyYB8XCQDIv8JJINk4E4ko7UWuBPJaK0F7kQyWmuBB7TWAnciGa21wA884QYkA3eqtQbJwA1KKSil4BFmhkeYGf6PZOBGZoZ7kQwzwyPMDD/yhIVqrYEHuDtuUWuNnDNyzniEmSU8wMwS3phZwo3MLOEBZpbwhmTgRmaW8ANPWIBkuDseYWbJzBIWcneYGcwMRyQDDyAZuBPJwAHJwJ1IBh5kZgl3IhmQj4lk4IBkQEREREREROR+fwPPelw3xiArfgAAAABJRU5ErkJggg==", gn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAAEkElEQVR4Ae3BoXJbyRYF0N0ekwtbNDBARLR/YX+RWBMLiPUXHRp46JABl4Y2bXZGevarcqmk6EpKMmPPXgsiIiIiIiIiIiIiIiIiIiIi8smRDFxAMvCLkQxcQDIgP9UTzmitRWst8Ka1Fq21wAIkAxeQDCzQWovWWuBNay1aawH56Z5xRu8dOWe01gJveu8ws4QFWmuBg+12m3DQWgscmBmuMbNUSomcM1prgTe9d8jP94wLeu9wdxyVUrDf7xMW6r0j54zWWuBN7x1L7ff7VGsNd8dRKQXyazzjhJklAIEDM0t4FbhR7x3ujqNSCm7l7jCzhFeBAzNLkH8/kkEy8IZkkAz8BiQDF5AMXEEycAHJwBUkAxeQDPxiJAMXkAycSPhkSAZJHG2324SD1lrgwMxgZgk/QDJI4mi73SYctNYCB2YGM0v4FyMZJHG03W4TDlprgQMzg5klvPOMT6j3jqPWWuCg945b9N5x1FoLHPTe8ZH03nHUWgsc9N5xScInQzJKKThydxyVUrDf7xNuUGsNd8dRKQVH7g4zS/gAaq3h7jgqpWC/3yec8YxPxswSgMCBmSW8CtzI3WFmCa8CB2aW8EG4O8ws4VVA5D+BZEBERERERERERERERERERERERERE/qds1oETZbMO/CZlsw6cKJt1YKGyWQdOlM06sFDZrAMnymYdWKhs1oETZbMO/CZlsw6cKJt1YAmSgQtIBhYom3XgRNmsAwuQDFxAMnAFycAFJANXkAxcQDJwBcnABSQDV5AMXEAycAXJwAUkAyeesBDJMLOEK0iG//lXwgn/869EMnCFmSWcQTIgP90zzqi1Bs4wM9yLZGChWmvgDHfHErXWwBnujiVqrYEz3B1L1FoDZ7g7lqi1Bs5wdyxRaw2c4e449YwLcs54r/eOpWqtgTPcHUvlnPFe7x23yDnjvd47bpFzxnu9d9wi54z3eu+4Rc4Z7/XecYucM97rveOcP3BinufdNE0vq9UKYwyMMTDGgLtjnucdrvj69evLly9fkHPGNE2YpgnTNGGMge/fv2Oe5x2u+Pbt266U8jLGwBgDYwzs9/s0z/MOV8zzvJum6WW1WmGMgTEGxhhwd5hZwhXzPO+maXpZrVYYY2CMgTEG3B1mlnDFPM+7aZpeVqsVxhgYY2CMAXeHmSVcMc/zbpqml9VqhTEGxhgYY8DdYWYJV8zzvJum6WW1WmGMgTEGxhhwd5hZwomEX4BklFLw3n6/TxARERERERERERERERERERERERERERERERGRD4pkQD4ukoF/EMnAA0gGHkAy8ACSgX8QyYB8XCQDIv8JJINk4E4ko7UWuBPJaK0F7kQyWmuBB7TWAnciGa21wA884QYkA3eqtQbJwA1KKSil4BFmhkeYGf6PZOBGZoZ7kQwzwyPMDD/yhIVqrYEHuDtuUWuNnDNyzniEmSU8wMwS3phZwo3MLOEBZpbwhmTgRmaW8ANPWIBkuDseYWbJzBIWcneYGcwMRyQDDyAZuBPJwAHJwJ1IBh5kZgl3IhmQj4lk4IBkQEREREREROR+fwPPelw3xiArfgAAAABJRU5ErkJggg==", _n = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABGklEQVR4Ae3BsW0bQRAAwJVYCAMF7uEgluDcgAO6CwIX/ffAIi74IpzIuaPDx3QDCi4k1g0IsETBJijPTAAAAAAAAAAAAAAfwibeYPSa+915Oi6nOa5kbSUfH+6n5el5DuB9NvGPjV5zvztPx+U0BwBXtIn/yOg197vzdFxOc1xobSUfH+6n5el5jhszes397jwdl9McAAAAAAAAAAAAAAAAwEfQDttcW8m4orWVHL1mADemHba5tpIBAAAAAAAAAAAAAAAAAADAX7AJ/mj0mvvdeToupzl4vdFrrq1kvNPoNddWMi40es21lYwrGb3m2krGhUavubaScaHRa66tZLzgLl7QDtv8/O1r/Pr5PT59+XEXAAAAANy839Whb/ua8OkhAAAAAElFTkSuQmCC", vn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABZ0lEQVR4Ae3BMWobURSG0WtrIVO4yB4u1hLSB4JQdjHwqhkEAvXSHm4xiwgIp3f1uLWyARevFH82IKNYSZBif+cYAAAAAAAAAAAAAAAAAAB4F2b2Bq0WLefHYTsdRvsHMlyb1WJY7/ajvSLD9fhwP0xPL6Ph74m+U4bLgEtE3ynDZWe0WpThMgDAlc3sA2m1aDk/DtvpMNoJGa7NajGsd/vRXpHheny4H6anl9FuTIZrs1oM691+tBNaLVrOj8N2Ooz23kTfKcNlAAAAAAAAAAAAAAAAAAAAAAAAwIcSfacMl11RhqvVIsNtarUow2VXlOGKvpPhtkTfKcNlZ7RalOEyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAbzAxntVq0nB+H7XQYDb+v1aIMl/2hVosyXHahVosyXHYlrRZluOxCrRZluOxCrRZluOyEOzsh+k6fv321n8/f7dOXH3cGAAAAAACA/94vO0+i1X/V5EUAAAAASUVORK5CYII=", yn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABgCAYAAADVenpJAAABAUlEQVR4Ae3BsU0bQBQA0A8M4iIFO5xghPSRUpAtLF1l78AQv/AQNEmf6nQ1WSDFleizABJgUJDDey8AAAAAAAAAAAAA3tvMVmv0Cv693G5qZquAY+R2UzNbBQCcnpmt1ugVJ2pmqzV6xWeU203NbBUAAAAAAAAAAAAAAAAA/72LeIU1et1cP+xuD/f7+CAzW119Od8dfv7dB6dnjV4zWwUAAAAAAAAAAAAAAAAAAACvcBE8a41eN9cPu9vD/T54uTV6zWwVb7RGr5mt4khr9JrZKj7IGr1mtoojrdFrZqs40hq9ZraKJ5zFE3K7qa8/vsef33dx+e3XWQAAAABw8h4BAptoZcOMvbkAAAAASUVORK5CYII=", bn = {
	parts: /* @__PURE__ */ JSON.parse("{\"body\":[{\"id\":\"flat\",\"label\":\"Flat\",\"swaps\":{\"Pale\":{\"#493e38\":\"#705e56\",\"#e9a384\":\"#fcd6c4\",\"#fbbf97\":\"#ffede5\",\"#e29878\":\"#cf9d86\",\"#c5896e\":\"#e1aa91\",\"#ffd8b2\":\"#fff6f2\",\"#84523a\":\"#ba917e\",\"#ffa172\":\"#fff7f4\",\"#403632\":\"#403632\",\"#ffc694\":\"#fff7f4\"},\"Tan\":{\"#493e38\":\"#423732\",\"#e9a384\":\"#b67352\",\"#fbbf97\":\"#e08d64\",\"#e29878\":\"#ac6847\",\"#c5896e\":\"#8c583f\",\"#ffd8b2\":\"#ffa77c\",\"#84523a\":\"#84523a\",\"#ffa172\":\"#ffa172\",\"#403632\":\"#403632\",\"#ffc694\":\"#ffa172\"},\"Dark\":{\"#493e38\":\"#231e1d\",\"#e9a384\":\"#5f4132\",\"#fbbf97\":\"#75503d\",\"#e29878\":\"#593b2c\",\"#c5896e\":\"#493227\",\"#ffd8b2\":\"#865e4c\",\"#84523a\":\"#452e24\",\"#ffa172\":\"#855b46\",\"#403632\":\"#221e1c\",\"#ffc694\":\"#855b46\"}}},{\"id\":\"bust\",\"label\":\"Bust\",\"swaps\":{\"Pale\":{\"#493e38\":\"#705e56\",\"#e9a384\":\"#fcd6c4\",\"#fbbf97\":\"#ffede5\",\"#e29878\":\"#cf9d86\",\"#c5896e\":\"#e1aa91\",\"#ffd8b2\":\"#fff6f2\",\"#bd8068\":\"#ba917e\",\"#ffc694\":\"#fff7f4\",\"#5e514c\":\"#403632\"},\"Tan\":{\"#493e38\":\"#423732\",\"#e9a384\":\"#b67352\",\"#fbbf97\":\"#e08d64\",\"#e29878\":\"#ac6847\",\"#c5896e\":\"#8c583f\",\"#ffd8b2\":\"#ffa77c\",\"#bd8068\":\"#84523a\",\"#ffc694\":\"#ffa172\",\"#5e514c\":\"#403632\"},\"Dark\":{\"#493e38\":\"#231e1d\",\"#e9a384\":\"#5f4132\",\"#fbbf97\":\"#75503d\",\"#e29878\":\"#593b2c\",\"#c5896e\":\"#493227\",\"#ffd8b2\":\"#865e4c\",\"#bd8068\":\"#452e24\",\"#ffc694\":\"#855b46\",\"#5e514c\":\"#221e1c\"}}}],\"pants\":[{\"id\":\"low_cut_jeans\",\"label\":\"Low-cut Jeans\",\"neutral\":true,\"swaps\":{\"Original\":{\"#0d0d0d\":\"#120308\",\"#3a3a3a\":\"#0f2e65\",\"#5d5d5d\":\"#1965a5\",\"#727272\":\"#247cc6\",\"#878787\":\"#2d95ec\"},\"Navy\":{\"#3a3a3a\":\"#111528\",\"#878787\":\"#343d5a\",\"#5d5d5d\":\"#23294d\",\"#727272\":\"#49557e\",\"#0d0d0d\":\"#120308\"}}},{\"id\":\"jeans\",\"label\":\"Jeans\",\"neutral\":true,\"swaps\":{\"Original\":{\"#0c0c0c\":\"#120308\",\"#3a3a3a\":\"#0f2e65\",\"#5d5d5d\":\"#1965a5\",\"#727272\":\"#247cc6\",\"#888888\":\"#2d95ec\"},\"Navy\":{\"#3a3a3a\":\"#111528\",\"#888888\":\"#343d5a\",\"#5d5d5d\":\"#23294d\",\"#727272\":\"#49557e\",\"#0c0c0c\":\"#120308\"}}},{\"id\":\"shorts\",\"label\":\"Shorts\",\"neutral\":true,\"swaps\":{\"Original\":{\"#303030\":\"#3c314f\",\"#505050\":\"#796064\",\"#707070\":\"#ac9082\",\"#828282\":\"#d2b48e\"},\"Dark\":{\"#303030\":\"#0f0c13\",\"#828282\":\"#332c23\",\"#505050\":\"#1d1718\",\"#707070\":\"#2a2320\"}}},{\"id\":\"fitted_shorts\",\"label\":\"Loose shorts\",\"neutral\":true,\"swaps\":{\"Red\":{\"#393939\":\"#550d0f\",\"#5c5c5c\":\"#881519\",\"#848484\":\"#c02126\"},\"Black\":{\"#393939\":\"#101010\",\"#5c5c5c\":\"#1a1a1a\",\"#848484\":\"#252525\"},\"White\":{\"#393939\":\"#6a6d74\",\"#5c5c5c\":\"#d6d6d6\",\"#848484\":\"#e9e9e9\"}}},{\"id\":\"short_skirt\",\"label\":\"Short Skirt\",\"neutral\":true,\"swaps\":{\"Red\":{\"#3a3a3a\":\"#550d0f\",\"#5c5c5c\":\"#881519\",\"#858585\":\"#c02126\"},\"Black\":{\"#3a3a3a\":\"#101010\",\"#5c5c5c\":\"#1a1a1a\",\"#858585\":\"#252525\"},\"White\":{\"#3a3a3a\":\"#6a6d74\",\"#5c5c5c\":\"#d6d6d6\",\"#858585\":\"#e9e9e9\"}}},{\"id\":\"skirt\",\"label\":\"Skirt\",\"neutral\":true,\"swaps\":{\"Original\":{\"#353535\":\"#040404\",\"#707070\":\"#202020\",\"#7c7c7c\":\"#242726\",\"#858585\":\"#2b2b2a\"}}},{\"id\":\"long_skirt\",\"label\":\"Long Skirt\",\"neutral\":true,\"swaps\":{\"Red\":{\"#323232\":\"#550d0f\",\"#555555\":\"#881519\",\"#7d7d7d\":\"#c02126\"},\"Black\":{\"#323232\":\"#101010\",\"#555555\":\"#1a1a1a\",\"#7d7d7d\":\"#252525\"},\"White\":{\"#323232\":\"#6a6d74\",\"#555555\":\"#d6d6d6\",\"#7d7d7d\":\"#e9e9e9\"}}}],\"top\":[{\"id\":\"long_sleeved_shirt\",\"label\":\"Long-sleeved shirt\",\"neutral\":true,\"swaps\":{\"Original\":{\"#121212\":\"#120308\",\"#353535\":\"#640026\",\"#636363\":\"#9f3f31\",\"#6d6d6d\":\"#b24737\",\"#8d8d8d\":\"#e16451\"},\"White\":{\"#353535\":\"#4c4c4c\",\"#8d8d8d\":\"#eeeeee\",\"#6d6d6d\":\"#d4d4d4\",\"#636363\":\"#bdbdbd\",\"#121212\":\"#120308\"}}},{\"id\":\"tshirt\",\"label\":\"T-Shirt\",\"neutral\":true,\"swaps\":{\"Original\":{\"#121212\":\"#120308\",\"#343434\":\"#640026\",\"#636363\":\"#9f3f31\",\"#6e6e6e\":\"#b24737\",\"#8e8e8e\":\"#e16451\"},\"White\":{\"#343434\":\"#4c4c4c\",\"#8e8e8e\":\"#eeeeee\",\"#6e6e6e\":\"#d4d4d4\",\"#636363\":\"#bdbdbd\",\"#121212\":\"#120308\"}}},{\"id\":\"tank_top\",\"label\":\"Tank top\",\"neutral\":true,\"swaps\":{\"Red\":{\"#2c2c2c\":\"#550d0f\",\"#4f4f4f\":\"#881519\",\"#787878\":\"#c02126\"},\"Black\":{\"#2c2c2c\":\"#101010\",\"#4f4f4f\":\"#1a1a1a\",\"#787878\":\"#252525\"},\"White\":{\"#2c2c2c\":\"#6a6d74\",\"#4f4f4f\":\"#d6d6d6\",\"#787878\":\"#e9e9e9\"}}},{\"id\":\"tank_long\",\"label\":\"Long tank top\",\"neutral\":true,\"swaps\":{\"Red\":{\"#2e2e2e\":\"#550d0f\",\"#505050\":\"#881519\",\"#787878\":\"#c02126\"},\"Black\":{\"#2e2e2e\":\"#101010\",\"#505050\":\"#1a1a1a\",\"#787878\":\"#252525\"},\"White\":{\"#2e2e2e\":\"#6a6d74\",\"#505050\":\"#d6d6d6\",\"#787878\":\"#e9e9e9\"}}},{\"id\":\"turtleneck\",\"label\":\"Turtleneck\",\"neutral\":true,\"swaps\":{\"Original\":{\"#353535\":\"#040404\",\"#616161\":\"#21402b\",\"#7d7d7d\":\"#366040\"}}}],\"jacket\":[{\"id\":\"open_shirt\",\"label\":\"Open shirt\",\"neutral\":true,\"swaps\":{\"Original\":{\"#424242\":\"#813302\",\"#676767\":\"#c37300\",\"#7a7a7a\":\"#e58700\",\"#919191\":\"#ff9c0d\"}}},{\"id\":\"vest\",\"label\":\"Vest\",\"neutral\":true,\"swaps\":{\"Original\":{\"#151515\":\"#592700\",\"#6c6c6c\":\"#e1721d\",\"#6e6e6e\":\"#e87218\",\"#707070\":\"#e8741b\",\"#797979\":\"#f67d20\",\"#878787\":\"#ff8b31\"}}},{\"id\":\"blazer\",\"label\":\"Blazer\",\"neutral\":true,\"swaps\":{\"Original\":{\"#464646\":\"#071c2e\",\"#737373\":\"#0f406a\",\"#7e7e7e\":\"#114978\",\"#9f9f9f\":\"#1164a9\"}}},{\"id\":\"long_coat\",\"label\":\"Long coat\",\"neutral\":true,\"swaps\":{\"Original\":{\"#4b4b4b\":\"#071c2e\",\"#797979\":\"#0f406a\",\"#838383\":\"#114978\",\"#a5a5a5\":\"#1164a9\"}}},{\"id\":\"bomber\",\"label\":\"Bomber jacket\",\"neutral\":true,\"swaps\":{\"Original\":{\"#252525\":\"#120308\",\"#464646\":\"#640026\",\"#747474\":\"#9f3f31\",\"#7e7e7e\":\"#b24737\",\"#9d9d9d\":\"#e16451\"}}}],\"shoes\":[{\"id\":\"sneakers\",\"label\":\"Shoes\",\"neutral\":true,\"swaps\":{\"Original\":{\"#0e0e0e\":\"#120308\",\"#525252\":\"#812238\",\"#737373\":\"#b45131\",\"#8c8c8c\":\"#da633d\"},\"White\":{\"#0e0e0e\":\"#120308\",\"#525252\":\"#595959\",\"#737373\":\"#d0d0d0\",\"#8c8c8c\":\"#fff2ec\"},\"Black\":{\"#0e0e0e\":\"#000000\",\"#525252\":\"#1a1a1a\",\"#737373\":\"#353535\",\"#8c8c8c\":\"#595959\"}}},{\"id\":\"boots\",\"label\":\"Boots\",\"neutral\":true,\"swaps\":{\"Original\":{\"#060606\":\"#120308\",\"#505050\":\"#812238\",\"#717171\":\"#b45131\",\"#8c8c8c\":\"#da633d\"},\"White\":{\"#060606\":\"#120308\",\"#505050\":\"#595959\",\"#717171\":\"#d0d0d0\",\"#8c8c8c\":\"#fff2ec\"},\"Black\":{\"#060606\":\"#000000\",\"#505050\":\"#1a1a1a\",\"#717171\":\"#353535\",\"#8c8c8c\":\"#595959\"}}}],\"full\":[{\"id\":\"business_suit\",\"label\":\"Business suit\"},{\"id\":\"suit_and_tie\",\"label\":\"Suit and tie\"},{\"id\":\"dress\",\"label\":\"Dress\",\"neutral\":true,\"swaps\":{\"Red\":{\"#2f2f2f\":\"#550d0f\",\"#4b4b4b\":\"#881519\",\"#6c6c6c\":\"#c02126\",\"#7d7d7d\":\"#e12329\"},\"Black\":{\"#2f2f2f\":\"#101010\",\"#4b4b4b\":\"#1a1a1a\",\"#6c6c6c\":\"#252525\",\"#7d7d7d\":\"#2b2b2b\"},\"White\":{\"#2f2f2f\":\"#6a6d74\",\"#4b4b4b\":\"#d6d6d6\",\"#6c6c6c\":\"#e9e9e9\",\"#7d7d7d\":\"#fbfbfb\"}}},{\"id\":\"fitted_dress\",\"label\":\"Fitted dress\",\"neutral\":true,\"swaps\":{\"Red\":{\"#333333\":\"#550d0f\",\"#515151\":\"#881519\",\"#747474\":\"#c02126\",\"#878787\":\"#e12329\"},\"Black\":{\"#333333\":\"#101010\",\"#515151\":\"#1a1a1a\",\"#747474\":\"#252525\",\"#878787\":\"#2b2b2b\"},\"White\":{\"#333333\":\"#6a6d74\",\"#515151\":\"#d6d6d6\",\"#747474\":\"#e9e9e9\",\"#878787\":\"#fbfbfb\"}}}],\"hair\":[{\"id\":\"spiky\",\"label\":\"Spiky\",\"neutral\":true,\"swaps\":{\"Original\":{\"#434343\":\"#2f160f\",\"#666666\":\"#432415\",\"#686868\":\"#442414\",\"#6b6b6b\":\"#421b19\",\"#848484\":\"#57351a\",\"#9f9f9f\":\"#69451b\"}}},{\"id\":\"parted\",\"label\":\"Parted\",\"neutral\":true,\"swaps\":{\"White\":{\"#444444\":\"#b0a6a3\",\"#727272\":\"#daccc9\",\"#8b8b8b\":\"#f0e1de\",\"#9e9e9e\":\"#fff1ef\",\"#7f7f7f\":\"#e9d7d4\",\"#565656\":\"#bfb6b3\"},\"Black\":{\"#444444\":\"#181616\",\"#727272\":\"#221e1e\",\"#8b8b8b\":\"#282423\",\"#9e9e9e\":\"#2b2827\",\"#7f7f7f\":\"#252120\",\"#565656\":\"#1b1a19\"}}},{\"id\":\"long_waves\",\"label\":\"Long waves\",\"neutral\":true,\"swaps\":{\"Original\":{\"#484848\":\"#891a21\",\"#494949\":\"#8c1a22\",\"#595959\":\"#b12c23\",\"#686868\":\"#d63429\",\"#808080\":\"#f8774d\",\"#969696\":\"#ff9b80\",\"#9e9e9e\":\"#ffc199\"}}},{\"id\":\"short\",\"label\":\"Short\",\"neutral\":true,\"swaps\":{\"Original\":{\"#3d3d3d\":\"#441319\",\"#404040\":\"#451b1d\",\"#616161\":\"#9e510d\",\"#646464\":\"#9f5413\",\"#7b7b7b\":\"#cc741d\",\"#959595\":\"#fba327\"}}},{\"id\":\"mop\",\"label\":\"Mop\",\"neutral\":true,\"swaps\":{\"Original\":{\"#3d3d3d\":\"#32191d\",\"#414141\":\"#341f20\",\"#626262\":\"#6d4726\",\"#646464\":\"#6f4a2a\",\"#7d7d7d\":\"#8f6439\",\"#979797\":\"#b18649\"}}},{\"id\":\"bob\",\"label\":\"Bob\",\"neutral\":true,\"swaps\":{\"Original\":{\"#3d3d3d\":\"#441319\",\"#494949\":\"#591a22\",\"#616161\":\"#9e510d\",\"#6f6f6f\":\"#bd600f\",\"#7b7b7b\":\"#cc741d\",\"#888888\":\"#e8941e\",\"#949494\":\"#fba327\",\"#9a9a9a\":\"#fbf236\"},\"Black\":{\"#3d3d3d\":\"#0e0e0e\",\"#616161\":\"#202020\",\"#949494\":\"#414141\",\"#494949\":\"#131313\",\"#7b7b7b\":\"#303030\",\"#888888\":\"#373737\",\"#6f6f6f\":\"#282828\",\"#9a9a9a\":\"#454545\"}}},{\"id\":\"long\",\"label\":\"Long\",\"neutral\":true,\"swaps\":{\"Original\":{\"#4e4e4e\":\"#7e4b29\",\"#747474\":\"#be7743\",\"#8e8e8e\":\"#e39f5a\",\"#a6a6a6\":\"#f1c084\"}}},{\"id\":\"bowl_cut\",\"label\":\"Bowl cut\",\"neutral\":true,\"swaps\":{\"Original\":{\"#393939\":\"#000000\",\"#5a5a5a\":\"#242424\",\"#858585\":\"#464646\"}}},{\"id\":\"long_bangs\",\"label\":\"Long with bangs\",\"neutral\":true},{\"id\":\"high_ponytail\",\"label\":\"High ponytail\",\"neutral\":true},{\"id\":\"low_ponytail\",\"label\":\"Low ponytail\",\"neutral\":true},{\"id\":\"slicked_back\",\"label\":\"Slicked back\",\"neutral\":true},{\"id\":\"side_swept\",\"label\":\"Side-swept\",\"neutral\":true,\"swaps\":{\"Original\":{\"#454545\":\"#040404\",\"#646464\":\"#342218\",\"#929292\":\"#7c5a37\"}}},{\"id\":\"shoulder_length\",\"label\":\"Shoulder-length\",\"neutral\":true,\"swaps\":{\"Original\":{\"#313131\":\"#040404\",\"#505050\":\"#4b1512\",\"#6c6c6c\":\"#882c1f\",\"#7d7d7d\":\"#b04e26\",\"#919191\":\"#cf6f3e\"}}}],\"hat\":[{\"id\":\"badge_cap\",\"label\":\"Badge cap\",\"neutral\":true,\"swaps\":{\"Original\":{\"#2c2c2c\":\"#111528\",\"#4d4d4d\":\"#23294d\",\"#5e5e5e\":\"#343d5a\",\"#7f7f7f\":\"#49557e\",\"#c9c9c9\":\"#fac14d\",\"#ebebeb\":\"#ffd683\"}}},{\"id\":\"flap_cap\",\"label\":\"Flap cap\",\"neutral\":true,\"swaps\":{\"Original\":{\"#1f1f1f\":\"#38080a\",\"#4d4d4d\":\"#881519\",\"#6e6e6e\":\"#c02126\",\"#808080\":\"#e12329\",\"#858585\":\"#ffbb0f\",\"#a2a2a2\":\"#fac14d\"}}},{\"id\":\"plain_cap\",\"label\":\"Plain cap\",\"neutral\":true,\"swaps\":{\"Original\":{\"#1f1f1f\":\"#592700\",\"#454545\":\"#9c2912\",\"#646464\":\"#d73c1c\",\"#686868\":\"#e1721d\",\"#6e6e6e\":\"#ed4320\",\"#717171\":\"#f47b1e\",\"#7e7e7e\":\"#ff8b31\"}}}],\"necklace\":[{\"id\":\"necklace\",\"label\":\"With coin\",\"swaps\":{\"Silver\":{\"#6b4a12\":\"#4e535a\",\"#a8771f\":\"#8a929b\",\"#d9a83a\":\"#bcc3ca\",\"#f5d77a\":\"#e3e7eb\",\"#fff4c4\":\"#ffffff\"},\"Rose gold\":{\"#6b4a12\":\"#6e352c\",\"#a8771f\":\"#a85e50\",\"#d9a83a\":\"#d48b7a\",\"#f5d77a\":\"#efbcae\",\"#fff4c4\":\"#fde6de\"},\"Black\":{\"#6b4a12\":\"#0e0e0e\",\"#a8771f\":\"#1c1c1c\",\"#d9a83a\":\"#2c2c2c\",\"#f5d77a\":\"#444444\",\"#fff4c4\":\"#6a6a6a\"}}},{\"id\":\"necklace_chain\",\"label\":\"Chain only\",\"swaps\":{\"Silver\":{\"#6b4a12\":\"#4e535a\",\"#a8771f\":\"#8a929b\",\"#d9a83a\":\"#bcc3ca\",\"#f5d77a\":\"#e3e7eb\",\"#fff4c4\":\"#ffffff\"},\"Rose gold\":{\"#6b4a12\":\"#6e352c\",\"#a8771f\":\"#a85e50\",\"#d9a83a\":\"#d48b7a\",\"#f5d77a\":\"#efbcae\",\"#fff4c4\":\"#fde6de\"},\"Black\":{\"#6b4a12\":\"#0e0e0e\",\"#a8771f\":\"#1c1c1c\",\"#d9a83a\":\"#2c2c2c\",\"#f5d77a\":\"#444444\",\"#fff4c4\":\"#6a6a6a\"}}}],\"earrings\":[{\"id\":\"earrings\",\"label\":\"Earrings\",\"swaps\":{\"Silver\":{\"#6b4a12\":\"#4e535a\",\"#a8771f\":\"#8a929b\",\"#d9a83a\":\"#bcc3ca\",\"#f5d77a\":\"#e3e7eb\",\"#fff4c4\":\"#ffffff\"},\"Rose gold\":{\"#6b4a12\":\"#6e352c\",\"#a8771f\":\"#a85e50\",\"#d9a83a\":\"#d48b7a\",\"#f5d77a\":\"#efbcae\",\"#fff4c4\":\"#fde6de\"},\"Black\":{\"#6b4a12\":\"#0e0e0e\",\"#a8771f\":\"#1c1c1c\",\"#d9a83a\":\"#2c2c2c\",\"#f5d77a\":\"#444444\",\"#fff4c4\":\"#6a6a6a\"}}}],\"shades\":[{\"id\":\"shades\",\"label\":\"Sunglasses\",\"swaps\":{\"Tortoise\":{\"#161616\":\"#6b3b1c\",\"#2a3240\":\"#3b2414\",\"#6a7f99\":\"#8a6040\"},\"Aviator\":{\"#161616\":\"#c99a2e\",\"#2a3240\":\"#2e4a3c\",\"#6a7f99\":\"#6f9a82\"},\"Pink\":{\"#161616\":\"#e05a96\",\"#2a3240\":\"#40223a\",\"#6a7f99\":\"#a0607e\"},\"White\":{\"#161616\":\"#eeeeee\",\"#2a3240\":\"#2a3240\",\"#6a7f99\":\"#6a7f99\"}}},{\"id\":\"glasses\",\"label\":\"Glasses\",\"swaps\":{\"Tortoise\":{\"#161616\":\"#6b3b1c\",\"#2a3240\":\"#3b2414\",\"#6a7f99\":\"#8a6040\"},\"Aviator\":{\"#161616\":\"#c99a2e\",\"#2a3240\":\"#2e4a3c\",\"#6a7f99\":\"#6f9a82\"},\"Pink\":{\"#161616\":\"#e05a96\",\"#2a3240\":\"#40223a\",\"#6a7f99\":\"#a0607e\"},\"White\":{\"#161616\":\"#eeeeee\",\"#2a3240\":\"#2a3240\",\"#6a7f99\":\"#6a7f99\"}}}],\"hairshades\":[{\"id\":\"hairshades\",\"label\":\"Sunglasses on hair\",\"swaps\":{\"Tortoise\":{\"#161616\":\"#6b3b1c\",\"#2a3240\":\"#3b2414\",\"#6a7f99\":\"#8a6040\"},\"Aviator\":{\"#161616\":\"#c99a2e\",\"#2a3240\":\"#2e4a3c\",\"#6a7f99\":\"#6f9a82\"},\"Pink\":{\"#161616\":\"#e05a96\",\"#2a3240\":\"#40223a\",\"#6a7f99\":\"#a0607e\"},\"White\":{\"#161616\":\"#eeeeee\",\"#2a3240\":\"#2a3240\",\"#6a7f99\":\"#6a7f99\"}}}],\"watch\":[{\"id\":\"watch\",\"label\":\"Left\",\"swaps\":{\"Silver\":{\"#6b4a12\":\"#4e535a\",\"#a8771f\":\"#8a929b\",\"#d9a83a\":\"#bcc3ca\",\"#f5d77a\":\"#e3e7eb\",\"#fff4c4\":\"#ffffff\"},\"Rose gold\":{\"#6b4a12\":\"#6e352c\",\"#a8771f\":\"#a85e50\",\"#d9a83a\":\"#d48b7a\",\"#f5d77a\":\"#efbcae\",\"#fff4c4\":\"#fde6de\"},\"Black\":{\"#6b4a12\":\"#0e0e0e\",\"#a8771f\":\"#1c1c1c\",\"#d9a83a\":\"#2c2c2c\",\"#f5d77a\":\"#444444\",\"#fff4c4\":\"#6a6a6a\"}}},{\"id\":\"watch_right\",\"label\":\"Right\",\"swaps\":{\"Silver\":{\"#6b4a12\":\"#4e535a\",\"#a8771f\":\"#8a929b\",\"#d9a83a\":\"#bcc3ca\",\"#f5d77a\":\"#e3e7eb\",\"#fff4c4\":\"#ffffff\"},\"Rose gold\":{\"#6b4a12\":\"#6e352c\",\"#a8771f\":\"#a85e50\",\"#d9a83a\":\"#d48b7a\",\"#f5d77a\":\"#efbcae\",\"#fff4c4\":\"#fde6de\"},\"Black\":{\"#6b4a12\":\"#0e0e0e\",\"#a8771f\":\"#1c1c1c\",\"#d9a83a\":\"#2c2c2c\",\"#f5d77a\":\"#444444\",\"#fff4c4\":\"#6a6a6a\"}}},{\"id\":\"watch_both\",\"label\":\"Both\",\"swaps\":{\"Silver\":{\"#6b4a12\":\"#4e535a\",\"#a8771f\":\"#8a929b\",\"#d9a83a\":\"#bcc3ca\",\"#f5d77a\":\"#e3e7eb\",\"#fff4c4\":\"#ffffff\"},\"Rose gold\":{\"#6b4a12\":\"#6e352c\",\"#a8771f\":\"#a85e50\",\"#d9a83a\":\"#d48b7a\",\"#f5d77a\":\"#efbcae\",\"#fff4c4\":\"#fde6de\"},\"Black\":{\"#6b4a12\":\"#0e0e0e\",\"#a8771f\":\"#1c1c1c\",\"#d9a83a\":\"#2c2c2c\",\"#f5d77a\":\"#444444\",\"#fff4c4\":\"#6a6a6a\"}}}],\"lanyard\":[{\"id\":\"lanyard\",\"label\":\"Lanyard\",\"neutral\":true,\"swaps\":{\"Original\":{\"#040404\":\"#040404\",\"#4e4e4e\":\"#404e5b\",\"#626262\":\"#135ab1\"}}}],\"beard\":[{\"id\":\"stubble\",\"label\":\"Stubble\",\"swaps\":{\"Black\":{\"#2e1c12\":\"#0d0b0e\",\"#4a2c1d\":\"#1d1a22\",\"#6b4329\":\"#2c2833\",\"#8a5a36\":\"#3d3846\"},\"Blonde\":{\"#2e1c12\":\"#6b4a1e\",\"#4a2c1d\":\"#a87a35\",\"#6b4329\":\"#d0a24f\",\"#8a5a36\":\"#e8c77a\"},\"Ginger\":{\"#2e1c12\":\"#5a1f10\",\"#4a2c1d\":\"#8e3a1c\",\"#6b4329\":\"#b8572a\",\"#8a5a36\":\"#d9773a\"},\"Gray\":{\"#2e1c12\":\"#3d3d45\",\"#4a2c1d\":\"#6a6a74\",\"#6b4329\":\"#9a9aa4\",\"#8a5a36\":\"#c4c4cc\"},\"White\":{\"#2e1c12\":\"#7a7a84\",\"#4a2c1d\":\"#b8b8c2\",\"#6b4329\":\"#dcdce4\",\"#8a5a36\":\"#f4f4f8\"}}},{\"id\":\"moustache\",\"label\":\"Moustache\",\"swaps\":{\"Black\":{\"#2e1c12\":\"#0d0b0e\",\"#4a2c1d\":\"#1d1a22\",\"#6b4329\":\"#2c2833\",\"#8a5a36\":\"#3d3846\"},\"Blonde\":{\"#2e1c12\":\"#6b4a1e\",\"#4a2c1d\":\"#a87a35\",\"#6b4329\":\"#d0a24f\",\"#8a5a36\":\"#e8c77a\"},\"Ginger\":{\"#2e1c12\":\"#5a1f10\",\"#4a2c1d\":\"#8e3a1c\",\"#6b4329\":\"#b8572a\",\"#8a5a36\":\"#d9773a\"},\"Gray\":{\"#2e1c12\":\"#3d3d45\",\"#4a2c1d\":\"#6a6a74\",\"#6b4329\":\"#9a9aa4\",\"#8a5a36\":\"#c4c4cc\"},\"White\":{\"#2e1c12\":\"#7a7a84\",\"#4a2c1d\":\"#b8b8c2\",\"#6b4329\":\"#dcdce4\",\"#8a5a36\":\"#f4f4f8\"}}},{\"id\":\"goatee\",\"label\":\"Goatee\",\"swaps\":{\"Black\":{\"#2e1c12\":\"#0d0b0e\",\"#4a2c1d\":\"#1d1a22\",\"#6b4329\":\"#2c2833\",\"#8a5a36\":\"#3d3846\"},\"Blonde\":{\"#2e1c12\":\"#6b4a1e\",\"#4a2c1d\":\"#a87a35\",\"#6b4329\":\"#d0a24f\",\"#8a5a36\":\"#e8c77a\"},\"Ginger\":{\"#2e1c12\":\"#5a1f10\",\"#4a2c1d\":\"#8e3a1c\",\"#6b4329\":\"#b8572a\",\"#8a5a36\":\"#d9773a\"},\"Gray\":{\"#2e1c12\":\"#3d3d45\",\"#4a2c1d\":\"#6a6a74\",\"#6b4329\":\"#9a9aa4\",\"#8a5a36\":\"#c4c4cc\"},\"White\":{\"#2e1c12\":\"#7a7a84\",\"#4a2c1d\":\"#b8b8c2\",\"#6b4329\":\"#dcdce4\",\"#8a5a36\":\"#f4f4f8\"}}},{\"id\":\"full_beard\",\"label\":\"Full beard\",\"swaps\":{\"Black\":{\"#2e1c12\":\"#0d0b0e\",\"#4a2c1d\":\"#1d1a22\",\"#6b4329\":\"#2c2833\",\"#8a5a36\":\"#3d3846\"},\"Blonde\":{\"#2e1c12\":\"#6b4a1e\",\"#4a2c1d\":\"#a87a35\",\"#6b4329\":\"#d0a24f\",\"#8a5a36\":\"#e8c77a\"},\"Ginger\":{\"#2e1c12\":\"#5a1f10\",\"#4a2c1d\":\"#8e3a1c\",\"#6b4329\":\"#b8572a\",\"#8a5a36\":\"#d9773a\"},\"Gray\":{\"#2e1c12\":\"#3d3d45\",\"#4a2c1d\":\"#6a6a74\",\"#6b4329\":\"#9a9aa4\",\"#8a5a36\":\"#c4c4cc\"},\"White\":{\"#2e1c12\":\"#7a7a84\",\"#4a2c1d\":\"#b8b8c2\",\"#6b4329\":\"#dcdce4\",\"#8a5a36\":\"#f4f4f8\"}}},{\"id\":\"long_beard\",\"label\":\"Long beard\",\"swaps\":{\"Black\":{\"#2e1c12\":\"#0d0b0e\",\"#4a2c1d\":\"#1d1a22\",\"#6b4329\":\"#2c2833\",\"#8a5a36\":\"#3d3846\"},\"Blonde\":{\"#2e1c12\":\"#6b4a1e\",\"#4a2c1d\":\"#a87a35\",\"#6b4329\":\"#d0a24f\",\"#8a5a36\":\"#e8c77a\"},\"Ginger\":{\"#2e1c12\":\"#5a1f10\",\"#4a2c1d\":\"#8e3a1c\",\"#6b4329\":\"#b8572a\",\"#8a5a36\":\"#d9773a\"},\"Gray\":{\"#2e1c12\":\"#3d3d45\",\"#4a2c1d\":\"#6a6a74\",\"#6b4329\":\"#9a9aa4\",\"#8a5a36\":\"#c4c4cc\"},\"White\":{\"#2e1c12\":\"#7a7a84\",\"#4a2c1d\":\"#b8b8c2\",\"#6b4329\":\"#dcdce4\",\"#8a5a36\":\"#f4f4f8\"}}}]}"),
	palettes: /* @__PURE__ */ JSON.parse("{\"hair\":{\"squares\":[{\"label\":\"Long waves\",\"hex\":\"#8d2d27\"},{\"label\":\"Shoulder-length\",\"hex\":\"#b04e26\"},{\"label\":\"Side-swept\",\"hex\":\"#342218\"},{\"label\":\"Long\",\"hex\":\"#be7743\"},{\"label\":\"Spiky\",\"hex\":\"#57351a\"},{\"label\":\"Short\",\"hex\":\"#cc741d\"},{\"label\":\"Mop\",\"hex\":\"#8f6439\"},{\"label\":\"Yellow\",\"hex\":\"#a59231\"},{\"label\":\"Lime\",\"hex\":\"#75a531\"},{\"label\":\"Green\",\"hex\":\"#31a544\"},{\"label\":\"Teal\",\"hex\":\"#31a595\"},{\"label\":\"Blue\",\"hex\":\"#3167a5\"},{\"label\":\"Indigo\",\"hex\":\"#3131a5\"},{\"label\":\"Purple\",\"hex\":\"#7531a5\"},{\"label\":\"Pink\",\"hex\":\"#a53175\"},{\"label\":\"White\",\"hex\":\"#daccc9\"},{\"label\":\"Bowl cut\",\"hex\":\"#464646\"},{\"label\":\"Black\",\"hex\":\"#221e1e\"}],\"values\":{\"spiky\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"parted\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"long_waves\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"short\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"mop\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"bob\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"long\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"bowl_cut\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"long_bangs\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"high_ponytail\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"low_ponytail\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"slicked_back\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"side_swept\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}],\"shoulder_length\":[{\"h\":4,\"s\":57,\"b\":-33,\"c\":-8,\"colorize\":true},{\"h\":15,\"s\":63,\"b\":-14,\"c\":37,\"colorize\":true},{\"h\":28,\"s\":38,\"b\":-47,\"c\":8,\"colorize\":true},{\"h\":27,\"s\":53,\"b\":9,\"c\":-5,\"colorize\":true},{\"h\":21,\"s\":52,\"b\":-57,\"c\":-61,\"colorize\":true},{\"h\":31,\"s\":80,\"b\":-7,\"c\":21,\"colorize\":true},{\"h\":29,\"s\":42,\"b\":-19,\"c\":1,\"colorize\":true},{\"h\":50,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":212,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":240,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":54,\"b\":-14,\"c\":0,\"colorize\":true},{\"h\":12,\"s\":12,\"b\":72,\"c\":-25,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-51,\"c\":-20,\"colorize\":true},{\"h\":9,\"s\":5,\"b\":-72,\"c\":-79,\"colorize\":true}]}},\"top\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#c02126\"},{\"label\":\"Long-sleeved shirt\",\"hex\":\"#b24737\"},{\"label\":\"Shorts\",\"hex\":\"#ac9082\"},{\"label\":\"Orange\",\"hex\":\"#f67d20\"},{\"label\":\"Open shirt\",\"hex\":\"#e58700\"},{\"label\":\"Lime\",\"hex\":\"#80c223\"},{\"label\":\"Green\",\"hex\":\"#23c23e\"},{\"label\":\"Turtleneck\",\"hex\":\"#366040\"},{\"label\":\"Teal\",\"hex\":\"#23c2ad\"},{\"label\":\"Blazer\",\"hex\":\"#114978\"},{\"label\":\"Low-cut Jeans\",\"hex\":\"#247cc6\"},{\"label\":\"Navy\",\"hex\":\"#49557e\"},{\"label\":\"Indigo\",\"hex\":\"#2323c2\"},{\"label\":\"Purple\",\"hex\":\"#8023c2\"},{\"label\":\"Pink\",\"hex\":\"#c22380\"},{\"label\":\"White\",\"hex\":\"#d4d4d4\"},{\"label\":\"Black\",\"hex\":\"#252525\"}],\"values\":{\"long_sleeved_shirt\":[{\"h\":358,\"s\":71,\"b\":-10,\"c\":-24,\"colorize\":true},{\"h\":3,\"s\":53,\"b\":9,\"c\":7,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":37,\"c\":33,\"colorize\":true},{\"h\":18,\"s\":78,\"b\":0,\"c\":-14,\"colorize\":true},{\"h\":34,\"s\":99,\"b\":-3,\"c\":-18,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-41,\"c\":-8,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-43,\"c\":-38,\"colorize\":true},{\"h\":208,\"s\":73,\"b\":5,\"c\":7,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-28,\"c\":-21,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":93,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":-70,\"c\":-74,\"colorize\":true}],\"tshirt\":[{\"h\":358,\"s\":71,\"b\":-10,\"c\":-24,\"colorize\":true},{\"h\":3,\"s\":53,\"b\":9,\"c\":7,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":37,\"c\":33,\"colorize\":true},{\"h\":18,\"s\":78,\"b\":0,\"c\":-14,\"colorize\":true},{\"h\":34,\"s\":99,\"b\":-3,\"c\":-18,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-41,\"c\":-8,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-43,\"c\":-38,\"colorize\":true},{\"h\":208,\"s\":73,\"b\":5,\"c\":7,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-28,\"c\":-21,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":93,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":-70,\"c\":-74,\"colorize\":true}],\"tank_top\":[{\"h\":358,\"s\":71,\"b\":-10,\"c\":-24,\"colorize\":true},{\"h\":3,\"s\":53,\"b\":9,\"c\":7,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":37,\"c\":33,\"colorize\":true},{\"h\":18,\"s\":78,\"b\":0,\"c\":-14,\"colorize\":true},{\"h\":34,\"s\":99,\"b\":-3,\"c\":-18,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-41,\"c\":-8,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-43,\"c\":-38,\"colorize\":true},{\"h\":208,\"s\":73,\"b\":5,\"c\":7,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-28,\"c\":-21,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":93,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":-70,\"c\":-74,\"colorize\":true}],\"tank_long\":[{\"h\":358,\"s\":71,\"b\":-10,\"c\":-24,\"colorize\":true},{\"h\":3,\"s\":53,\"b\":9,\"c\":7,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":37,\"c\":33,\"colorize\":true},{\"h\":18,\"s\":78,\"b\":0,\"c\":-14,\"colorize\":true},{\"h\":34,\"s\":99,\"b\":-3,\"c\":-18,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-41,\"c\":-8,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-43,\"c\":-38,\"colorize\":true},{\"h\":208,\"s\":73,\"b\":5,\"c\":7,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-28,\"c\":-21,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":93,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":-70,\"c\":-74,\"colorize\":true}],\"turtleneck\":[{\"h\":358,\"s\":71,\"b\":-10,\"c\":-24,\"colorize\":true},{\"h\":3,\"s\":53,\"b\":9,\"c\":7,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":37,\"c\":33,\"colorize\":true},{\"h\":18,\"s\":78,\"b\":0,\"c\":-14,\"colorize\":true},{\"h\":34,\"s\":99,\"b\":-3,\"c\":-18,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-41,\"c\":-8,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-43,\"c\":-38,\"colorize\":true},{\"h\":208,\"s\":73,\"b\":5,\"c\":7,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-28,\"c\":-21,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":93,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":-70,\"c\":-74,\"colorize\":true}]}},\"jacket\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#c02126\"},{\"label\":\"Long-sleeved shirt\",\"hex\":\"#b24737\"},{\"label\":\"Shorts\",\"hex\":\"#ac9082\"},{\"label\":\"Orange\",\"hex\":\"#f67d20\"},{\"label\":\"Open shirt\",\"hex\":\"#e58700\"},{\"label\":\"Lime\",\"hex\":\"#80c223\"},{\"label\":\"Green\",\"hex\":\"#23c23e\"},{\"label\":\"Turtleneck\",\"hex\":\"#366040\"},{\"label\":\"Teal\",\"hex\":\"#23c2ad\"},{\"label\":\"Blazer\",\"hex\":\"#114978\"},{\"label\":\"Low-cut Jeans\",\"hex\":\"#247cc6\"},{\"label\":\"Navy\",\"hex\":\"#49557e\"},{\"label\":\"Indigo\",\"hex\":\"#2323c2\"},{\"label\":\"Purple\",\"hex\":\"#8023c2\"},{\"label\":\"Pink\",\"hex\":\"#c22380\"},{\"label\":\"White\",\"hex\":\"#d4d4d4\"},{\"label\":\"Black\",\"hex\":\"#252525\"}],\"values\":{\"open_shirt\":[{\"h\":358,\"s\":71,\"b\":-14,\"c\":-32,\"colorize\":true},{\"h\":5,\"s\":53,\"b\":-1,\"c\":0,\"colorize\":true},{\"h\":24,\"s\":20,\"b\":28,\"c\":18,\"colorize\":true},{\"h\":20,\"s\":80,\"b\":-1,\"c\":-23,\"colorize\":true},{\"h\":34,\"s\":100,\"b\":-8,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-47,\"c\":-14,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-46,\"c\":-25,\"colorize\":true},{\"h\":207,\"s\":74,\"b\":-3,\"c\":-1,\"colorize\":true},{\"h\":226,\"s\":28,\"b\":-34,\"c\":-30,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":76,\"c\":100,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-72,\"c\":-78,\"colorize\":true}],\"vest\":[{\"h\":358,\"s\":71,\"b\":-14,\"c\":-32,\"colorize\":true},{\"h\":5,\"s\":53,\"b\":-1,\"c\":0,\"colorize\":true},{\"h\":24,\"s\":20,\"b\":28,\"c\":18,\"colorize\":true},{\"h\":20,\"s\":80,\"b\":-1,\"c\":-23,\"colorize\":true},{\"h\":34,\"s\":100,\"b\":-8,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-47,\"c\":-14,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-46,\"c\":-25,\"colorize\":true},{\"h\":207,\"s\":74,\"b\":-3,\"c\":-1,\"colorize\":true},{\"h\":226,\"s\":28,\"b\":-34,\"c\":-30,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":76,\"c\":100,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-72,\"c\":-78,\"colorize\":true}],\"blazer\":[{\"h\":358,\"s\":71,\"b\":-14,\"c\":-32,\"colorize\":true},{\"h\":5,\"s\":53,\"b\":-1,\"c\":0,\"colorize\":true},{\"h\":24,\"s\":20,\"b\":28,\"c\":18,\"colorize\":true},{\"h\":20,\"s\":80,\"b\":-1,\"c\":-23,\"colorize\":true},{\"h\":34,\"s\":100,\"b\":-8,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-47,\"c\":-14,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-46,\"c\":-25,\"colorize\":true},{\"h\":207,\"s\":74,\"b\":-3,\"c\":-1,\"colorize\":true},{\"h\":226,\"s\":28,\"b\":-34,\"c\":-30,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":76,\"c\":100,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-72,\"c\":-78,\"colorize\":true}],\"long_coat\":[{\"h\":358,\"s\":71,\"b\":-14,\"c\":-32,\"colorize\":true},{\"h\":5,\"s\":53,\"b\":-1,\"c\":0,\"colorize\":true},{\"h\":24,\"s\":20,\"b\":28,\"c\":18,\"colorize\":true},{\"h\":20,\"s\":80,\"b\":-1,\"c\":-23,\"colorize\":true},{\"h\":34,\"s\":100,\"b\":-8,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-47,\"c\":-14,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-46,\"c\":-25,\"colorize\":true},{\"h\":207,\"s\":74,\"b\":-3,\"c\":-1,\"colorize\":true},{\"h\":226,\"s\":28,\"b\":-34,\"c\":-30,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":76,\"c\":100,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-72,\"c\":-78,\"colorize\":true}],\"bomber\":[{\"h\":358,\"s\":71,\"b\":-14,\"c\":-32,\"colorize\":true},{\"h\":5,\"s\":53,\"b\":-1,\"c\":0,\"colorize\":true},{\"h\":24,\"s\":20,\"b\":28,\"c\":18,\"colorize\":true},{\"h\":20,\"s\":80,\"b\":-1,\"c\":-23,\"colorize\":true},{\"h\":34,\"s\":100,\"b\":-8,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-47,\"c\":-14,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-46,\"c\":-25,\"colorize\":true},{\"h\":207,\"s\":74,\"b\":-3,\"c\":-1,\"colorize\":true},{\"h\":226,\"s\":28,\"b\":-34,\"c\":-30,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-9,\"c\":0,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":76,\"c\":100,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-72,\"c\":-78,\"colorize\":true}]}},\"pants\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#c02126\"},{\"label\":\"Long-sleeved shirt\",\"hex\":\"#b24737\"},{\"label\":\"Shorts\",\"hex\":\"#ac9082\"},{\"label\":\"Orange\",\"hex\":\"#f67d20\"},{\"label\":\"Open shirt\",\"hex\":\"#e58700\"},{\"label\":\"Lime\",\"hex\":\"#80c223\"},{\"label\":\"Green\",\"hex\":\"#23c23e\"},{\"label\":\"Turtleneck\",\"hex\":\"#366040\"},{\"label\":\"Teal\",\"hex\":\"#23c2ad\"},{\"label\":\"Blazer\",\"hex\":\"#114978\"},{\"label\":\"Low-cut Jeans\",\"hex\":\"#247cc6\"},{\"label\":\"Navy\",\"hex\":\"#49557e\"},{\"label\":\"Indigo\",\"hex\":\"#2323c2\"},{\"label\":\"Purple\",\"hex\":\"#8023c2\"},{\"label\":\"Pink\",\"hex\":\"#c22380\"},{\"label\":\"White\",\"hex\":\"#d4d4d4\"},{\"label\":\"Black\",\"hex\":\"#252525\"}],\"values\":{\"low_cut_jeans\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}],\"jeans\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}],\"shorts\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}],\"fitted_shorts\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}],\"short_skirt\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}],\"skirt\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}],\"long_skirt\":[{\"h\":358,\"s\":72,\"b\":-13,\"c\":-21,\"colorize\":true},{\"h\":0,\"s\":54,\"b\":7,\"c\":8,\"colorize\":true},{\"h\":17,\"s\":16,\"b\":34,\"c\":34,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":0,\"c\":-9,\"colorize\":true},{\"h\":33,\"s\":97,\"b\":-4,\"c\":-17,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":136,\"s\":29,\"b\":-44,\"c\":-6,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":208,\"s\":76,\"b\":-45,\"c\":-40,\"colorize\":true},{\"h\":208,\"s\":75,\"b\":3,\"c\":11,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-34,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":-7,\"c\":1,\"colorize\":true},{\"h\":180,\"s\":0,\"b\":82,\"c\":90,\"colorize\":true},{\"h\":7,\"s\":2,\"b\":-70,\"c\":-69,\"colorize\":true}]}},\"shoes\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#c02126\"},{\"label\":\"Long-sleeved shirt\",\"hex\":\"#b24737\"},{\"label\":\"Shorts\",\"hex\":\"#ac9082\"},{\"label\":\"Orange\",\"hex\":\"#f67d20\"},{\"label\":\"Open shirt\",\"hex\":\"#e58700\"},{\"label\":\"Lime\",\"hex\":\"#80c223\"},{\"label\":\"Green\",\"hex\":\"#23c23e\"},{\"label\":\"Turtleneck\",\"hex\":\"#366040\"},{\"label\":\"Teal\",\"hex\":\"#23c2ad\"},{\"label\":\"Blazer\",\"hex\":\"#114978\"},{\"label\":\"Low-cut Jeans\",\"hex\":\"#247cc6\"},{\"label\":\"Navy\",\"hex\":\"#49557e\"},{\"label\":\"Indigo\",\"hex\":\"#2323c2\"},{\"label\":\"Purple\",\"hex\":\"#8023c2\"},{\"label\":\"Pink\",\"hex\":\"#c22380\"},{\"label\":\"White\",\"hex\":\"#d4d4d4\"},{\"label\":\"Black\",\"hex\":\"#252525\"}],\"values\":{\"sneakers\":[{\"h\":358,\"s\":72,\"b\":-12,\"c\":-47,\"colorize\":true},{\"h\":13,\"s\":60,\"b\":-1,\"c\":-2,\"colorize\":true},{\"h\":344,\"s\":12,\"b\":36,\"c\":-6,\"colorize\":true},{\"h\":19,\"s\":82,\"b\":1,\"c\":-28,\"colorize\":true},{\"h\":31,\"s\":99,\"b\":0,\"c\":-43,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":135,\"s\":28,\"b\":-43,\"c\":-41,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":77,\"b\":-40,\"c\":-56,\"colorize\":true},{\"h\":206,\"s\":78,\"b\":4,\"c\":2,\"colorize\":true},{\"h\":232,\"s\":25,\"b\":-36,\"c\":-42,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}],\"boots\":[{\"h\":358,\"s\":72,\"b\":-12,\"c\":-47,\"colorize\":true},{\"h\":13,\"s\":60,\"b\":-1,\"c\":-2,\"colorize\":true},{\"h\":344,\"s\":12,\"b\":36,\"c\":-6,\"colorize\":true},{\"h\":19,\"s\":82,\"b\":1,\"c\":-28,\"colorize\":true},{\"h\":31,\"s\":99,\"b\":0,\"c\":-43,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":135,\"s\":28,\"b\":-43,\"c\":-41,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":77,\"b\":-40,\"c\":-56,\"colorize\":true},{\"h\":206,\"s\":78,\"b\":4,\"c\":2,\"colorize\":true},{\"h\":232,\"s\":25,\"b\":-36,\"c\":-42,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":1,\"c\":1,\"colorize\":true},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}]}},\"full\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#c02126\"},{\"label\":\"Long-sleeved shirt\",\"hex\":\"#b24737\"},{\"label\":\"Shorts\",\"hex\":\"#ac9082\"},{\"label\":\"Orange\",\"hex\":\"#f67d20\"},{\"label\":\"Open shirt\",\"hex\":\"#e58700\"},{\"label\":\"Lime\",\"hex\":\"#80c223\"},{\"label\":\"Green\",\"hex\":\"#23c23e\"},{\"label\":\"Turtleneck\",\"hex\":\"#366040\"},{\"label\":\"Teal\",\"hex\":\"#23c2ad\"},{\"label\":\"Blazer\",\"hex\":\"#114978\"},{\"label\":\"Low-cut Jeans\",\"hex\":\"#247cc6\"},{\"label\":\"Navy\",\"hex\":\"#49557e\"},{\"label\":\"Indigo\",\"hex\":\"#2323c2\"},{\"label\":\"Purple\",\"hex\":\"#8023c2\"},{\"label\":\"Pink\",\"hex\":\"#c22380\"},{\"label\":\"White\",\"hex\":\"#d4d4d4\"},{\"label\":\"Black\",\"hex\":\"#252525\"}],\"values\":{\"business_suit\":[{\"h\":358,\"s\":72,\"b\":-34,\"c\":-73,\"colorize\":true},{\"h\":350,\"s\":72,\"b\":-26,\"c\":-47,\"colorize\":true},{\"h\":322,\"s\":12,\"b\":-3,\"c\":-50,\"colorize\":true},{\"h\":12,\"s\":89,\"b\":-16,\"c\":-53,\"colorize\":true},{\"h\":29,\"s\":100,\"b\":-24,\"c\":-67,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":137,\"s\":28,\"b\":-69,\"c\":-70,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":208,\"s\":89,\"b\":-28,\"c\":-47,\"colorize\":true},{\"h\":235,\"s\":29,\"b\":-60,\"c\":-75,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":-147,\"s\":-80,\"b\":82,\"c\":95},{\"h\":-147,\"s\":-74,\"b\":-79,\"c\":-91}],\"suit_and_tie\":[{\"h\":358,\"s\":74,\"b\":-27,\"c\":-66,\"colorize\":true},{\"h\":347,\"s\":72,\"b\":-17,\"c\":-31,\"colorize\":true},{\"h\":317,\"s\":11,\"b\":6,\"c\":-43,\"colorize\":true},{\"h\":9,\"s\":83,\"b\":-7,\"c\":-47,\"colorize\":true},{\"h\":28,\"s\":99,\"b\":-21,\"c\":-69,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":139,\"s\":29,\"b\":-64,\"c\":-67,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":203,\"s\":93,\"b\":-16,\"c\":-25,\"colorize\":true},{\"h\":13,\"s\":-4,\"b\":-52,\"c\":-63},{\"h\":240,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":353,\"s\":1,\"b\":96,\"c\":95,\"colorize\":true},{\"h\":-145,\"s\":-50,\"b\":-76,\"c\":-89}],\"dress\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Red\"},{\"h\":1,\"s\":54,\"b\":18,\"c\":9,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":47,\"c\":37,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":5,\"c\":-21,\"colorize\":true},{\"h\":33,\"s\":98,\"b\":5,\"c\":-7,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":134,\"s\":28,\"b\":-34,\"c\":-4,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-38,\"c\":-32,\"colorize\":true},{\"h\":208,\"s\":74,\"b\":13,\"c\":9,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-28,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}],\"fitted_dress\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Red\"},{\"h\":1,\"s\":54,\"b\":18,\"c\":9,\"colorize\":true},{\"h\":22,\"s\":19,\"b\":47,\"c\":37,\"colorize\":true},{\"h\":17,\"s\":77,\"b\":5,\"c\":-21,\"colorize\":true},{\"h\":33,\"s\":98,\"b\":5,\"c\":-7,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":134,\"s\":28,\"b\":-34,\"c\":-4,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":207,\"s\":76,\"b\":-38,\"c\":-32,\"colorize\":true},{\"h\":208,\"s\":74,\"b\":13,\"c\":9,\"colorize\":true},{\"h\":227,\"s\":29,\"b\":-28,\"c\":-24,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":2,\"c\":0,\"colorize\":true},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}]}},\"hat\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#c02126\"},{\"label\":\"Long-sleeved shirt\",\"hex\":\"#b24737\"},{\"label\":\"Shorts\",\"hex\":\"#ac9082\"},{\"label\":\"Orange\",\"hex\":\"#f67d20\"},{\"label\":\"Open shirt\",\"hex\":\"#e58700\"},{\"label\":\"Lime\",\"hex\":\"#80c223\"},{\"label\":\"Green\",\"hex\":\"#23c23e\"},{\"label\":\"Turtleneck\",\"hex\":\"#366040\"},{\"label\":\"Teal\",\"hex\":\"#23c2ad\"},{\"label\":\"Blazer\",\"hex\":\"#114978\"},{\"label\":\"Low-cut Jeans\",\"hex\":\"#247cc6\"},{\"label\":\"Navy\",\"hex\":\"#49557e\"},{\"label\":\"Indigo\",\"hex\":\"#2323c2\"},{\"label\":\"Purple\",\"hex\":\"#8023c2\"},{\"label\":\"Pink\",\"hex\":\"#c22380\"},{\"label\":\"White\",\"hex\":\"#d4d4d4\"},{\"label\":\"Black\",\"hex\":\"#252525\"}],\"values\":{\"badge_cap\":[{\"h\":357,\"s\":73,\"b\":-11,\"c\":-39,\"colorize\":true},{\"h\":8,\"s\":56,\"b\":10,\"c\":-5,\"colorize\":true},{\"h\":29,\"s\":23,\"b\":42,\"c\":25,\"colorize\":true},{\"h\":22,\"s\":80,\"b\":2,\"c\":-19,\"colorize\":true},{\"h\":34,\"s\":98,\"b\":2,\"c\":-27,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":3,\"c\":-1,\"colorize\":true},{\"h\":137,\"s\":29,\"b\":-41,\"c\":-28,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":78,\"b\":-39,\"c\":-44,\"colorize\":true},{\"h\":206,\"s\":77,\"b\":6,\"c\":-6,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-36,\"c\":-47,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":3,\"c\":-1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":94,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-70,\"c\":-79,\"colorize\":true}],\"flap_cap\":[{\"h\":357,\"s\":73,\"b\":-11,\"c\":-39,\"colorize\":true},{\"h\":8,\"s\":56,\"b\":10,\"c\":-5,\"colorize\":true},{\"h\":29,\"s\":23,\"b\":42,\"c\":25,\"colorize\":true},{\"h\":22,\"s\":80,\"b\":2,\"c\":-19,\"colorize\":true},{\"h\":34,\"s\":98,\"b\":2,\"c\":-27,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":3,\"c\":-1,\"colorize\":true},{\"h\":137,\"s\":29,\"b\":-41,\"c\":-28,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":78,\"b\":-39,\"c\":-44,\"colorize\":true},{\"h\":206,\"s\":77,\"b\":6,\"c\":-6,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-36,\"c\":-47,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":3,\"c\":-1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":94,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-70,\"c\":-79,\"colorize\":true}],\"plain_cap\":[{\"h\":357,\"s\":73,\"b\":-11,\"c\":-39,\"colorize\":true},{\"h\":8,\"s\":56,\"b\":10,\"c\":-5,\"colorize\":true},{\"h\":29,\"s\":23,\"b\":42,\"c\":25,\"colorize\":true},{\"h\":22,\"s\":80,\"b\":2,\"c\":-19,\"colorize\":true},{\"h\":34,\"s\":98,\"b\":2,\"c\":-27,\"colorize\":true},{\"h\":85,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":130,\"s\":69,\"b\":3,\"c\":-1,\"colorize\":true},{\"h\":137,\"s\":29,\"b\":-41,\"c\":-28,\"colorize\":true},{\"h\":172,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":207,\"s\":78,\"b\":-39,\"c\":-44,\"colorize\":true},{\"h\":206,\"s\":77,\"b\":6,\"c\":-6,\"colorize\":true},{\"h\":227,\"s\":28,\"b\":-36,\"c\":-47,\"colorize\":true},{\"h\":240,\"s\":69,\"b\":3,\"c\":-1,\"colorize\":true},{\"h\":275,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":325,\"s\":69,\"b\":4,\"c\":1,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":93,\"c\":94,\"colorize\":true},{\"h\":347,\"s\":0,\"b\":-70,\"c\":-79,\"colorize\":true}]}},\"beard\":{\"squares\":[{\"label\":\"Long waves\",\"hex\":\"#8d2d27\"},{\"label\":\"Shoulder-length\",\"hex\":\"#b04e26\"},{\"label\":\"Side-swept\",\"hex\":\"#342218\"},{\"label\":\"Long\",\"hex\":\"#be7743\"},{\"label\":\"Spiky\",\"hex\":\"#57351a\"},{\"label\":\"Short\",\"hex\":\"#cc741d\"},{\"label\":\"Mop\",\"hex\":\"#8f6439\"},{\"label\":\"Yellow\",\"hex\":\"#a59231\"},{\"label\":\"Lime\",\"hex\":\"#75a531\"},{\"label\":\"Green\",\"hex\":\"#31a544\"},{\"label\":\"Teal\",\"hex\":\"#31a595\"},{\"label\":\"Blue\",\"hex\":\"#3167a5\"},{\"label\":\"Indigo\",\"hex\":\"#3131a5\"},{\"label\":\"Purple\",\"hex\":\"#7531a5\"},{\"label\":\"Pink\",\"hex\":\"#a53175\"},{\"label\":\"White\",\"hex\":\"#daccc9\"},{\"label\":\"Bowl cut\",\"hex\":\"#464646\"},{\"label\":\"Black\",\"hex\":\"#221e1e\"}],\"values\":{\"stubble\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Ginger\"},{\"h\":-3,\"s\":21,\"b\":86,\"c\":71},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Blonde\"},{\"h\":22,\"s\":52,\"b\":47,\"c\":76,\"colorize\":true},{\"h\":10,\"s\":31,\"b\":1,\"c\":-87},{\"h\":10,\"s\":-1,\"b\":22,\"c\":-27},{\"h\":30,\"s\":10,\"b\":-10,\"c\":-90},{\"h\":65,\"s\":10,\"b\":-1,\"c\":-75},{\"h\":110,\"s\":10,\"b\":-16,\"c\":-100},{\"h\":152,\"s\":10,\"b\":77,\"c\":56},{\"h\":-168,\"s\":10,\"b\":96,\"c\":88},{\"h\":-140,\"s\":10,\"b\":-16,\"c\":-100},{\"h\":-105,\"s\":10,\"b\":-1,\"c\":-75},{\"h\":-55,\"s\":10,\"b\":-1,\"c\":-75},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":347,\"s\":0,\"b\":-50,\"c\":-100,\"colorize\":true},{\"h\":10,\"s\":7,\"b\":38,\"c\":86,\"colorize\":true}],\"moustache\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Ginger\"},{\"h\":-8,\"s\":19,\"b\":71,\"c\":46},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Blonde\"},{\"h\":2,\"s\":10,\"b\":-26,\"c\":-45},{\"h\":11,\"s\":48,\"b\":71,\"c\":37},{\"h\":10,\"s\":-2,\"b\":39,\"c\":0},{\"h\":27,\"s\":9,\"b\":45,\"c\":0},{\"h\":62,\"s\":10,\"b\":48,\"c\":6},{\"h\":107,\"s\":9,\"b\":45,\"c\":1},{\"h\":149,\"s\":9,\"b\":45,\"c\":0},{\"h\":-171,\"s\":10,\"b\":48,\"c\":6},{\"h\":-142,\"s\":10,\"b\":46,\"c\":3},{\"h\":-108,\"s\":9,\"b\":45,\"c\":0},{\"h\":-58,\"s\":10,\"b\":48,\"c\":6},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":347,\"s\":0,\"b\":-26,\"c\":-52,\"colorize\":true},{\"h\":-9,\"s\":-39,\"b\":-60,\"c\":-78}],\"goatee\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Ginger\"},{\"h\":-9,\"s\":18,\"b\":61,\"c\":31},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Blonde\"},{\"h\":-1,\"s\":9,\"b\":-27,\"c\":-47},{\"h\":11,\"s\":42,\"b\":54,\"c\":10},{\"h\":9,\"s\":-1,\"b\":35,\"c\":-6},{\"h\":27,\"s\":10,\"b\":46,\"c\":2},{\"h\":62,\"s\":10,\"b\":50,\"c\":9},{\"h\":107,\"s\":9,\"b\":46,\"c\":2},{\"h\":149,\"s\":10,\"b\":46,\"c\":2},{\"h\":-171,\"s\":10,\"b\":50,\"c\":9},{\"h\":-142,\"s\":10,\"b\":46,\"c\":3},{\"h\":-108,\"s\":10,\"b\":46,\"c\":2},{\"h\":-58,\"s\":10,\"b\":50,\"c\":9},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":-180,\"s\":-100,\"b\":-27,\"c\":-54},{\"h\":-10,\"s\":-38,\"b\":-60,\"c\":-78}],\"full_beard\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Ginger\"},{\"h\":-6,\"s\":20,\"b\":57,\"c\":25},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Blonde\"},{\"h\":0,\"s\":9,\"b\":-28,\"c\":-49},{\"h\":11,\"s\":37,\"b\":47,\"c\":-3},{\"h\":10,\"s\":0,\"b\":31,\"c\":-11},{\"h\":28,\"s\":10,\"b\":47,\"c\":4},{\"h\":64,\"s\":10,\"b\":48,\"c\":6},{\"h\":109,\"s\":10,\"b\":45,\"c\":2},{\"h\":150,\"s\":10,\"b\":47,\"c\":4},{\"h\":-169,\"s\":10,\"b\":50,\"c\":9},{\"h\":-141,\"s\":11,\"b\":45,\"c\":2},{\"h\":-107,\"s\":10,\"b\":45,\"c\":1},{\"h\":-56,\"s\":10,\"b\":48,\"c\":6},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":-180,\"s\":-100,\"b\":-25,\"c\":-53},{\"h\":-11,\"s\":-38,\"b\":-62,\"c\":-81}],\"long_beard\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Ginger\"},{\"h\":-7,\"s\":19,\"b\":56,\"c\":23},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Blonde\"},{\"h\":-1,\"s\":9,\"b\":-28,\"c\":-49},{\"h\":11,\"s\":38,\"b\":47,\"c\":-2},{\"h\":10,\"s\":0,\"b\":31,\"c\":-11},{\"h\":28,\"s\":10,\"b\":47,\"c\":4},{\"h\":64,\"s\":10,\"b\":48,\"c\":6},{\"h\":108,\"s\":9,\"b\":45,\"c\":1},{\"h\":150,\"s\":10,\"b\":47,\"c\":4},{\"h\":-169,\"s\":10,\"b\":50,\"c\":9},{\"h\":-141,\"s\":11,\"b\":45,\"c\":2},{\"h\":-107,\"s\":10,\"b\":45,\"c\":1},{\"h\":-56,\"s\":10,\"b\":48,\"c\":6},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"},{\"h\":-180,\"s\":-100,\"b\":-25,\"c\":-53},{\"h\":-11,\"s\":-38,\"b\":-62,\"c\":-81}]}},\"body\":{\"squares\":[{\"label\":\"Pale\",\"hex\":\"#fcd6c4\"},{\"label\":\"Light\",\"hex\":\"#e9a384\"},{\"label\":\"Tan\",\"hex\":\"#b67352\"},{\"label\":\"Dark\",\"hex\":\"#5f4132\"}],\"values\":{\"flat\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Pale\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Tan\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Dark\"}],\"bust\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Pale\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Tan\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Dark\"}]}},\"necklace\":{\"squares\":[{\"label\":\"Gold\",\"hex\":\"#d9a83a\"},{\"label\":\"Silver\",\"hex\":\"#bcc3ca\"},{\"label\":\"Rose gold\",\"hex\":\"#d48b7a\"},{\"label\":\"Black\",\"hex\":\"#2c2c2c\"}],\"values\":{\"necklace\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Silver\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Rose gold\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}],\"necklace_chain\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Silver\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Rose gold\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}]}},\"earrings\":{\"squares\":[{\"label\":\"Gold\",\"hex\":\"#f5d77a\"},{\"label\":\"Silver\",\"hex\":\"#e3e7eb\"},{\"label\":\"Rose gold\",\"hex\":\"#efbcae\"},{\"label\":\"Black\",\"hex\":\"#444444\"}],\"values\":{\"earrings\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Silver\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Rose gold\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}]}},\"shades\":{\"squares\":[{\"label\":\"Black\",\"hex\":\"#2a3240\"},{\"label\":\"Tortoise\",\"hex\":\"#6b3b1c\"},{\"label\":\"Aviator\",\"hex\":\"#c99a2e\"},{\"label\":\"Pink\",\"hex\":\"#e05a96\"},{\"label\":\"White\",\"hex\":\"#eeeeee\"}],\"values\":{\"shades\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Tortoise\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Aviator\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Pink\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"}],\"glasses\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Tortoise\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Aviator\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Pink\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"}]}},\"hairshades\":{\"squares\":[{\"label\":\"Black\",\"hex\":\"#2a3240\"},{\"label\":\"Tortoise\",\"hex\":\"#6b3b1c\"},{\"label\":\"Aviator\",\"hex\":\"#c99a2e\"},{\"label\":\"Pink\",\"hex\":\"#e05a96\"},{\"label\":\"White\",\"hex\":\"#eeeeee\"}],\"values\":{\"hairshades\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Tortoise\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Aviator\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Pink\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"White\"}]}},\"watch\":{\"squares\":[{\"label\":\"Gold\",\"hex\":\"#d9a83a\"},{\"label\":\"Silver\",\"hex\":\"#bcc3ca\"},{\"label\":\"Rose gold\",\"hex\":\"#d48b7a\"},{\"label\":\"Black\",\"hex\":\"#2c2c2c\"}],\"values\":{\"watch\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Silver\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Rose gold\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}],\"watch_right\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Silver\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Rose gold\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}],\"watch_both\":[{\"h\":0,\"s\":0,\"b\":0,\"c\":0},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Silver\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Rose gold\"},{\"h\":0,\"s\":0,\"b\":0,\"c\":0,\"palette\":\"Black\"}]}},\"lanyard\":{\"squares\":[{\"label\":\"Red\",\"hex\":\"#b11313\"},{\"label\":\"Orange\",\"hex\":\"#b15d13\"},{\"label\":\"Yellow\",\"hex\":\"#b19713\"},{\"label\":\"Lime\",\"hex\":\"#6fb113\"},{\"label\":\"Green\",\"hex\":\"#13b12d\"},{\"label\":\"Teal\",\"hex\":\"#13b19c\"},{\"label\":\"Lanyard\",\"hex\":\"#135ab1\"},{\"label\":\"Indigo\",\"hex\":\"#1313b1\"},{\"label\":\"Purple\",\"hex\":\"#6f13b1\"},{\"label\":\"Pink\",\"hex\":\"#b1136f\"}],\"values\":{\"lanyard\":[{\"h\":0,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":28,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":50,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":85,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":130,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":172,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":213,\"s\":78,\"b\":21,\"c\":88,\"colorize\":true},{\"h\":240,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":275,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true},{\"h\":325,\"s\":81,\"b\":0,\"c\":0,\"colorize\":true}]}}}")
}, xn = /* #__PURE__ */ Object.assign({
	"../../../core/src/characters/art/beard/full_beard.png": Ke,
	"../../../core/src/characters/art/beard/goatee.png": qe,
	"../../../core/src/characters/art/beard/long_beard.png": Je,
	"../../../core/src/characters/art/beard/moustache.png": Ye,
	"../../../core/src/characters/art/beard/stubble.png": Xe,
	"../../../core/src/characters/art/body/bust.png": Ze,
	"../../../core/src/characters/art/body/flat.png": Qe,
	"../../../core/src/characters/art/earrings/earrings.png": $e,
	"../../../core/src/characters/art/eyes/closed/iris.both.png": et,
	"../../../core/src/characters/art/eyes/closed/iris.top.png": tt,
	"../../../core/src/characters/art/eyes/closed/lashes.png": nt,
	"../../../core/src/characters/art/eyes/closed/whites.png": rt,
	"../../../core/src/characters/art/eyes/closed-stern/lashes.png": it,
	"../../../core/src/characters/art/eyes/lashes/iris.both.png": at,
	"../../../core/src/characters/art/eyes/lashes/iris.bottom.png": ot,
	"../../../core/src/characters/art/eyes/lashes/iris.top.png": st,
	"../../../core/src/characters/art/eyes/lashes/lashes.png": ct,
	"../../../core/src/characters/art/eyes/lashes/whites.png": lt,
	"../../../core/src/characters/art/eyes/lidded/lashes.png": ut,
	"../../../core/src/characters/art/eyes/plain/iris.both.png": dt,
	"../../../core/src/characters/art/eyes/plain/iris.bottom.png": ft,
	"../../../core/src/characters/art/eyes/plain/iris.top.png": pt,
	"../../../core/src/characters/art/eyes/plain/lashes.png": mt,
	"../../../core/src/characters/art/eyes/plain/whites.png": ht,
	"../../../core/src/characters/art/eyes/stern/lashes.png": gt,
	"../../../core/src/characters/art/full/business_suit.png": _t,
	"../../../core/src/characters/art/full/dress.png": vt,
	"../../../core/src/characters/art/full/fitted_dress.png": yt,
	"../../../core/src/characters/art/full/suit_and_tie.png": bt,
	"../../../core/src/characters/art/hair/bob.png": xt,
	"../../../core/src/characters/art/hair/bowl_cut.png": St,
	"../../../core/src/characters/art/hair/high_ponytail.png": Ct,
	"../../../core/src/characters/art/hair/long.png": wt,
	"../../../core/src/characters/art/hair/long_bangs.png": Tt,
	"../../../core/src/characters/art/hair/long_waves.png": Et,
	"../../../core/src/characters/art/hair/low_ponytail.png": Dt,
	"../../../core/src/characters/art/hair/mop.png": Ot,
	"../../../core/src/characters/art/hair/parted.png": kt,
	"../../../core/src/characters/art/hair/short.png": At,
	"../../../core/src/characters/art/hair/shoulder_length.png": jt,
	"../../../core/src/characters/art/hair/side_swept.png": Mt,
	"../../../core/src/characters/art/hair/slicked_back.png": Nt,
	"../../../core/src/characters/art/hair/spiky.png": Pt,
	"../../../core/src/characters/art/hairshades/hairshades.png": Ft,
	"../../../core/src/characters/art/hat/badge_cap.png": It,
	"../../../core/src/characters/art/hat/flap_cap.png": Lt,
	"../../../core/src/characters/art/hat/plain_cap.png": Rt,
	"../../../core/src/characters/art/jacket/blazer.png": zt,
	"../../../core/src/characters/art/jacket/bomber.png": Bt,
	"../../../core/src/characters/art/jacket/long_coat.png": Vt,
	"../../../core/src/characters/art/jacket/open_shirt.png": Ht,
	"../../../core/src/characters/art/jacket/vest.png": Ut,
	"../../../core/src/characters/art/lanyard/lanyard.png": Wt,
	"../../../core/src/characters/art/necklace/necklace.png": Gt,
	"../../../core/src/characters/art/necklace/necklace_chain.png": Kt,
	"../../../core/src/characters/art/pants/fitted_shorts.png": qt,
	"../../../core/src/characters/art/pants/jeans.png": Jt,
	"../../../core/src/characters/art/pants/long_skirt.png": Yt,
	"../../../core/src/characters/art/pants/low_cut_jeans.png": Xt,
	"../../../core/src/characters/art/pants/short_skirt.png": Zt,
	"../../../core/src/characters/art/pants/shorts.png": Qt,
	"../../../core/src/characters/art/pants/skirt.png": $t,
	"../../../core/src/characters/art/props/paper.png": en,
	"../../../core/src/characters/art/props/reading-glasses.png": tn,
	"../../../core/src/characters/art/shades/glasses.png": nn,
	"../../../core/src/characters/art/shades/shades.png": rn,
	"../../../core/src/characters/art/shoes/boots.png": an,
	"../../../core/src/characters/art/shoes/sneakers.png": on,
	"../../../core/src/characters/art/tie/suit_and_tie.png": sn,
	"../../../core/src/characters/art/top/long_sleeved_shirt.png": cn,
	"../../../core/src/characters/art/top/tank_long.png": ln,
	"../../../core/src/characters/art/top/tank_top.png": un,
	"../../../core/src/characters/art/top/tshirt.png": dn,
	"../../../core/src/characters/art/top/turtleneck.png": fn,
	"../../../core/src/characters/art/under/bust.png": pn,
	"../../../core/src/characters/art/under/flat.png": mn,
	"../../../core/src/characters/art/utop/bust.png": hn,
	"../../../core/src/characters/art/utop/flat.png": gn,
	"../../../core/src/characters/art/watch/watch.png": _n,
	"../../../core/src/characters/art/watch/watch_both.png": vn,
	"../../../core/src/characters/art/watch/watch_right.png": yn
});
async function Sn(e) {
	let t = new Image();
	t.src = e, await t.decode();
	let n = document.createElement("canvas");
	n.width = t.width, n.height = t.height;
	let r = n.getContext("2d", { willReadFrequently: !0 });
	return r.drawImage(t, 0, 0), r.getImageData(0, 0, t.width, t.height);
}
var Cn = null;
function wn() {
	return Cn ??= Promise.all(Object.entries(xn).map(async ([e, t]) => [e.replace(/^(\.\.\/)+core\/src\/characters\/art\//, "").replace(/\.png$/, ""), await Sn(t)])).then((e) => he(ye(bn), new Map(e), Ne)), Cn;
}
// ../core/src/layout/constants.ts
var D = .15, Tn = .3, O = .3, En = .3, Dn = "#ccffcc", On = (e) => `rgba(0, 255, 65, ${e})`, kn = (e) => `rgba(0, 170, 40, ${e})`, An = (e) => `rgba(0, 85, 20, ${e})`, jn = .6, Mn = .5, Nn = [.1, .17], Pn = 1.5, Fn = 3.5, In = 1.5, Ln = [.15, .3], Rn = .5, zn = .001, Bn = .5, k = "#FFFFFF", Vn = .3, Hn = .5, Un = .5, Wn = .25, Gn = [4, 3], Kn = .5, qn = "#808080", Jn = "rgba(0, 127, 212, 0.35)", Yn = "rgba(0, 200, 80, 0.35)", Xn = "rgba(220, 50, 50, 0.35)", Zn = "rgba(255,255,255,0.12)", Qn = "rgba(255,255,255,0.08)", $n = [2, 2], er = "rgba(60, 130, 220, 0.25)", tr = "rgba(60, 130, 220, 0.5)", nr = "rgba(255, 255, 255, 0.06)", rr = "#00ff00", ir = "#ff0000", ar = "#007fd4", or = "#4fb3ff", sr = "rgba(79, 179, 255, 0.10)", cr = "rgba(255, 255, 255, 0.55)", lr = "rgba(255, 255, 255, 0.08)", ur = "rgba(0, 127, 212, 0.12)", dr = .5, fr = "#d14249", pr = "#6030ff", mr = "#e3666c", hr = "#746fff", gr = "#ffffff", _r = "#0a0a14", vr = "#FF00FF", yr = "#3A3A5C", br = {
	h: 0,
	s: 0,
	b: 0,
	c: 0
}, xr = {
	h: 0,
	s: 71,
	b: -32,
	c: 0,
	colorize: !0
}, Sr = {
	h: 34,
	s: 64,
	b: 21,
	c: 0,
	colorize: !0
}, Cr = .25, wr = 1.6, Tr = "#000000", Er = .6, Dr = .2, Or = .1, kr = .3, Ar = -1e9, jr = 2e5, Mr = .15, Nr = .3, Pr = [
	0,
	1,
	0,
	2
], Fr = [
	0,
	1,
	2,
	1
], Ir = .12, Lr = 4e3, Rr = /* @__PURE__ */ new Map();
function zr(e, t, n) {
	let r = Rr.get(e);
	if (r) return r;
	let i = n.colorize ? Vr(t, n) : Jr(t, n);
	return Rr.set(e, i), i;
}
function Br() {
	Rr.clear();
}
function Vr(e, t) {
	let { h: n, s: i, b: a, c: o } = t, s = [];
	for (let t of e) {
		let e = [];
		for (let s of t) {
			if (s === "") {
				e.push("");
				continue;
			}
			let t = r(parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16));
			if (o !== 0) {
				let e = (100 + o) / 100;
				t = .5 + (t - .5) * e;
			}
			a !== 0 && (t += a / 200), t = Math.max(0, Math.min(1, t));
			let c = Hr(s), l = Gr(n, i / 100, t);
			e.push(Ur(l, c));
		}
		s.push(e);
	}
	return s;
}
function Hr(e) {
	return e.length > 7 ? parseInt(e.slice(7, 9), 16) : 255;
}
function Ur(e, t) {
	return t >= 255 ? e : `${e}${t.toString(16).padStart(2, "0").toUpperCase()}`;
}
function Wr(e, t, n) {
	let r = (1 - Math.abs(2 * n - 1)) * t, i = e / 60, a = r * (1 - Math.abs(i % 2 - 1)), o, s, c;
	i < 1 ? [o, s, c] = [
		r,
		a,
		0
	] : i < 2 ? [o, s, c] = [
		a,
		r,
		0
	] : i < 3 ? [o, s, c] = [
		0,
		r,
		a
	] : i < 4 ? [o, s, c] = [
		0,
		a,
		r
	] : i < 5 ? [o, s, c] = [
		a,
		0,
		r
	] : [o, s, c] = [
		r,
		0,
		a
	];
	let l = n - r / 2;
	return [
		Math.round((o + l) * 255),
		Math.round((s + l) * 255),
		Math.round((c + l) * 255)
	];
}
function Gr(e, t, n) {
	let [r, i, a] = Wr(e, t, n);
	return `#${Kr(r).toString(16).padStart(2, "0")}${Kr(i).toString(16).padStart(2, "0")}${Kr(a).toString(16).padStart(2, "0")}`.toUpperCase();
}
function Kr(e) {
	return Math.max(0, Math.min(255, e));
}
function qr(e, t) {
	let { h: n, s: r, b: i, c: a } = t, o = .5;
	a !== 0 && (o = .5 + (o - .5) * ((100 + a) / 100)), i !== 0 && (o += i / 200), o = Math.max(0, Math.min(1, o));
	let s = Gr(n, r / 100, o);
	return e.map((e) => e.map((e) => {
		if (e === "") return "";
		let t = Hr(e);
		return Ur(s, t);
	}));
}
function Jr(e, t) {
	let { h: n, s: r, b: a, c: o } = t, s = [];
	for (let t of e) {
		let e = [];
		for (let s of t) {
			if (s === "") {
				e.push("");
				continue;
			}
			let t = parseInt(s.slice(1, 3), 16), c = parseInt(s.slice(3, 5), 16), l = parseInt(s.slice(5, 7), 16), u = Hr(s), [d, f, p] = i(t, c, l), m = ((d + n) % 360 + 360) % 360, h = Math.max(0, Math.min(1, f + r / 100)), g = p;
			if (o !== 0) {
				let e = (100 + o) / 100;
				g = .5 + (g - .5) * e;
			}
			a !== 0 && (g += a / 200), g = Math.max(0, Math.min(1, g));
			let _ = Gr(m, h, g);
			e.push(Ur(_, u));
		}
		s.push(e);
	}
	return s;
}
var Yr = [
	{
		name: "Byte",
		body: "flat",
		eyeShape: "plain",
		under: "basic",
		hair: "mop",
		pants: "shorts",
		shoes: "boots",
		full: "business_suit",
		colors: {
			hair: {
				h: 29,
				s: 42,
				b: -18,
				c: 6,
				colorize: !0
			},
			shoes: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Black"
			},
			pants: {
				h: 207,
				s: 75,
				b: -19,
				c: -4,
				colorize: !0
			}
		}
	},
	{
		name: "Nova",
		body: "bust",
		eyeShape: "lashes",
		utop: "basic",
		under: "basic",
		hair: "long",
		full: "dress",
		colors: {
			full: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Black"
			},
			hair: {
				h: 28,
				s: 55,
				b: 8,
				c: 15,
				colorize: !0
			}
		}
	},
	{
		name: "Pip",
		body: "flat",
		eyeShape: "plain",
		under: "basic",
		hair: "spiky",
		top: "long_sleeved_shirt",
		pants: "shorts",
		shoes: "boots",
		colors: {
			hair: {
				h: 24,
				s: 54,
				b: -57,
				c: -57,
				colorize: !0
			},
			shoes: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Black"
			},
			top: {
				h: 347,
				s: 0,
				b: 93,
				c: 93,
				colorize: !0
			},
			pants: {
				h: 207,
				s: 75,
				b: -19,
				c: -4,
				colorize: !0
			}
		}
	},
	{
		name: "Echo",
		body: "bust",
		eyeShape: "plain",
		utop: "basic",
		under: "basic",
		hair: "parted",
		top: "long_sleeved_shirt",
		pants: "shorts",
		colors: {
			pants: {
				h: 16,
				s: 17,
				b: 36,
				c: 40,
				colorize: !0
			},
			hair: {
				h: 12,
				s: 12,
				b: 72,
				c: -25,
				colorize: !0
			},
			top: {
				h: 347,
				s: 0,
				b: 93,
				c: 93,
				colorize: !0
			},
			skin: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Tan"
			}
		}
	},
	{
		name: "Dot",
		body: "bust",
		eyeShape: "lashes",
		utop: "basic",
		under: "basic",
		hair: "bob",
		top: "long_sleeved_shirt",
		pants: "shorts",
		colors: {
			top: {
				h: 4,
				s: 55,
				b: 6,
				c: 1,
				colorize: !0
			},
			hair: {
				h: 9,
				s: 5,
				b: -72,
				c: -79,
				colorize: !0
			},
			pants: {
				h: 7,
				s: 2,
				b: -70,
				c: -69,
				colorize: !0
			},
			skin: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Pale"
			}
		}
	},
	{
		name: "Volt",
		body: "flat",
		eyeShape: "plain",
		under: "basic",
		hair: "parted",
		top: "tshirt",
		jacket: "vest",
		pants: "low_cut_jeans",
		shoes: "sneakers",
		colors: {
			top: {
				h: 2,
				s: 75,
				b: -28,
				c: -10,
				colorize: !0
			},
			jacket: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Original"
			},
			hair: {
				h: 9,
				s: 5,
				b: -72,
				c: -79,
				colorize: !0
			},
			shoes: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "White"
			},
			pants: {
				h: 227,
				s: 29,
				b: -34,
				c: -24,
				colorize: !0
			},
			skin: {
				h: 0,
				s: 0,
				b: 0,
				c: 0,
				palette: "Dark"
			}
		}
	}
].map((e, t) => ({
	id: `char-${t}`,
	...e,
	v: 35
})), A = {
	WALL: 0,
	FLOOR_1: 1,
	FLOOR_2: 2,
	FLOOR_3: 3,
	FLOOR_4: 4,
	FLOOR_5: 5,
	FLOOR_6: 6,
	FLOOR_7: 7,
	FLOOR_8: 8,
	FLOOR_9: 9,
	VOID: 255
}, j = {
	DOWN: 0,
	LEFT: 1,
	RIGHT: 2,
	UP: 3
}, M = {
	IDLE: "idle",
	WALK: "walk",
	TYPE: "type"
}, N = {
	IDLE: "idle",
	WALK: "walk",
	FOLLOW: "follow"
}, Xr = {
	name: "bubble-permission",
	description: "Permission bubble: white square with '...' in amber, and a tail pointer (11x13)",
	width: 11,
	height: 13,
	palette: {
		_: "",
		B: "#555566",
		F: "#EEEEFF",
		A: "#CCA700"
	},
	pixels: [
		[
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"A",
			"F",
			"A",
			"F",
			"A",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"B",
			"B",
			"B",
			"_",
			"_",
			"_",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"_",
			"B",
			"_",
			"_",
			"_",
			"_",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_"
		]
	]
}, Zr = {
	name: "bubble-pet",
	description: "Heart bubble: shown when a pet is petted (11x13)",
	width: 11,
	height: 13,
	palette: {
		_: "",
		B: "#555566",
		F: "#EEEEFF",
		H: "#E64566"
	},
	pixels: [
		[
			"_",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"_"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"H",
			"H",
			"F",
			"H",
			"H",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"H",
			"H",
			"H",
			"H",
			"H",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"H",
			"H",
			"H",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"H",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"_",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"B",
			"B",
			"B",
			"_",
			"_",
			"_",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"_",
			"B",
			"_",
			"_",
			"_",
			"_",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_"
		]
	]
}, Qr = {
	name: "bubble-waiting",
	description: "Waiting bubble: white square with green checkmark, and a tail pointer (11x13)",
	width: 11,
	height: 13,
	palette: {
		_: "",
		B: "#555566",
		F: "#EEEEFF",
		G: "#44BB66"
	},
	pixels: [
		[
			"_",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"_"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"G",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"G",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"G",
			"F",
			"F",
			"G",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"G",
			"G",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"B",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"F",
			"B"
		],
		[
			"_",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"B",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"B",
			"B",
			"B",
			"_",
			"_",
			"_",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"_",
			"B",
			"_",
			"_",
			"_",
			"_",
			"_"
		],
		[
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_",
			"_"
		]
	]
};
// src/office/sprites/spriteData.ts
function $r(e) {
	return e.pixels.map((t) => t.map((t) => e.palette[t] ?? t));
}
$r(Xr), $r(Qr);
var ei = $r(Zr), P = null, ti = null;
function ni(e, t = null) {
	P = e, ti = t, F.clear(), ii++;
	for (let e of ai) e();
}
function ri() {
	return P ? P.length : Yr.length;
}
var ii = 0, ai = /* @__PURE__ */ new Set();
function oi(e) {
	return e.map((e) => [...e].reverse());
}
var F = /* @__PURE__ */ new Map();
function si(e, t) {
	let n = [];
	for (let r = 0; r < t; r++) n.push(Array(e).fill(""));
	return n;
}
function ci(e, t = 0, n = !1) {
	let r = `${e}:${t}:${+!!n}`, i = F.get(r);
	if (i) return i;
	let a;
	if (P) {
		let i = e % P.length, s = t || n ? ti?.(i, t, n) : null;
		if (!s && n) return a = ci(e, t), F.set(r, a), a;
		let c = s ?? P[i], l = c.down, u = c.up, d = c.right, f = oi, p = (e, t) => t.map((t) => e[t]), m = (e) => e.map((e) => f(d[e])), { walk: h, type: g, read: _ } = o;
		a = {
			walk: {
				[j.DOWN]: p(l, h),
				[j.UP]: p(u, h),
				[j.RIGHT]: p(d, h),
				[j.LEFT]: m(h)
			},
			typing: {
				[j.DOWN]: p(l, g),
				[j.UP]: p(u, g),
				[j.RIGHT]: p(d, g),
				[j.LEFT]: m(g)
			},
			reading: {
				[j.DOWN]: p(l, _),
				[j.UP]: p(u, _),
				[j.RIGHT]: p(d, _),
				[j.LEFT]: m(_)
			},
			seated: {
				[j.DOWN]: l[7],
				[j.UP]: u[7],
				[j.RIGHT]: d[7],
				[j.LEFT]: f(d[7])
			}
		};
	} else {
		let e = si(16, 32), t = [
			e,
			e,
			e,
			e
		], n = [e, e];
		a = {
			walk: {
				[j.DOWN]: t,
				[j.UP]: t,
				[j.RIGHT]: t,
				[j.LEFT]: t
			},
			typing: {
				[j.DOWN]: n,
				[j.UP]: n,
				[j.RIGHT]: n,
				[j.LEFT]: n
			},
			reading: {
				[j.DOWN]: n,
				[j.UP]: n,
				[j.RIGHT]: n,
				[j.LEFT]: n
			},
			seated: {
				[j.DOWN]: e,
				[j.UP]: e,
				[j.RIGHT]: e,
				[j.LEFT]: e
			}
		};
	}
	return F.set(r, a), a;
}
// src/characters/officeSprites.ts
function li(e) {
	return l(e, u);
}
var ui = new Set(o.read), di = /* @__PURE__ */ new WeakMap(), fi = [], I = null, L = null, pi = !1;
function R(e) {
	let t = di.get(e);
	return t || (t = li(e), di.set(e, t)), t;
}
function mi(e, t) {
	let n = (e, t) => e.map((e, n) => ui.has(n) ? t[n] : e);
	return {
		down: n(e.down, t.down),
		up: n(e.up, t.up),
		right: n(e.right, t.right)
	};
}
function hi(e, t) {
	let n = {
		h: ie(t),
		s: 0,
		b: 0,
		c: 0
	}, r = (e) => e.map((e) => Jr(e, n));
	return {
		down: r(e.down),
		up: r(e.up),
		right: r(e.right)
	};
}
function gi(e, t, n) {
	if (!Ae(t, !1)) return null;
	let r = R(e.sheet({
		...n,
		blink: !0
	}));
	return Ae(t, !0) ? r : mi(r, R(e.sheet(n)));
}
function _i() {
	if (L = null, !I) return;
	let { renderer: e, profiles: t } = I.getState();
	e && t.length && (ni([...t.map((t) => R(e.sheet(t))), ...fi], (n, r, i) => {
		let a = t[n];
		if (a) {
			let t = r ? re(a, r) : a;
			return i ? gi(e, a, t) : R(e.sheet(t));
		}
		let o = i ? null : fi[n - t.length];
		return o ? hi(o, r) : null;
	}), pi = !0);
}
function vi(e) {
	L ||= setTimeout(_i, e);
}
function yi(e) {
	I = e;
	let { renderer: t, profiles: n } = e.getState();
	_i();
	let r = e.subscribe(() => {
		let r = e.getState();
		(r.renderer !== t || r.profiles !== n) && ({renderer: t, profiles: n} = r, vi(pi ? 150 : 0));
	});
	return () => {
		r(), L && clearTimeout(L), L = null, I === e && (I = null);
	};
}
// src/office/engine/gameLoop.ts
function bi(e, t) {
	let n = e.getContext("2d");
	n.imageSmoothingEnabled = !1;
	let r = 0, i = 0, a = !1, o = (e) => {
		if (a) return;
		let s = r === 0 ? 0 : Math.min((e - r) / 1e3, Or);
		r = e, t.update(s), n.imageSmoothingEnabled = !1, t.render(n), i = requestAnimationFrame(o);
	};
	return i = requestAnimationFrame(o), {
		stop: () => {
			a = !0, cancelAnimationFrame(i);
		},
		redraw: () => {
			a || (n.imageSmoothingEnabled = !1, t.render(n));
		}
	};
}
// ../core/src/layout/tileMap.ts
function z(e, t, n, r) {
	let i = n.length, a = i > 0 ? n[0].length : 0;
	if (t < 0 || t >= i || e < 0 || e >= a) return !1;
	let o = n[t][e];
	return !(o === A.WALL || o === A.VOID || r.has(`${e},${t}`));
}
function xi(e, t) {
	let n = e.length, r = n > 0 ? e[0].length : 0, i = [];
	for (let a = 0; a < n; a++) for (let n = 0; n < r; n++) z(n, a, e, t) && i.push({
		col: n,
		row: a
	});
	return i;
}
function B(e, t, n, r, i, a) {
	if (e === n && t === r) return [];
	let o = (e, t) => `${e},${t}`, s = o(e, t), c = o(n, r);
	if (!z(n, r, i, a)) return [];
	let l = /* @__PURE__ */ new Set();
	l.add(s);
	let u = /* @__PURE__ */ new Map(), d = [{
		col: e,
		row: t
	}], f = [
		{
			dc: 0,
			dr: -1
		},
		{
			dc: 0,
			dr: 1
		},
		{
			dc: -1,
			dr: 0
		},
		{
			dc: 1,
			dr: 0
		}
	];
	for (; d.length > 0;) {
		let e = d.shift(), t = o(e.col, e.row);
		if (t === c) {
			let e = [], t = c;
			for (; t !== s;) {
				let [n, r] = t.split(",").map(Number);
				e.unshift({
					col: n,
					row: r
				}), t = u.get(t);
			}
			return e;
		}
		for (let n of f) {
			let r = e.col + n.dc, s = e.row + n.dr, c = o(r, s);
			l.has(c) || z(r, s, i, a) && (l.add(c), u.set(c, t), d.push({
				col: r,
				row: s
			}));
		}
	}
	return [];
}
function Si(e, t, n) {
	let r = (e) => `${e.col},${e.row}`, i = /* @__PURE__ */ new Map([[r(e), 0]]), a = [e];
	for (let e = 0; e < a.length; e++) {
		let o = a[e], s = i.get(r(o));
		for (let [e, c] of Ci) {
			let l = {
				col: o.col + e,
				row: o.row + c
			}, u = r(l);
			i.has(u) || z(l.col, l.row, t, n) && (i.set(u, s + 1), a.push(l));
		}
	}
	return i;
}
var Ci = [
	[0, -1],
	[0, 1],
	[-1, 0],
	[1, 0]
], wi = {
	up: j.UP,
	down: j.DOWN,
	left: j.LEFT,
	right: j.RIGHT
};
function Ti(e) {
	return wi[e];
}
function Ei(e, t, n) {
	if (t.length === 0) return null;
	let r = new Set(t.map(ji)), i = n.from ? Si(n.from, e.tileMap, e.blockedTiles) : null, a = e.tileMap.length, o = a > 0 ? e.tileMap[0].length : 0, s = null;
	for (let c = 0; c < a; c++) for (let a = 0; a < o; a++) {
		let o = {
			col: a,
			row: c
		}, l = ji(o);
		if (r.has(l) || n.taken?.has(l) || !z(a, c, e.tileMap, e.blockedTiles)) continue;
		let u = ki(t, o);
		if (u.distance > 3) continue;
		let d = i ? i.get(l) : 0;
		if (d === void 0) continue;
		let f = Ai(o, u.tile), p = [
			u.distance,
			d,
			Di.indexOf(f)
		];
		(!s || Oi(p, s.score)) && (s = {
			spot: {
				col: a,
				row: c,
				facing: f
			},
			score: p
		});
	}
	return s?.spot ?? null;
}
var Di = [
	"up",
	"left",
	"right",
	"down"
];
function Oi(e, t) {
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return e[n] < t[n];
	return !1;
}
function ki(e, t) {
	let n = e[0], r = Infinity;
	for (let i of e) {
		let e = Math.abs(i.col - t.col) + Math.abs(i.row - t.row);
		e < r && (n = i, r = e);
	}
	return {
		tile: n,
		distance: r
	};
}
function Ai(e, t) {
	let n = t.col - e.col, r = t.row - e.row;
	return Math.abs(r) >= Math.abs(n) ? r < 0 ? "up" : "down" : n < 0 ? "left" : "right";
}
function ji(e) {
	return `${e.col},${e.row}`;
}
function Mi() {
	return {
		entries: /* @__PURE__ */ new Map(),
		visible: [],
		categories: [],
		rotationGroups: /* @__PURE__ */ new Map(),
		stateGroups: /* @__PURE__ */ new Map(),
		offToOn: /* @__PURE__ */ new Map(),
		stateVariants: /* @__PURE__ */ new Map(),
		animationGroups: /* @__PURE__ */ new Map()
	};
}
function Ni(e) {
	return {
		type: e.id,
		label: e.label,
		footprintW: e.footprintW,
		footprintH: e.footprintH,
		isDesk: e.isDesk,
		category: e.category,
		...e.orientation ? { orientation: e.orientation } : {},
		...e.canPlaceOnSurfaces ? { canPlaceOnSurfaces: !0 } : {},
		...e.backgroundTiles ? { backgroundTiles: e.backgroundTiles } : {},
		...e.canPlaceOnWalls ? { canPlaceOnWalls: !0 } : {},
		...e.mirrorSide ? { mirrorSide: !0 } : {},
		...e.interactive ? { interactive: e.interactive } : {}
	};
}
function Pi(e, t = (e) => e) {
	let n = e.map((e) => t(Ni(e), e)).filter((e) => e !== null);
	for (let t of e) if (t.mirrorSide && t.orientation === "side") {
		let e = n.find((e) => e.type === t.id);
		e && n.push({
			...e,
			type: `${t.id}:left`,
			orientation: "left",
			mirrorSide: !0
		});
	}
	if (n.length === 0) return null;
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
	for (let t of e) if (t.groupId && t.orientation) {
		if (t.state && t.state !== "off") continue;
		let e = s.get(t.groupId);
		e || (e = /* @__PURE__ */ new Map(), s.set(t.groupId, e)), t.orientation === "side" ? (e.set("right", t.id), t.mirrorSide && e.set("left", `${t.id}:left`)) : e.set(t.orientation, t.id);
	}
	let c = /* @__PURE__ */ new Map();
	for (let t of e) t.groupId && t.rotationScheme && c.set(t.groupId, t.rotationScheme);
	let l = /* @__PURE__ */ new Set(), u = [
		"front",
		"right",
		"back",
		"left"
	];
	for (let [e, t] of s) {
		if (t.size < 2) continue;
		let n = c.get(e), i = u;
		n === "2-way" && (i = ["front", "right"]);
		let a = i.filter((e) => t.has(e));
		if (a.length < 2) continue;
		let o = {};
		for (let e of a) o[e] = t.get(e);
		let s = {
			orientations: a,
			members: o
		}, d = /* @__PURE__ */ new Set();
		for (let e of Object.values(o)) d.has(e) || (r.set(e, s), d.add(e));
		for (let [e, t] of Object.entries(o)) e !== "front" && l.add(t);
	}
	let d = /* @__PURE__ */ new Map();
	for (let t of e) if (t.groupId && t.state) {
		let e = `${t.groupId}|${t.orientation || ""}`, n = d.get(e);
		if (n || (n = /* @__PURE__ */ new Map(), d.set(e, n)), t.animationGroup && t.frame !== void 0 && t.frame > 0) continue;
		n.set(t.state, t.id);
	}
	let f = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!t.groupId || !t.state) continue;
		let e = d.get(`${t.groupId}|${t.orientation || ""}`);
		e && f.set(t.id, e);
	}
	for (let e of d.values()) {
		let t = e.get("on"), n = e.get("off");
		t && n && (i.set(t, n), i.set(n, t), a.set(n, t));
	}
	for (let t of e) if (t.groupId && t.orientation && t.state === "on") {
		if (t.animationGroup && t.frame !== void 0 && t.frame > 0) continue;
		let e = i.get(t.id);
		if (e) {
			let t = r.get(e);
			if (t) {
				let e = {};
				for (let n of t.orientations) {
					let r = t.members[n];
					e[n] = i.get(r) ?? r;
				}
				let n = {
					orientations: t.orientations,
					members: e
				};
				for (let t of Object.values(e)) r.has(t) || r.set(t, n);
			}
		}
	}
	let p = /* @__PURE__ */ new Map();
	for (let t of e) if (t.animationGroup && t.frame !== void 0) {
		let e = p.get(t.animationGroup);
		e || (e = [], p.set(t.animationGroup, e)), e.push({
			id: t.id,
			frame: t.frame
		});
	}
	for (let [e, t] of p) t.sort((e, t) => e.frame - t.frame), o.set(e, t.map((e) => e.id));
	let m = /* @__PURE__ */ new Set();
	for (let t of e) t.state === "on" && m.add(t.id);
	let h = n.filter((e) => !l.has(e.type) && !m.has(e.type));
	for (let e of h) (r.has(e.type) || i.has(e.type)) && (e.label = e.label.replace(/ - Front - Off$/, "").replace(/ - Front$/, "").replace(/ - Off$/, ""));
	let g = /* @__PURE__ */ new Map();
	for (let e of n) g.has(e.type) || g.set(e.type, e);
	return {
		entries: g,
		visible: h,
		categories: Array.from(new Set(h.map((e) => e.category))).filter((e) => !!e).sort(),
		rotationGroups: r,
		stateGroups: i,
		offToOn: a,
		stateVariants: f,
		animationGroups: o
	};
}
function V(e, t) {
	return e.entries.get(t);
}
function Fi(e, t) {
	let n = V(e, t.type);
	if (!n) return [];
	let r = [];
	for (let e = 0; e < n.footprintH; e++) for (let i = 0; i < n.footprintW; i++) r.push({
		col: t.col + i,
		row: t.row + e
	});
	return r;
}
function Ii(e, t, n) {
	return e.stateVariants.get(t)?.get(n) ?? null;
}
function Li(e, t) {
	for (let n of e.animationGroups.values()) if (n.includes(t)) return n;
	return null;
}
function Ri(e, t) {
	let n = e.rotationGroups.get(t);
	if (n) {
		for (let [e, r] of Object.entries(n.members)) if (r === t) return e;
	}
}
// ../core/src/layout/workstations.ts
var zi = {
	front: j.UP,
	back: j.DOWN,
	side: j.RIGHT,
	right: j.RIGHT,
	left: j.LEFT
};
function Bi(e) {
	return e === j.RIGHT ? {
		dCol: 1,
		dRow: 0
	} : e === j.LEFT ? {
		dCol: -1,
		dRow: 0
	} : e === j.DOWN ? {
		dCol: 0,
		dRow: 1
	} : {
		dCol: 0,
		dRow: -1
	};
}
var H = (e, t) => `${e},${t}`;
function Vi(e) {
	let { dCol: t, dRow: n } = Bi(e.facingDir), r = /* @__PURE__ */ new Map();
	for (let i = 1; i <= 3; i++) r.set(H(e.seatCol + t * i, e.seatRow + n * i), i * 2);
	for (let i = 1; i <= 2; i++) {
		let a = e.seatCol + t * i, o = e.seatRow + n * i;
		for (let e of [-1, 1]) {
			let n = t === 0 ? H(a + e, o) : H(a, o + e);
			r.has(n) || r.set(n, i * 2 + 1);
		}
	}
	return r;
}
function Hi(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let t of n) {
		let n = V(e, t.type);
		if (n) {
			if (n.isDesk) for (let e = 0; e < n.footprintH; e++) for (let i = 0; i < n.footprintW; i++) r.add(H(t.col + i, t.row + e));
			n.interactive?.agentUse === "workstation" && i.push({
				item: t,
				entry: n
			});
		}
	}
	let a = [];
	for (let [e, n] of t) {
		let { dCol: t, dRow: o } = Bi(n.facingDir);
		if (!r.has(H(n.seatCol + t, n.seatRow + o))) continue;
		let s = Vi(n);
		for (let { item: t, entry: o } of i) {
			let i = o.orientation ? zi[o.orientation] : void 0;
			if (i !== void 0 && i !== n.facingDir) continue;
			let c = Infinity;
			for (let e = 0; e < o.footprintH; e++) for (let n = 0; n < o.footprintW; n++) {
				let i = H(t.col + n, t.row + e), a = s.get(i);
				a !== void 0 && a < c && r.has(i) && (c = a);
			}
			c !== Infinity && a.push({
				seatUid: e,
				itemUid: t.uid,
				score: c
			});
		}
	}
	a.sort((e, t) => e.score - t.score || e.seatUid.localeCompare(t.seatUid) || e.itemUid.localeCompare(t.itemUid));
	let o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
	for (let e of a) o.has(e.seatUid) || s.has(e.itemUid) || (o.set(e.seatUid, e.itemUid), s.add(e.itemUid));
	return o;
}
// ../core/src/directoryCharacters.ts
function Ui(e, t, n, r, i = Math.random) {
	let a = e.filter((e) => e < n && !r.has(e));
	if (a.length !== 0) return t === "priority" ? a[0] : a[Math.floor(i() * a.length)];
}
// ../core/src/paletteUtils.ts
function Wi(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of t) r.palette === e && n.add(r.repeat ?? 0);
	let r = 0;
	for (; n.has(r);) r++;
	return r;
}
function Gi(e, t, n = Math.random, r = /* @__PURE__ */ new Set()) {
	let i = Array(e).fill(0);
	for (let n of t) n.palette !== void 0 && n.palette < e && i[n.palette]++;
	let a = Math.min(...i), o = [];
	for (let t = 0; t < e; t++) i[t] === a && o.push(t);
	let s = o.filter((e) => !r.has(e)), c = s.length > 0 ? s : o;
	return c[Math.floor(n() * c.length)];
}
function Ki(e, t) {
	if (typeof e == "number" && Number.isInteger(e)) return e >= 0 && e < t ? e : void 0;
}
function qi(e) {
	let { paletteCount: t, worn: n, directory: r, random: i = Math.random } = e, a = /* @__PURE__ */ new Set();
	for (let e of n) e.palette !== void 0 && a.add(e.palette);
	let o = Ki(e.picked, t) ?? Ui(r?.characters ?? [], r?.characterOrder ?? "priority", t, a, i) ?? Gi(t, n, i, e.reserved);
	return {
		palette: o,
		repeat: Wi(o, n)
	};
}
// ../node_modules/react/cjs/react.production.js
var Ji = /* @__PURE__ */ e(((e) => {
	var t = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, n = Object.assign, r = {};
	function i(e, n, i) {
		this.props = e, this.context = n, this.refs = r, this.updater = i || t;
	}
	i.prototype.isReactComponent = {}, i.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, i.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function a() {}
	a.prototype = i.prototype;
	function o(e, n, i) {
		this.props = e, this.context = n, this.refs = r, this.updater = i || t;
	}
	var s = o.prototype = new a();
	s.constructor = o, n(s, i.prototype), s.isPureReactComponent = !0, Array.isArray;
}));
(/* @__PURE__ */ e(((e, t) => {
	t.exports = Ji();
})))();
function Yi(e, t) {
	return !Number.isFinite(e) || e < 0 || !(t > 0) ? null : Math.min(1, e / t);
}
// src/office/layout/furnitureCatalog.ts
var Xi = Mi(), Zi = 0, Qi = /* @__PURE__ */ new Set();
function $i() {
	return Xi;
}
function U(e) {
	return ((...t) => e($i(), ...t));
}
function ea(e) {
	if (!e?.catalog || !e?.sprites) return !1;
	let t = Pi(e.catalog, (t, n) => {
		let r = e.sprites[n.id];
		return r ? {
			...t,
			sprite: r
		} : (console.warn(`No sprite data for asset ${n.id}`), null);
	});
	if (!t) return !1;
	Xi = t, Zi++;
	for (let e of Qi) e();
	let n = new Set(Array.from(t.rotationGroups.values())).size;
	return console.log(`✓ Built dynamic catalog with ${t.entries.size} assets (${t.visible.length} visible, ${n} rotation groups, ${t.stateGroups.size / 2} state pairs, ${t.animationGroups.size} animation groups)`), !0;
}
function W(e) {
	return V(Xi, e);
}
var ta = U(Ii), na = U(Li), ra = U(Ri);
// ../core/src/layout/layoutSerializer.ts
function G(e) {
	let t = [];
	for (let n = 0; n < e.rows; n++) {
		let r = [];
		for (let t = 0; t < e.cols; t++) r.push(e.tiles[n * e.cols + t]);
		t.push(r);
	}
	return t;
}
function ia(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let i of t) {
		let t = V(e, i.type);
		if (!t) continue;
		let a = t.backgroundTiles || 0;
		for (let e = 0; e < t.footprintH; e++) if (!(e < a)) for (let a = 0; a < t.footprintW; a++) {
			let t = `${i.col + a},${i.row + e}`;
			n && n.has(t) || r.add(t);
		}
	}
	return r;
}
function aa(e) {
	switch (e) {
		case "front": return j.DOWN;
		case "back": return j.UP;
		case "left": return j.LEFT;
		case "right":
		case "side": return j.RIGHT;
		default: return j.DOWN;
	}
}
function oa(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	for (let n of t) {
		let t = V(e, n.type);
		if (t && t.isDesk) for (let e = 0; e < t.footprintH; e++) for (let i = 0; i < t.footprintW; i++) r.add(`${n.col + i},${n.row + e}`);
	}
	let i = [
		{
			dc: 0,
			dr: -1,
			facing: j.UP
		},
		{
			dc: 0,
			dr: 1,
			facing: j.DOWN
		},
		{
			dc: -1,
			dr: 0,
			facing: j.LEFT
		},
		{
			dc: 1,
			dr: 0,
			facing: j.RIGHT
		}
	];
	for (let a of t) {
		let t = V(e, a.type);
		if (!t || t.category !== "chairs") continue;
		let o = 0, s = t.backgroundTiles ?? 0;
		for (let e = s; e < t.footprintH; e++) for (let s = 0; s < t.footprintW; s++) {
			let c = a.col + s, l = a.row + e, u = j.DOWN;
			if (t.orientation) u = aa(t.orientation);
			else for (let e of i) if (r.has(`${c + e.dc},${l + e.dr}`)) {
				u = e.facing;
				break;
			}
			let d = o === 0 ? a.uid : `${a.uid}:${o}`;
			n.set(d, {
				uid: d,
				seatCol: c,
				seatRow: l,
				facingDir: u,
				assigned: !1
			}), o++;
		}
	}
	return n;
}
var sa = {
	h: 35,
	s: 30,
	b: 15,
	c: 0
}, ca = {
	h: 25,
	s: 45,
	b: 5,
	c: 10
};
function la() {
	let e = A.WALL, t = A.FLOOR_1, n = A.FLOOR_2, r = [], i = [];
	for (let a = 0; a < 11; a++) for (let o = 0; o < 20; o++) a === 0 || a === 10 || o === 0 || o === 19 ? (r.push(e), i.push(null)) : o < 10 ? (r.push(t), i.push(sa)) : (r.push(n), i.push(ca));
	return {
		version: 1,
		cols: 20,
		rows: 11,
		tiles: r,
		tileColors: i,
		furniture: []
	};
}
// src/office/layout/layoutSerializer.ts
function ua(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = W(n.type);
		if (!e || !e.isDesk) continue;
		let r = n.row * 16 + e.sprite.length;
		for (let i = 0; i < e.footprintH; i++) for (let a = 0; a < e.footprintW; a++) {
			let e = `${n.col + a},${n.row + i}`, o = t.get(e);
			(o === void 0 || r > o) && t.set(e, r);
		}
	}
	let n = [];
	for (let r of e) {
		let e = W(r.type);
		if (!e) continue;
		let i = r.col * 16, a = r.row * 16, o = a + e.sprite.length;
		if (e.category === "chairs" && (o = e.orientation === "back" ? (r.row + e.footprintH) * 16 + 1 : (r.row + 1) * 16), e.canPlaceOnSurfaces) for (let n = 0; n < e.footprintH; n++) for (let i = 0; i < e.footprintW; i++) {
			let e = t.get(`${r.col + i},${r.row + n}`);
			e !== void 0 && e + .5 > o && (o = e + .5);
		}
		let s = e.sprite;
		if (r.color) {
			let { h: t, s: n, b: i, c: a } = r.color;
			s = zr(`furn-${r.type}-${t}-${n}-${i}-${a}-${+!!r.color.colorize}`, e.sprite, r.color);
		}
		let c = !1;
		e.mirrorSide && ra(r.type) === "left" && (c = !0), n.push({
			sprite: s,
			x: i,
			y: a,
			zY: o,
			uid: r.uid,
			...c ? { mirrored: !0 } : {}
		});
	}
	return n;
}
var da = U(ia), fa = U(oa), pa = null, ma = [];
function ha(e) {
	return null;
}
function ga() {
	return pa?.length ?? 0;
}
function _a(e) {
	return ma[e] ?? `Pet ${e + 1}`;
}
// src/office/engine/blink.ts
var va = ([e, t], n) => e + n() * (t - e);
function ya(e, t = Math.random) {
	let n = -Math.log(1 - t()) * Fn, r = Math.min(Pn + n, 11);
	return e ? r * In : r;
}
function ba(e = Math.random) {
	return {
		blinkIn: e() * ya(!1, e),
		blinkShut: 0
	};
}
function xa(e, t, n, r = Math.random) {
	return e.blinkShut > 0 ? (e.blinkShut = Math.max(0, e.blinkShut - t), e.blinkShut > 0) : (e.blinkIn -= t, e.blinkIn > 0 ? !1 : (e.blinkShut = va(Nn, r), e.blinkIn = r() < .15 ? va(Ln, r) : ya(n, r), !0));
}
function Sa(e, t, n, r) {
	let i = V(e, t.type);
	return i ? n >= t.col && n < t.col + i.footprintW && r >= t.row && r < t.row + i.footprintH : !1;
}
function Ca(e, t, n, r) {
	let i;
	for (let a of t.furniture) Sa(e, a, n, r) && (!i || V(e, a.type)?.canPlaceOnSurfaces) && (i = a);
	return i;
}
function wa(e, t) {
	return e.wallSets?.[t] ?? 0;
}
// src/office/engine/matrixEffectState.ts
function Ta() {
	let e = [];
	for (let t = 0; t < 16; t++) e.push(Math.random());
	return e;
}
function K(e, t) {
	e.matrixEffect = t, e.matrixEffectTimer = 0, e.matrixEffectSeeds = Ta();
}
function Ea(e, t) {
	return e.matrixEffect ? e.spawnHeld || (e.matrixEffectTimer += t, e.matrixEffectTimer < .3) ? "running" : e.matrixEffect === "despawn" ? "despawned" : (e.matrixEffect = null, e.matrixEffectTimer = 0, e.matrixEffectSeeds = [], "spawned") : "none";
}
// src/office/engine/buildout.ts
function Da(e, t, n, r = {
	col: 0,
	row: 0
}) {
	if (e.cols === t && e.rows === n && r.col === 0 && r.row === 0) return e;
	let i = t * n, a = Array(i).fill(A.VOID), o = Array(i).fill(null), s = Array(i).fill(null), c = Array(i).fill(null);
	for (let i = 0; i < n; i++) for (let n = 0; n < t; n++) {
		let l = n - r.col, u = i - r.row;
		if (l < 0 || u < 0 || l >= e.cols || u >= e.rows) continue;
		let d = u * e.cols + l, f = i * t + n;
		a[f] = e.tiles[d] ?? A.VOID, o[f] = e.tileColors?.[d] ?? null, s[f] = e.wallSets?.[d] ?? null, c[f] = e.carpetTiles?.[d] ?? null;
	}
	return {
		...e,
		cols: t,
		rows: n,
		tiles: a,
		tileColors: o,
		wallSets: s,
		carpetTiles: c,
		furniture: e.furniture.map((e) => ({
			...e,
			col: e.col + r.col,
			row: e.row + r.row
		}))
	};
}
var Oa = (e, t) => JSON.stringify(e ?? null) === JSON.stringify(t ?? null);
function ka(e, t, n) {
	let r = e.tiles[n];
	return r === t.tiles[n] ? r === A.VOID ? !0 : !Oa(e.tileColors?.[n], t.tileColors?.[n]) || !Oa(e.carpetTiles?.[n], t.carpetTiles?.[n]) ? !1 : r !== A.WALL || wa(e, n) === wa(t, n) : !1;
}
var Aa = (e, t) => e.type === t.type && e.col === t.col && e.row === t.row && Oa(e.color, t.color);
function ja(e, t, n, r = {}) {
	let i = Da(e, t.cols, t.rows, r.shift), a = (e, t) => Math.hypot(e - n.col, t - n.row), o = (e) => {
		let t = r.footprint?.(e.type) ?? {
			w: 1,
			h: 1
		};
		return a(e.col + (t.w - 1) / 2, e.row + (t.h - 1) / 2);
	}, s = [];
	for (let e = 0; e < t.tiles.length; e++) {
		if (ka(i, t, e)) continue;
		let n = i.tiles[e], r = t.tiles[e], o = n === A.WALL && r !== A.WALL ? "wall" : n !== A.VOID && n !== A.WALL && r === A.VOID ? "floor" : null;
		s.push({
			d: a(e % t.cols, Math.floor(e / t.cols)),
			kind: "tile",
			index: e,
			removal: o
		});
	}
	let c = new Map(i.furniture.map((e) => [e.uid, e])), l = new Map(t.furniture.map((e) => [e.uid, e]));
	for (let e of i.furniture) l.has(e.uid) || s.push({
		d: o(e),
		kind: "remove",
		item: e
	});
	for (let e of t.furniture) {
		let t = c.get(e.uid);
		t ? Aa(t, e) || s.push({
			d: o(e),
			kind: "replace",
			uid: e.uid,
			item: t
		}) : s.push({
			d: o(e),
			kind: "add",
			uid: e.uid
		});
	}
	if (s.length === 0) return null;
	s.sort((e, t) => e.d - t.d);
	let u = 2 - (s.some((e) => e.kind === "tile" ? e.removal : e.kind !== "add") ? O : 0), d = s.length > 1 ? Math.min(Ir, u / (s.length - 1)) : 0, f = {
		origin: { ...n },
		before: i,
		after: t,
		tiles: [],
		added: [],
		removed: [],
		times: [],
		duration: 0
	};
	return s.forEach((e, n) => {
		let r = n * d;
		f.times.push(r);
		let i = r;
		e.kind === "tile" ? (f.tiles.push({
			index: e.index,
			at: r
		}), e.removal && (f.removed.push({
			kind: e.removal,
			col: e.index % t.cols,
			row: Math.floor(e.index / t.cols),
			at: r,
			seeds: Ta()
		}), i += O)) : (e.kind !== "remove" && f.added.push({
			uid: e.uid,
			at: r
		}), e.kind !== "add" && (f.removed.push({
			kind: "furniture",
			item: e.item,
			at: r,
			seeds: Ta()
		}), i += O)), f.duration = Math.max(f.duration, i);
	}), f;
}
function Ma(e, t) {
	let n = 0;
	for (; n < e.times.length && e.times[n] <= t;) n++;
	return n;
}
function Na(e, t) {
	let { before: n, after: r } = e, i = r.tiles.length, a = (e, t) => e ? [...e] : t ? Array(i).fill(null) : void 0, o = [...r.tiles], s = a(r.tileColors, n.tileColors), c = a(r.wallSets, n.wallSets), l = a(r.carpetTiles, n.carpetTiles);
	for (let { index: r, at: i } of e.tiles) i <= t || (o[r] = n.tiles[r], s && (s[r] = n.tileColors?.[r] ?? null), c && (c[r] = n.wallSets?.[r] ?? null), l && (l[r] = n.carpetTiles?.[r] ?? null));
	let u = new Set(e.added.filter((e) => e.at > t).map((e) => e.uid)), d = r.furniture.filter((e) => !u.has(e.uid));
	for (let n of e.removed) n.at > t && n.kind === "furniture" && d.push(n.item);
	return {
		layout: {
			...r,
			tiles: o,
			tileColors: s,
			wallSets: c,
			carpetTiles: l,
			furniture: d
		},
		dissolving: Pa(e, t)
	};
}
function Pa(e, t) {
	let n = [];
	for (let r of e.removed) r.at <= t && t < r.at + .3 && n.push({
		...r,
		timer: t - r.at
	});
	return n;
}
// src/office/engine/buildoutPlayer.ts
var Fa = class {
	playing = null;
	start(e, t, n, r) {
		let i = ja(e, t, n, {
			shift: r,
			footprint: (e) => {
				let t = W(e);
				return t ? {
					w: t.footprintW,
					h: t.footprintH
				} : null;
			}
		});
		if (!i) return null;
		let a = Na(i, 0);
		return this.playing = {
			plan: i,
			elapsed: 0,
			started: Ma(i, 0),
			frame: a,
			tileMap: G(a.layout),
			beforeTileMap: G(i.before)
		}, i;
	}
	stop() {
		this.playing = null;
	}
	get isPlaying() {
		return this.playing !== null;
	}
	advance(e) {
		let t = this.playing;
		if (!t) return !1;
		if (t.elapsed += e, t.elapsed >= t.plan.duration) return this.playing = null, !0;
		let n = Ma(t.plan, t.elapsed), r = n !== t.started;
		return t.started = n, r ? (t.frame = Na(t.plan, t.elapsed), t.tileMap = G(t.frame.layout)) : t.frame = {
			...t.frame,
			dissolving: Pa(t.plan, t.elapsed)
		}, r;
	}
	layout() {
		return this.playing?.frame.layout ?? null;
	}
	tileMap() {
		return this.playing?.tileMap ?? null;
	}
	render() {
		let e = this.playing;
		return e ? {
			dissolving: e.frame.dissolving,
			before: e.plan.before,
			beforeTileMap: e.beforeTileMap
		} : null;
	}
}, Ia = {
	readingTools: /* @__PURE__ */ new Set(),
	subagentToolNames: /* @__PURE__ */ new Set()
};
function La(e) {
	return typeof e == "string" && Ia.readingTools.has(e);
}
// src/office/engine/characters.ts
function Ra(e) {
	return e ? La(e) : !1;
}
function q(e, t) {
	return {
		x: e * 16 + 8,
		y: t * 16 + 8
	};
}
function za(e, t, n, r) {
	let i = n - e, a = r - t;
	return i > 0 ? j.RIGHT : i < 0 ? j.LEFT : a > 0 ? j.DOWN : j.UP;
}
function Ba(e, t, n, r, i = 0) {
	let a = r ? r.seatCol : 1, o = r ? r.seatRow : 1, s = q(a, o);
	return {
		id: e,
		state: M.TYPE,
		dir: r ? r.facingDir : j.DOWN,
		x: s.x,
		y: s.y,
		tileCol: a,
		tileRow: o,
		path: [],
		moveProgress: 0,
		currentTool: null,
		palette: t,
		repeat: i,
		frame: 0,
		frameTimer: 0,
		wanderTimer: 0,
		wanderCount: 0,
		wanderLimit: no(3, 6),
		isActive: !0,
		seatId: n,
		bubbleType: null,
		bubbleTimer: 0,
		seatTimer: 0,
		isSubagent: !1,
		helperIdleSec: 0,
		parentAgentId: null,
		matrixEffect: null,
		matrixEffectTimer: 0,
		matrixEffectSeeds: [],
		...ba(),
		contextTokens: 0,
		maxContextTokens: jr
	};
}
function Va(e, t, n, r, i, a) {
	switch (e.frameTimer += t, e.state) {
		case M.TYPE:
			if (e.frameTimer >= .3 && (e.frameTimer -= Tn, e.frame = (e.frame + 1) % 2), !e.isActive && !e.waitingAwaitingInput) {
				if (e.seatTimer > 0) {
					e.seatTimer -= t;
					break;
				}
				e.seatTimer = 0, e.state = M.IDLE, e.frame = 0, e.frameTimer = 0, e.wanderTimer = to(2, 20), e.wanderCount = 0, e.wanderLimit = no(3, 6);
			}
			break;
		case M.IDLE:
			if (e.frame = 0, e.seatTimer < 0 && (e.seatTimer = 0), e.isActive) {
				if (!e.seatId) {
					e.state = M.TYPE, e.frame = 0, e.frameTimer = 0;
					break;
				}
				let t = r.get(e.seatId);
				if (t) {
					let n = B(e.tileCol, e.tileRow, t.seatCol, t.seatRow, i, a);
					n.length > 0 ? (e.path = n, e.moveProgress = 0, e.state = M.WALK, e.frame = 0, e.frameTimer = 0) : (e.state = M.TYPE, e.dir = t.facingDir, e.frame = 0, e.frameTimer = 0);
				}
				break;
			}
			if (e.wanderTimer -= t, e.wanderTimer <= 0) {
				if (e.wanderCount >= e.wanderLimit && e.seatId) {
					let t = r.get(e.seatId);
					if (t) {
						let n = B(e.tileCol, e.tileRow, t.seatCol, t.seatRow, i, a);
						if (n.length > 0) {
							e.path = n, e.moveProgress = 0, e.state = M.WALK, e.frame = 0, e.frameTimer = 0;
							break;
						}
					}
				}
				if (n.length > 0) {
					let t = n[Math.floor(Math.random() * n.length)], r = B(e.tileCol, e.tileRow, t.col, t.row, i, a);
					r.length > 0 && (e.path = r, e.moveProgress = 0, e.state = M.WALK, e.frame = 0, e.frameTimer = 0, e.wanderCount++);
				}
				e.wanderTimer = to(2, 20);
			}
			break;
		case M.WALK:
			if (e.frameTimer >= .15 && (e.frameTimer -= D, e.frame = (e.frame + 1) % 4), e.path.length === 0) {
				let t = q(e.tileCol, e.tileRow);
				if (e.x = t.x, e.y = t.y, e.isActive) {
					if (!e.seatId) e.state = M.TYPE;
					else {
						let t = r.get(e.seatId);
						t && e.tileCol === t.seatCol && e.tileRow === t.seatRow ? (e.state = M.TYPE, e.dir = t.facingDir) : e.state = M.IDLE;
					}
				} else {
					if (e.seatId) {
						let t = r.get(e.seatId);
						if (t && e.tileCol === t.seatCol && e.tileRow === t.seatRow) {
							e.state = M.TYPE, e.dir = t.facingDir, e.seatTimer < 0 ? e.seatTimer = 0 : eo(e), e.wanderCount = 0, e.wanderLimit = no(3, 6), e.frame = 0, e.frameTimer = 0;
							break;
						}
					}
					e.state = M.IDLE, e.wanderTimer = to(2, 20);
				}
				e.frame = 0, e.frameTimer = 0;
				break;
			}
			if (Ua(e, t), e.isActive && e.seatId) {
				let t = r.get(e.seatId);
				if (t) {
					let n = e.path[e.path.length - 1];
					if (!n || n.col !== t.seatCol || n.row !== t.seatRow) {
						let n = B(e.tileCol, e.tileRow, t.seatCol, t.seatRow, i, a);
						n.length > 0 && (e.path = n, e.moveProgress = 0);
					}
				}
			}
	}
}
function Ha(e, t) {
	return e.path.length !== 0 && (e.state = M.WALK, e.frameTimer += t, e.frameTimer >= .15 && (e.frameTimer -= D, e.frame = (e.frame + 1) % 4), Ua(e, t), !0);
}
function Ua(e, t) {
	let n = e.path[0];
	e.dir = za(e.tileCol, e.tileRow, n.col, n.row), e.moveProgress += 3 * t;
	let r = q(e.tileCol, e.tileRow), i = q(n.col, n.row), a = Math.min(e.moveProgress, 1);
	e.x = r.x + (i.x - r.x) * a, e.y = r.y + (i.y - r.y) * a, e.moveProgress >= 1 && (e.tileCol = n.col, e.tileRow = n.row, e.x = i.x, e.y = i.y, e.path.shift(), e.moveProgress = 0);
}
function Wa(e) {
	let t = e.errands;
	return t && t.length > 0 ? t[t.length - 1].visit : null;
}
function Ga(e, t, n, r, i) {
	for (e.frameTimer += n;;) {
		let a = t.stops[0];
		if (!a) return "over";
		if (t.arrived) {
			if (a.work && e.frameTimer >= .3 && (e.frameTimer -= Tn, e.frame = (e.frame + 1) % 2), t.then === "stay" && t.stops.length === 1 || (t.lingerLeft -= n, t.lingerLeft > 0) || a.holdWhile?.()) return "visiting";
			if (t.stops.shift(), t.arrived = !1, n = 0, t.stops.length === 0) return "over";
			if (t.stops[0].beside) return "visiting";
			continue;
		}
		let o = e.path[e.path.length - 1];
		if (!o || o.col !== a.col || o.row !== a.row) {
			if (e.moveProgress === 0 && e.tileCol === a.col && e.tileRow === a.row) {
				Ka(e, t, a);
				continue;
			}
			let n = e.moveProgress > 0 ? e.path[0] : void 0, o = n ?? {
				col: e.tileCol,
				row: e.tileRow
			}, s = B(o.col, o.row, a.col, a.row, r, i);
			if (!(s.length > 0 || o.col === a.col && o.row === a.row)) return "lost";
			e.path = n ? [n, ...s] : s, e.state !== M.WALK && (e.state = M.WALK, e.frame = 0, e.frameTimer = 0);
		}
		return e.frameTimer >= .15 && (e.frameTimer -= D, e.frame = (e.frame + 1) % 4), Ua(e, n), e.path.length === 0 && Ka(e, t, a), "visiting";
	}
}
function Ka(e, t, n) {
	let r = q(n.col, n.row);
	e.x = r.x, e.y = r.y, e.path = [], e.moveProgress = 0, e.dir = n.dir, e.state = M.IDLE, e.frame = 0, e.frameTimer = 0, t.arrived = !0, t.lingerLeft = n.lingerSec ?? 20, n.onArrive?.();
}
function qa(e) {
	return e !== null && e.arrived && e.stops[0]?.work === !0;
}
function Ja(e, t) {
	return Math.max(Math.abs(e.col - t.col), Math.abs(e.row - t.row));
}
function Ya(e, t) {
	let n = Ja(e, t);
	return n > 0 && n <= 2;
}
function Xa(e, t, n, r, i, a, o) {
	if (e.frameTimer += t, e.helperIdleSec = e.isActive ? 0 : e.helperIdleSec + t, e.state === M.WALK && e.path.length > 0) {
		e.frameTimer >= .15 && (e.frameTimer -= D, e.frame = (e.frame + 1) % 4), Ua(e, t);
		let r = e.path[e.path.length - 1];
		if (e.moveProgress > 0 || r && (!n || Ya(r, n))) return;
		e.path = [];
	}
	if (n && !Ya({
		col: e.tileCol,
		row: e.tileRow
	}, n)) {
		let t = i(), n = t ? B(e.tileCol, e.tileRow, t.col, t.row, a, o) : [];
		if (n.length > 0) {
			e.path = n, e.moveProgress = 0, e.state !== M.WALK && (e.state = M.WALK, e.frame = 0, e.frameTimer = 0);
			return;
		}
	}
	e.state === M.WALK || Za(e) !== e.state ? Qa(e, r) : (r !== null && (e.dir = r), e.state === M.TYPE && e.frameTimer >= .3 && (e.frameTimer -= Tn, e.frame = (e.frame + 1) % 2));
}
function Za(e) {
	return e.isActive || e.helperIdleSec < 3 ? M.TYPE : M.IDLE;
}
function Qa(e, t) {
	let n = q(e.tileCol, e.tileRow);
	e.x = n.x, e.y = n.y, e.path = [], e.moveProgress = 0, t !== null && (e.dir = t), e.state = Za(e), e.frame = 0, e.frameTimer = 0;
}
function $a(e, t) {
	switch (e.state) {
		case M.TYPE: return !e.isActive && !e.isSubagent ? t.seated[e.dir] : Ra(e.currentTool) ? t.reading[e.dir][e.frame % 2] : t.typing[e.dir][e.frame % 2];
		case M.WALK: return t.walk[e.dir][e.frame % 4];
		case M.IDLE: return qa(Wa(e)) ? t.typing[e.dir][e.frame % 2] : t.walk[e.dir][1];
		default: return t.walk[e.dir][1];
	}
}
function eo(e) {
	e.seatTimer = to(120, 240);
}
function to(e, t) {
	return e + Math.random() * (t - e);
}
function no(e, t) {
	return e + Math.floor(Math.random() * (t - e + 1));
}
// src/office/engine/greeterHandoff.ts
var ro = class {
	walk = null;
	host;
	constructor(e) {
		this.host = e;
	}
	begin(e) {
		this.cancel();
		let t = this.host.greeter(), n = t ? this.nearestSeat(t) : null;
		if (!t || !n) return e();
		let { seatId: r, seat: i, path: a } = n;
		i.assigned = !0, t.path = a, t.moveProgress = 0, t.frame = 0, t.frameTimer = 0, this.walk = {
			seatId: r,
			onSeated: e,
			seated: !1
		};
	}
	nearestSeat(e) {
		let t = null, n = null;
		for (let r of this.host.freeSeats()) {
			let i = this.host.seat(r);
			if (!i) continue;
			let a = e.tileCol === i.seatCol && e.tileRow === i.seatRow, o = a ? [] : this.host.pathTo(e, i);
			if (!a && o.length === 0) continue;
			let s = {
				seatId: r,
				seat: i,
				path: o
			};
			(!t || o.length < t.path.length) && (t = s), (i.facingDir === j.LEFT || i.facingDir === j.RIGHT) && (!n || o.length < n.path.length) && (n = s);
		}
		return n ?? t;
	}
	update(e) {
		let t = this.walk, n = this.host.greeter();
		if (!t || t.seated || !n || Ha(n, e)) return;
		let r = this.host.seat(t.seatId);
		n.state = M.TYPE, n.isActive = !1, r && (n.dir = r.facingDir), n.frame = 0, n.frameTimer = 0, t.seated = !0, t.onSeated(t.seatId);
	}
	claim(e) {
		let t = this.walk;
		return !t || e !== "Guide" ? null : (this.cancel(), t.seatId);
	}
	cancel() {
		let e = this.walk;
		this.walk = null;
		let t = e ? this.host.seat(e.seatId) : void 0;
		t && (t.assigned = !1);
	}
};
// src/office/engine/petEntity.ts
function J(e, t) {
	return e + Math.random() * (t - e);
}
function io(e, t) {
	return {
		x: e * 16 + 8,
		y: t * 16 + 8
	};
}
function ao(e, t, n, r) {
	let i = n - e, a = r - t;
	return i > 0 ? j.RIGHT : i < 0 ? j.LEFT : a > 0 ? j.DOWN : j.UP;
}
function oo(e, t, n, r) {
	return Math.abs(e - n) + Math.abs(t - r);
}
function so(e, t) {
	let n = null, r = Infinity;
	for (let i of t.values()) {
		if (i.matrixEffect === "despawn") continue;
		let t = oo(e.tileCol, e.tileRow, i.tileCol, i.tileRow);
		t > 3 || t < r && (n = i, r = t);
	}
	return n;
}
function co(e, t, n) {
	let r = [
		{
			col: e.tileCol,
			row: e.tileRow - 1
		},
		{
			col: e.tileCol,
			row: e.tileRow + 1
		},
		{
			col: e.tileCol - 1,
			row: e.tileRow
		},
		{
			col: e.tileCol + 1,
			row: e.tileRow
		}
	];
	for (let e of r) if (z(e.col, e.row, t, n)) return e;
	return null;
}
function lo(e, t) {
	e.frameTimer += t, e.frameTimer >= .15 && (e.frameTimer -= Mr, e.frame = (e.frame + 1) % 4);
}
function uo(e, t) {
	e.frameTimer += t, e.frameTimer >= .3 && (e.frameTimer -= Nr, e.frame = (e.frame + 1) % 4);
}
function fo(e, t) {
	if (e.path.length === 0) return;
	let n = e.path[0];
	e.dir = ao(e.tileCol, e.tileRow, n.col, n.row), e.moveProgress += 2 * t;
	let r = io(e.tileCol, e.tileRow), i = io(n.col, n.row), a = Math.min(e.moveProgress, 1);
	e.x = r.x + (i.x - r.x) * a, e.y = r.y + (i.y - r.y) * a, e.moveProgress >= 1 && (e.tileCol = n.col, e.tileRow = n.row, e.x = i.x, e.y = i.y, e.path.shift(), e.moveProgress = 0);
}
function po(e, t, n, r) {
	let i = io(n, r);
	return {
		id: e,
		name: "",
		petType: t,
		state: N.IDLE,
		dir: j.DOWN,
		x: i.x,
		y: i.y,
		tileCol: n,
		tileRow: r,
		path: [],
		moveProgress: 0,
		frame: 0,
		frameTimer: 0,
		wanderTimer: J(3, 15),
		followTargetId: null,
		followRecalcTimer: 0,
		followDuration: 0,
		followDurationLimit: 0,
		bubbleType: null,
		bubbleTimer: 0
	};
}
function mo(e, t, n, r, i, a) {
	switch (e.state) {
		case N.IDLE:
			if (uo(e, t), e.wanderTimer -= t, e.wanderTimer > 0) break;
			if (Math.random() < .3) {
				let t = so(e, r);
				if (t) {
					e.state = N.FOLLOW, e.followTargetId = t.id, e.followDuration = 0, e.followRecalcTimer = 0, e.followDurationLimit = J(5, 15), e.frame = 0, e.frameTimer = 0;
					break;
				}
			}
			if (n.length > 0) {
				let t = n.filter((t) => t.col !== e.tileCol || t.row !== e.tileRow);
				if (t.length > 0) {
					let n = t[Math.floor(Math.random() * t.length)], r = B(e.tileCol, e.tileRow, n.col, n.row, i, a);
					r.length > 0 && (e.state = N.WALK, e.path = r, e.moveProgress = 0, e.frame = 0, e.frameTimer = 0);
				}
			}
			e.wanderTimer = J(3, 15);
			break;
		case N.WALK:
			lo(e, t), fo(e, t), e.path.length === 0 && e.moveProgress === 0 && (e.state = N.IDLE, e.wanderTimer = J(3, 15), e.frame = 0, e.frameTimer = 0);
			break;
		case N.FOLLOW: {
			e.followDuration += t;
			let n = e.followTargetId === null ? void 0 : r.get(e.followTargetId);
			if (!n || e.followDuration >= e.followDurationLimit) {
				e.state = N.IDLE, e.followTargetId = null, e.path = [], e.moveProgress = 0, e.frame = 0, e.frameTimer = 0, e.wanderTimer = J(3, 15);
				break;
			}
			let o = oo(e.tileCol, e.tileRow, n.tileCol, n.tileRow);
			if (o <= 1) {
				o === 1 && (e.dir = ao(e.tileCol, e.tileRow, n.tileCol, n.tileRow)), e.state = N.IDLE, e.followTargetId = null, e.path = [], e.moveProgress = 0, e.frame = 0, e.frameTimer = 0, e.wanderTimer = J(3, 15);
				break;
			}
			if (e.followRecalcTimer -= t, e.followRecalcTimer <= 0) {
				let t = co(n, i, a);
				if (t) {
					let n = B(e.tileCol, e.tileRow, t.col, t.row, i, a);
					n.length > 0 && (e.path = n, e.moveProgress = 0);
				}
				e.followRecalcTimer = 1;
			}
			lo(e, t), fo(e, t);
			break;
		}
	}
}
function ho(e, t) {
	if (!t) return null;
	if (e.state === N.IDLE) {
		let n = Fr[e.frame % Fr.length];
		switch (e.dir) {
			case j.DOWN: return t.idleDown[n];
			case j.UP: return t.idleUp[n];
			case j.RIGHT: return t.idleRight[n];
			case j.LEFT: return t.idleLeft[n];
		}
	}
	let n = Pr[e.frame % Pr.length];
	switch (e.dir) {
		case j.DOWN: return t.walkDown[n];
		case j.UP: return t.walkUp[n];
		case j.RIGHT: return t.walkRight[n];
		case j.LEFT: return t.walkLeft[n];
	}
}
// ../core/src/agentLabel.ts
function go(e) {
	return e.nickname || e.characterName || e.directoryName || null;
}
// ../core/src/furniture/piecePlaces.ts
function _o(e, t, n) {
	let r = e.areaTiles;
	if (!r || r.length === 0) return null;
	for (let { col: i, row: a } of Fi(t, n)) {
		if (i < 0 || a < 0 || i >= e.cols || a >= e.rows) continue;
		let t = r[a * e.cols + i];
		if (t) return t;
	}
	return null;
}
function vo(e, t, n) {
	if (e === null) return [];
	let r = /* @__PURE__ */ new Set();
	return t.filter((t) => r.has(t.name) || !n[t.name]?.includes(e) ? !1 : (r.add(t.name), !0));
}
var yo = /\{([^{}]*)\}/g, bo = "Busy";
function xo(e, t) {
	switch (e) {
		case "agentWorking": return t.agentAtWork !== null;
		case "agentSeated": return t.agentSeated !== null;
		case "panelInUse": return t.panelInUse !== null;
		case "free": return t.agentSeated === null && t.panelInUse === null;
	}
}
var So = (e, t) => e.some((e) => xo(e, t));
function Co(e, t) {
	let n = {
		agent: t.agentSeated?.name,
		panel: t.panelInUse?.name ?? void 0
	};
	return e.replace(yo, (e, t) => n[t] ?? "");
}
function wo(e, t) {
	return e?.states?.find((e) => So(e.when, t))?.state ?? null;
}
function To(e, t) {
	let n = e?.label;
	if (!n) return null;
	let r = n.lines?.find((e) => So(e.when, t));
	if (!r) return {
		name: n.name,
		line: null
	};
	let i = t.panelInUse?.name === null && r.text.includes("{panel}");
	return {
		name: n.name,
		line: i ? bo : Co(r.text, t)
	};
}
function Eo(e, t) {
	let n = e?.panel;
	return !n || t.readOnly ? null : t.panelInUse ? {
		kind: "openPanel",
		panel: n
	} : n === "terminal" && t.agentAtWork ? {
		kind: "agentTerminal",
		agentId: t.agentAtWork.id
	} : t.places.length > 1 ? {
		kind: "choosePlace",
		panel: n,
		places: [...t.places]
	} : {
		kind: "newPanel",
		panel: n,
		place: t.places[0] ?? null
	};
}
function Do(e, t) {
	return {
		state: wo(e, t),
		label: To(e, t),
		click: Eo(e, t)
	};
}
// ../core/src/pcShells.ts
function Oo(e) {
	return e.directoryName ?? "Home";
}
var ko = U(Ca), Ao = class {
	hoveredPiece = null;
	leftAt = null;
	hoverListeners = /* @__PURE__ */ new Set();
	shellsByPiece = /* @__PURE__ */ new Map();
	busyPieces = /* @__PURE__ */ new Set();
	directoryNames = [];
	characterName = () => void 0;
	deps;
	constructor(e) {
		this.deps = e;
	}
	get hoveredUid() {
		return this.hoveredPiece;
	}
	set hoveredUid(e) {
		if (this.leftAt = null, this.hoveredPiece !== e) {
			this.hoveredPiece = e;
			for (let e of this.hoverListeners) e();
		}
	}
	subscribeHover = (e) => (this.hoverListeners.add(e), () => this.hoverListeners.delete(e));
	setCharacterName(e) {
		this.characterName = e;
	}
	setDirectoryNames(e) {
		this.directoryNames = e;
	}
	setPcShells(e) {
		this.shellsByPiece = new Map(e.map((e) => [e.uid, e])), this.deps.shellsChanged();
	}
	setPanelsInUse(e) {
		this.busyPieces = new Set(e), this.deps.shellsChanged();
	}
	shellOf(e) {
		return this.shellsByPiece.get(e) ?? null;
	}
	hasShell(e) {
		return this.shellsByPiece.has(e);
	}
	facts(e, t) {
		return {
			...this.usesNow()(e),
			places: this.places(e),
			readOnly: t
		};
	}
	at(e, t, n) {
		if (this.deps.occupiedAt(e, t)) return null;
		let r = this.deps.layout(), i = Math.floor(e / 16), a = Math.floor(t / 16);
		if (i < 0 || a < 0 || i >= r.cols || a >= r.rows) return null;
		let o = ko(r, i, a);
		if (!o) return null;
		let s = this.viewOf(o, n.readOnly);
		return s.label || s.click ? o.uid : null;
	}
	hoverAt(e, t, n, r = performance.now()) {
		let i = this.at(e, t, n);
		return i === null && this.lingers(n) ? (this.leftAt ??= r, null) : (this.hoveredUid = i, this.hovered(n)?.view ?? null);
	}
	holdHover() {
		this.leftAt = null;
	}
	releaseHover(e = performance.now()) {
		this.hoveredPiece !== null && (this.leftAt = e);
	}
	expireHover(e = performance.now()) {
		this.leftAt !== null && e - this.leftAt > 450 && (this.hoveredUid = null);
	}
	lingers(e) {
		return this.hoveredPiece !== null && !e.readOnly && this.hasShell(this.hoveredPiece);
	}
	tapAt(e, t, n) {
		let r = this.at(e, t, n), i = r !== null && this.hoveredUid === r;
		if (this.hoveredUid = r, r === null) return null;
		if (n.twoStep && !i) return {
			uid: r,
			click: null
		};
		let a = this.hovered(n)?.view.click ?? null;
		return n.twoStep && a && (this.hoveredUid = null), {
			uid: r,
			click: a
		};
	}
	clearHover() {
		this.hoveredUid = null;
	}
	hovered(e) {
		let t = this.hoveredUid;
		return t === null ? null : this.shown(t, e);
	}
	inUse(e) {
		return [.../* @__PURE__ */ new Set([...this.shellsByPiece.keys(), ...this.busyPieces])].flatMap((t) => {
			let n = this.shown(t, e);
			return n?.view.label ? [n] : [];
		});
	}
	shown(e, t) {
		let n = this.view(e, t), r = this.anchor(e);
		return !n || !r || !n.label && !n.click ? null : {
			uid: e,
			view: n,
			anchor: r
		};
	}
	view(e, t) {
		let n = this.deps.layout().furniture.find((t) => t.uid === e);
		return n ? this.viewOf(n, t.readOnly) : null;
	}
	anchor(e) {
		let t = this.drawn(e);
		return t ? {
			x: t.x + t.w / 2,
			y: t.y
		} : null;
	}
	center(e) {
		let t = this.drawn(e);
		return t ? {
			x: t.x + t.w / 2,
			y: t.y + t.h / 2
		} : null;
	}
	drawn(e) {
		let t = this.deps.furniture().find((t) => t.uid === e);
		if (!t) return null;
		let n = t.sprite[0]?.length ?? 16;
		return {
			x: t.x,
			y: t.y,
			w: n,
			h: t.sprite.length
		};
	}
	showingStates() {
		let e = /* @__PURE__ */ new Map(), t = this.usesNow();
		for (let n of this.deps.shownLayout().furniture) {
			let r = W(n.type)?.interactive;
			if (!r?.states) continue;
			let i = wo(r, t(n.uid));
			i && e.set(n.uid, i);
		}
		return e;
	}
	viewOf(e, t) {
		return Do(W(e.type)?.interactive, this.facts(e.uid, t));
	}
	usesNow() {
		let { atWork: e, seated: t } = this.occupantsNow();
		return (n) => {
			let r = e.get(n), i = r ?? t.get(n), a = this.shellsByPiece.get(n);
			return {
				agentAtWork: r ? {
					id: r.id,
					name: this.agentName(r)
				} : null,
				agentSeated: i ? {
					id: i.id,
					name: this.agentName(i)
				} : null,
				panelInUse: a ? { name: Oo(a) } : this.busyPieces.has(n) ? { name: null } : null
			};
		};
	}
	occupantsNow() {
		let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = this.deps.seats(), r = this.deps.seatWorkstations();
		for (let i of this.deps.characters.values()) {
			if (!i.seatId) continue;
			let a = r.get(i.seatId);
			if (!a || (i.matrixEffect !== "despawn" && !t.has(a) && t.set(a, i), !i.isActive || i.state !== M.TYPE || i.matrixEffect)) continue;
			let o = n.get(i.seatId);
			o && i.tileCol === o.seatCol && i.tileRow === o.seatRow && e.set(a, i);
		}
		return {
			atWork: e,
			seated: t
		};
	}
	places(e) {
		let t = this.deps.layout(), n = t.furniture.find((t) => t.uid === e);
		return n ? vo(_o(t, $i(), n), this.directoryNames.map((e) => ({ name: e })), this.deps.areaMappings()).map((e) => e.name) : [];
	}
	nameOf(e) {
		let t = this.deps.characters.get(e);
		return t ? go({
			characterName: this.characterName(t.palette),
			directoryName: t.directoryName
		}) ?? "An agent" : null;
	}
	agentName(e) {
		return go({
			nickname: e.nickname,
			characterName: this.characterName(e.palette),
			directoryName: e.directoryName
		}) ?? "An agent";
	}
};
// src/office/engine/seatPlacement.ts
function jo(e, t) {
	if (!e) return;
	let n = e.seatId ? t.get(e.seatId) : void 0;
	return n ? {
		col: n.seatCol,
		row: n.seatRow
	} : {
		col: e.tileCol,
		row: e.tileRow
	};
}
function Mo(e, t, n, r = () => !0) {
	let i = null, a = Infinity;
	for (let [o, s] of e) {
		if (s.assigned || !r(o)) continue;
		let e = Math.abs(s.seatCol - t) + Math.abs(s.seatRow - n);
		e < a && (i = o, a = e);
	}
	return i;
}
// src/office/engine/visitsController.ts
function No(e, t) {
	return {
		stops: e,
		then: t,
		arrived: !1,
		lingerLeft: 0
	};
}
var Po = class {
	world;
	visit;
	constructor(e, t) {
		this.world = e, this.visit = t;
	}
	step(e, t) {
		let n = this.world.walk(e, this.visit, t);
		return n === "visiting" ? null : n === "over" && this.visit.then === "seat" ? "seat" : "wander";
	}
}, Fo = class {
	world;
	visit;
	constructor(e, t) {
		this.world = e, this.visit = t;
	}
	step(e, t) {
		return this.world.walk(e, this.visit, t) === "visiting" ? null : "seat";
	}
}, Io = class {
	world;
	visit;
	constructor(e, t) {
		this.world = e, this.visit = No(t, "seat");
	}
	step(e, t) {
		if (!this.aim(e)) return "seat";
		let n = this.world.walk(e, this.visit, t);
		return n === "lost" ? (this.visit.stops.shift(), this.visit.arrived = !1, this.aim(e) ? null : "seat") : n === "over" ? "seat" : null;
	}
	aim(e) {
		let t = this.visit;
		for (;;) {
			let n = t.stops[0];
			if (!n) return !1;
			if (!n.beside || t.arrived) return !0;
			let r = this.world.characters.get(n.beside.agentId), i = r?.path[r.path.length - 1] ?? (r ? {
				col: r.tileCol,
				row: r.tileRow
			} : null);
			if (r && r.matrixEffect !== "despawn" && i) {
				if (n.beside.at?.col === i.col && n.beside.at.row === i.row) return !0;
				let t = this.world.spotBeside(e, [i]);
				if (t) return n.col = t.col, n.row = t.row, n.dir = Ti(t.facing), n.beside.at = {
					col: i.col,
					row: i.row
				}, !0;
			}
			t.stops.shift();
		}
	}
};
function Y(e) {
	let t = e.errands;
	return t ? t[t.length - 1] : void 0;
}
function Lo(e) {
	return !!e && !e.isSubagent && e.matrixEffect !== "despawn";
}
var Ro = class {
	visitKeys = /* @__PURE__ */ new Map();
	world;
	constructor(e) {
		this.world = e;
	}
	start(e, t, n) {
		let r = this.world.characters.get(e);
		if (!Lo(r) || t.length === 0) return !1;
		let i = JSON.stringify({
			stops: t,
			then: n
		});
		if (this.visitKeys.get(e) === i) return !0;
		this.visitKeys.set(e, i);
		let a = t.map((e) => ({ ...e }));
		return r.errands = [new Po(this.world, No(a, n))], r.saying = null, r.seatTimer = 0, !0;
	}
	end(e) {
		this.visitKeys.delete(e);
		let t = this.world.characters.get(e), n = t && Y(t);
		t && n && (t.errands = t.errands.filter((e) => !(e instanceof Po)), n instanceof Po && this.release(t, "wander"));
	}
	drop(e) {
		e.errands = void 0, e.saying = null;
	}
	forget(e) {
		this.visitKeys.delete(e);
	}
	showMessage(e, t, n, r = { walk: !0 }) {
		let i = this.world.characters.get(e);
		if (!Lo(i)) return !1;
		let a = !1, o = () => {
			a || (a = !0, r.onArrive?.());
		}, s = Lr / 1e3, c = r.walk ? t.filter((t) => t !== e && this.world.characters.has(t)) : [], l = c.map((e, t) => ({
			col: i.tileCol,
			row: i.tileRow,
			dir: i.dir,
			lingerSec: s,
			beside: { agentId: e },
			say: n,
			onArrive: o,
			...t === c.length - 1 && r.holdWhile ? { holdWhile: r.holdWhile } : {}
		})), u = Y(i);
		if (u instanceof Io) return u.visit.stops.push(...l), l.length === 0 && (i.saying = {
			gist: n,
			left: s
		}, o()), !0;
		if (l.length > 0) {
			let e = new Io(this.world, l);
			if (e.aim(i)) return i.errands = [...(i.errands ?? []).filter((e) => !(e instanceof Fo)), e], i.saying = null, i.seatTimer = 0, !0;
		}
		return i.saying = {
			gist: n,
			left: s
		}, o(), !0;
	}
	sendBuilder(e, t, n) {
		let r = this.world.characters.get(e);
		if (!Lo(r) || Y(r) instanceof Io) return;
		let i = this.world.spotBeside(r, [t]);
		if (!i) return;
		let a = {
			col: i.col,
			row: i.row,
			dir: Ti(i.facing),
			lingerSec: n + 1,
			work: !0
		};
		r.errands = [...(r.errands ?? []).filter((e) => e instanceof Po), new Fo(this.world, No([a], "seat"))], r.saying = null, r.seatTimer = 0;
	}
	gistOf(e) {
		let t = this.world.characters.get(e);
		if (!t) return null;
		let n = Wa(t);
		return (n?.arrived ? n.stops[0]?.say : void 0) ?? t.saying?.gist ?? null;
	}
	stopOf(e) {
		let t = this.world.characters.get(e), n = t ? Wa(t) : null, r = n?.stops[0];
		return n && r ? {
			stop: r,
			arrived: n.arrived
		} : null;
	}
	step(e, t) {
		let n = Y(e);
		if (!n) return !1;
		let r = n.step(e, t);
		if (r) {
			e.errands.pop();
			let t = Y(e);
			t ? (t.visit.arrived = !1, t.visit.lingerLeft = 0) : this.release(e, r);
		}
		return !0;
	}
	release(e, t) {
		e.errands = void 0, t === "seat" && e.seatId ? this.world.sendToSeat(e.id) : (e.wanderTimer = 2 + Math.random() * 18, e.wanderCount = 0, e.moveProgress > 0 ? e.path = e.path.slice(0, 1) : (e.path = [], e.state = M.IDLE, e.frame = 0, e.frameTimer = 0));
	}
};
// src/office/engine/officeState.ts
function zo(e) {
	return !e.isSubagent && e.matrixEffect !== "despawn";
}
function Bo(e, t) {
	return e.size === t.size && [...e].every(([e, n]) => t.get(e) === n);
}
function Vo(e) {
	return (t) => Math.abs(t.col - e.col) + Math.abs(t.row - e.row);
}
function Ho(e) {
	return (t) => {
		let n = Math.abs(t.col - e.col), r = Math.abs(t.row - e.row);
		return Math.max(n, r) * 1e3 + n + r;
	};
}
var Uo = class {
	layout;
	tileMap;
	seats;
	seatWorkstations = /* @__PURE__ */ new Map();
	shownStates = /* @__PURE__ */ new Map();
	blockedTiles;
	furniture;
	walkableTiles;
	characters = /* @__PURE__ */ new Map();
	pets = [];
	furnitureAnimTimer = 0;
	_selectedAgentId = null;
	selectionListeners = /* @__PURE__ */ new Set();
	get selectedAgentId() {
		return this._selectedAgentId;
	}
	set selectedAgentId(e) {
		if (this._selectedAgentId !== e) {
			this._selectedAgentId = e;
			for (let t of this.selectionListeners) t(e);
		}
	}
	subscribeSelection(e) {
		return this.selectionListeners.add(e), () => this.selectionListeners.delete(e);
	}
	cameraTarget = null;
	get cameraFollowId() {
		return this.cameraTarget?.kind === "agent" ? this.cameraTarget.id : null;
	}
	get cameraPieceUid() {
		return this.cameraTarget?.kind === "piece" ? this.cameraTarget.uid : null;
	}
	hoveredAgentId = null;
	hoveredTile = null;
	subagentIdMap = /* @__PURE__ */ new Map();
	subagentMeta = /* @__PURE__ */ new Map();
	nextSubagentId = -1;
	resyncSubagentSpots = /* @__PURE__ */ new Map();
	areaMappings = {};
	greeter = null;
	greeterCameraTarget = null;
	greeterCameraCancelled = !1;
	greeterCameraSnap = !1;
	greeterHome = null;
	buildout = new Fa();
	pieces = new Ao({
		layout: () => this.layout,
		shownLayout: () => this.shownLayout(),
		furniture: () => this.furniture,
		characters: this.characters,
		seats: () => this.seats,
		seatWorkstations: () => this.seatWorkstations,
		areaMappings: () => this.areaMappings,
		occupiedAt: (e, t) => this.getCharacterAt(e, t) !== null || this.getPetAt(e, t) !== null,
		shellsChanged: () => this.rebuildFurnitureInstances()
	});
	visits = new Ro({
		characters: this.characters,
		walk: (e, t, n) => this.withOwnSeatUnblocked(e, () => Ga(e, t, n, this.tileMap, this.blockedTiles)),
		spotBeside: (e, t) => this.withOwnSeatUnblocked(e, () => Ei({
			tileMap: this.tileMap,
			blockedTiles: this.blockedTiles
		}, t, {
			from: {
				col: e.tileCol,
				row: e.tileRow
			},
			taken: this.takenTiles({
				except: e.id,
				destinations: !0
			})
		})),
		sendToSeat: (e) => this.sendToSeat(e)
	});
	handoff = new ro({
		greeter: () => this.greeter,
		freeSeats: () => [...this.seats].flatMap(([e, t]) => t.assigned ? [] : [e]),
		seat: (e) => this.seats.get(e),
		pathTo: (e, t) => {
			let n = `${t.seatCol},${t.seatRow}`, r = this.blockedTiles.delete(n), i = B(e.tileCol, e.tileRow, t.seatCol, t.seatRow, this.tileMap, this.blockedTiles);
			return r && this.blockedTiles.add(n), i;
		}
	});
	greeterStandInId = null;
	setAreaMappings(e) {
		this.areaMappings = e;
	}
	constructor(e) {
		this.layout = e || la(), this.tileMap = G(this.layout), this.seats = fa(this.layout.furniture), this.seatWorkstations = Hi($i(), this.seats, this.layout.furniture), this.blockedTiles = da(this.layout.furniture), this.furniture = ua(this.layout.furniture), this.walkableTiles = xi(this.tileMap, this.blockedTiles), this.rebuildPetsFromLayout(this.layout);
	}
	rebuildFromLayout(e, t) {
		if (this.buildout.stop(), this.layout = e, this.tileMap = G(e), this.seats = fa(e.furniture), this.seatWorkstations = Hi($i(), this.seats, e.furniture), this.blockedTiles = da(e.furniture), this.rebuildFurnitureInstances(), this.walkableTiles = xi(this.tileMap, this.blockedTiles), t && (t.col !== 0 || t.row !== 0)) for (let e of this.characters.values()) e.tileCol += t.col, e.tileRow += t.row, e.x += t.col * 16, e.y += t.row * 16, e.path = [], e.moveProgress = 0;
		if (t && (t.col !== 0 || t.row !== 0)) for (let e of this.pets) e.tileCol += t.col, e.tileRow += t.row, e.x += t.col * 16, e.y += t.row * 16, e.path = [], e.moveProgress = 0;
		for (let e of this.seats.values()) e.assigned = !1;
		for (let t of this.characters.values()) {
			if (t.seatId && this.seats.has(t.seatId)) {
				let n = this.seats.get(t.seatId);
				if (!n.assigned) {
					n.assigned = !0;
					let r = t.tileCol >= 0 && t.tileCol < e.cols && t.tileRow >= 0 && t.tileRow < e.rows;
					if (t.errands?.length && r) {
						t.path = [], t.moveProgress = 0;
						continue;
					}
					t.tileCol = n.seatCol, t.tileRow = n.seatRow;
					let i = n.seatCol * 16 + 8, a = n.seatRow * 16 + 8;
					t.x = i, t.y = a, t.dir = n.facingDir;
					continue;
				}
			}
			t.seatId = null;
		}
		for (let e of this.characters.values()) {
			if (e.seatId || !zo(e)) continue;
			let t = this.findFreeSeat(e.directoryName);
			if (t) {
				this.seats.get(t).assigned = !0, e.seatId = t;
				let n = this.seats.get(t);
				e.tileCol = n.seatCol, e.tileRow = n.seatRow, e.x = n.seatCol * 16 + 8, e.y = n.seatRow * 16 + 8, e.dir = n.facingDir;
			}
		}
		for (let t of this.characters.values()) t.seatId || (t.tileCol < 0 || t.tileCol >= e.cols || t.tileRow < 0 || t.tileRow >= e.rows) && this.relocateCharacterToWalkable(t);
		for (let t of this.pets) if ((t.tileCol < 0 || t.tileCol >= e.cols || t.tileRow < 0 || t.tileRow >= e.rows || !z(t.tileCol, t.tileRow, this.tileMap, this.blockedTiles)) && this.walkableTiles.length > 0) {
			let e = this.walkableTiles[Math.floor(Math.random() * this.walkableTiles.length)];
			t.tileCol = e.col, t.tileRow = e.row, t.x = e.col * 16 + 8, t.y = e.row * 16 + 8, t.path = [], t.moveProgress = 0, t.state = N.IDLE, t.frame = 0, t.frameTimer = 0, t.followTargetId = null;
		}
		this.rebuildPetsFromLayout(e), this.keepGreeterStanding(t);
	}
	keepGreeterStanding(e) {
		let t = this.greeter;
		if (!t || (e && (e.col !== 0 || e.row !== 0) && (t.tileCol += e.col, t.tileRow += e.row, t.x += e.col * 16, t.y += e.row * 16, t.path = [], t.moveProgress = 0, this.greeterHome &&= {
			x: this.greeterHome.x + e.col * 16,
			y: this.greeterHome.y + e.row * 16
		}), t.path.length > 0)) return;
		let n = `${t.tileCol},${t.tileRow}`;
		if (this.walkableTiles.some((e) => e.col === t.tileCol && e.row === t.tileRow) && !this.takenTiles({}).has(n)) return;
		let r = this.closestFreeWalkableTile(t.tileCol, t.tileRow);
		r && (t.tileCol = r.col, t.tileRow = r.row, t.x = r.col * 16 + 8, t.y = r.row * 16 + 8, t.moveProgress = 0, this.greeterHome = {
			x: t.x,
			y: t.y
		});
	}
	relocateCharacterToWalkable(e) {
		if (this.walkableTiles.length === 0) return;
		let t = this.walkableTiles[Math.floor(Math.random() * this.walkableTiles.length)];
		e.tileCol = t.col, e.tileRow = t.row, e.x = t.col * 16 + 8, e.y = t.row * 16 + 8, e.path = [], e.moveProgress = 0;
	}
	getLayout() {
		return this.layout;
	}
	ownSeatKey(e) {
		if (!e.seatId) return null;
		let t = this.seats.get(e.seatId);
		return t ? `${t.seatCol},${t.seatRow}` : null;
	}
	withOwnSeatUnblocked(e, t) {
		let n = this.ownSeatKey(e);
		n && this.blockedTiles.delete(n);
		let r = t();
		return n && this.blockedTiles.add(n), r;
	}
	seatChoices() {
		let e = [], t = [];
		for (let [n, r] of this.seats) {
			if (r.assigned) continue;
			let i = this.seatWorkstations.get(n);
			(i !== void 0 && this.pieces.hasShell(i) ? t : e).push(n);
		}
		return e.length > 0 ? e : t;
	}
	closestSeatChoice(e, t) {
		let n = new Set(this.seatChoices());
		return Mo(this.seats, e, t, (e) => n.has(e));
	}
	seatZone(e) {
		let t = this.seats.get(e);
		if (!t) return null;
		let n = this.layout.areaTiles;
		if (!n || n.length === 0) return null;
		let r = t.seatRow * this.layout.cols + t.seatCol;
		return r < 0 || r >= n.length ? null : n[r] ?? null;
	}
	pickFromSeats(e) {
		if (e.length === 0) return null;
		let t = [], n = [];
		for (let r of e) this.seats.get(r) && (this.seatWorkstations.has(r) ? t.push(r) : n.push(r));
		return t.length > 0 ? t[Math.floor(Math.random() * t.length)] : n.length > 0 ? n[Math.floor(Math.random() * n.length)] : null;
	}
	findFreeSeat(e) {
		let t = this.seatChoices();
		if (t.length === 0) return null;
		let n = e ? this.areaMappings[e] : void 0;
		if (n && n.length > 0) {
			let e = new Set(n), r = t.filter((t) => {
				let n = this.seatZone(t);
				return n !== null && e.has(n);
			}), i = this.pickFromSeats(r);
			if (i) return i;
		}
		let r = t.filter((e) => this.seatZone(e) === null);
		return this.pickFromSeats(r) || this.pickFromSeats(t);
	}
	helperFacing(e) {
		if (!e) return null;
		let t = e.seatId ? this.seats.get(e.seatId) : void 0;
		return t ? t.facingDir : e.dir;
	}
	takenTiles(e) {
		let t = /* @__PURE__ */ new Set();
		e.plus && t.add(`${e.plus.col},${e.plus.row}`);
		for (let n of this.characters.values()) {
			if (n.id === e.except || (t.add(`${n.tileCol},${n.tileRow}`), !e.destinations)) continue;
			let r = n.path[n.path.length - 1];
			r && t.add(`${r.col},${r.row}`);
		}
		return t;
	}
	closestTile(e, t) {
		let n = null, r = Infinity;
		for (let i of this.walkableTiles) {
			if (e.has(`${i.col},${i.row}`)) continue;
			let a = t(i);
			a < r && (n = i, r = a);
		}
		return n;
	}
	closestFreeWalkableTile(e, t) {
		return this.closestTile(this.takenTiles({}), Vo({
			col: e,
			row: t
		}));
	}
	helperSpot(e, t) {
		return this.closestTile(this.takenTiles({
			except: e.id,
			destinations: !0,
			plus: t
		}), Ho(t));
	}
	addAgent(e, t, n, r, i, a, o) {
		if (this.characters.has(e)) return;
		let s, c;
		if (t !== void 0) s = t, c = n ?? 0;
		else {
			let e = [...this.characters.values()].filter((e) => !e.isSubagent);
			({palette: s, repeat: c} = qi({
				paletteCount: ri(),
				worn: e
			}));
		}
		let l = jo(o === void 0 ? void 0 : this.characters.get(o), this.seats), u = null;
		r && this.seats.has(r) && (this.seats.get(r).assigned || (u = r)), !u && l && (u = this.closestSeatChoice(l.col, l.row)), u ||= this.findFreeSeat(a);
		let d;
		if (u) {
			let t = this.seats.get(u);
			t.assigned = !0, d = Ba(e, s, u, t, c);
		} else {
			let t = l ? this.closestFreeWalkableTile(l.col, l.row) : null;
			t ||= this.walkableTiles.length > 0 ? this.walkableTiles[Math.floor(Math.random() * this.walkableTiles.length)] : {
				col: 1,
				row: 1
			}, d = Ba(e, s, null, null, c), d.x = t.col * 16 + 8, d.y = t.row * 16 + 8, d.tileCol = t.col, d.tileRow = t.row;
		}
		a && (d.directoryName = a), i || K(d, "spawn"), this.characters.set(e, d);
	}
	spawnGreeter() {
		if (this.greeterCameraCancelled = !1, this.greeterCameraSnap = !0, this.greeterStandInId = null, this.greeter) {
			this.greeter.matrixEffect === "despawn" && K(this.greeter, "spawn");
			return;
		}
		let [e, t, n, r] = [
			Infinity,
			-Infinity,
			Infinity,
			-Infinity
		];
		for (let i of this.walkableTiles) e = Math.min(e, i.col), t = Math.max(t, i.col), n = Math.min(n, i.row), r = Math.max(r, i.row);
		let i = this.closestFreeWalkableTile(Math.floor((e + t + 1) / 2), Math.floor((n + r + 1) / 2));
		if (!i) return;
		let a = Ba(Ar, 0, null, null, 0);
		a.isGreeter = !0, a.state = M.IDLE, a.isActive = !1, a.dir = j.DOWN, a.x = i.col * 16 + 8, a.y = i.row * 16 + 8, a.tileCol = i.col, a.tileRow = i.row, K(a, "spawn"), this.greeter = a, this.greeterHome = {
			x: a.x,
			y: a.y
		};
	}
	setGreeterPalette(e) {
		this.greeter && (this.greeter.palette = e);
	}
	despawnGreeter() {
		this.greeterCameraTarget = null, this.greeterCameraCancelled = !1, this.greeterStandInId = null, this.handoff.cancel(), this.greeter && this.greeter.matrixEffect !== "despawn" && K(this.greeter, "despawn");
	}
	addJoiningAgent(e, t, n, r, i, a) {
		let o = this.handoff.claim(a);
		this.addAgent(e, t, n, o ?? r, o !== null || void 0, i), o !== null && this.replaceGreeterWith(e);
	}
	replaceGreeterWith(e) {
		let t = this.characters.get(e), n = this.greeter;
		t && n && (t.x = n.x, t.y = n.y, t.tileCol = n.tileCol, t.tileRow = n.tileRow, t.dir = n.dir, t.state = n.state, t.path = n.path, t.moveProgress = n.moveProgress, t.state === M.TYPE && (t.isActive = !1, eo(t)), this.greeter = null, this.greeterStandInId = e);
	}
	greeterAnchor() {
		return this.greeter ? this.greeter : this.greeterStandInId === null ? null : this.characters.get(this.greeterStandInId) ?? null;
	}
	setGreeterCameraTarget(e) {
		this.greeterCameraCancelled || (this.greeterCameraTarget = e);
	}
	takeGreeterCameraSnap() {
		let e = this.greeterCameraSnap;
		return this.greeterCameraSnap = !1, e;
	}
	cancelGreeterCamera() {
		this.greeterCameraTarget = null, this.greeterCameraCancelled = !0;
	}
	breakCameraFollow() {
		this.clearCameraTarget(), this.cancelGreeterCamera();
	}
	followAgent(e) {
		this.cameraTarget = {
			kind: "agent",
			id: e
		};
	}
	clearCameraTarget() {
		this.cameraTarget = null;
	}
	selectAndFollow(e) {
		this.characters.has(e) && (this.selectedAgentId = e, this.followAgent(e));
	}
	followPiece(e) {
		this.selectedAgentId = null, this.cameraTarget = {
			kind: "piece",
			uid: e
		};
	}
	holdSpawn(e) {
		let t = this.characters.get(e);
		t && t.matrixEffect === "spawn" && (t.spawnHeld = !0);
	}
	releaseSpawn(e) {
		let t = this.characters.get(e);
		t && (t.spawnHeld = !1);
	}
	terminalOwnerOf(e) {
		return this.subagentMeta.get(e)?.parentAgentId ?? e;
	}
	removeAgent(e) {
		let t = this.characters.get(e);
		if (t && (this.visits.forget(e), t.matrixEffect !== "despawn")) {
			if (t.seatId) {
				let e = this.seats.get(t.seatId);
				e && (e.assigned = !1), t.seatId = null;
			}
			this.forgetSelection(e), t.spawnHeld ? this.characters.delete(e) : (K(t, "despawn"), t.bubbleType = null);
		}
	}
	forgetSelection(e) {
		this.selectedAgentId === e && (this.selectedAgentId = null), this.cameraFollowId === e && (this.cameraTarget = null);
	}
	seatOfPiece(e) {
		for (let [t, n] of this.seatWorkstations) if (n === e) return t;
		return null;
	}
	getSeatAtTile(e, t) {
		for (let [n, r] of this.seats) if (r.seatCol === e && r.seatRow === t) return n;
		return null;
	}
	syncAgent(e, t, n, r) {
		let i = this.characters.get(e);
		if (i && (t !== void 0 && (i.palette = t, i.repeat = n ?? 0), r !== void 0 && r !== i.seatId)) {
			let t = this.seats.get(r);
			t && !t.assigned && this.reassignSeat(e, r);
		}
	}
	setAgentWorktree(e, t) {
		for (let n of this.characters.values()) (n.id === e || n.isSubagent && n.parentAgentId === e) && (n.worktree = t);
	}
	setAgentNickname(e, t) {
		let n = this.characters.get(e);
		n && (n.nickname = t);
	}
	setAgentLook(e, t, n) {
		for (let r of this.characters.values()) (r.id === e || r.isSubagent && r.parentAgentId === e) && (r.palette = t, r.repeat = n);
	}
	reassignSeat(e, t) {
		let n = this.characters.get(e);
		if (!n) return;
		if (n.seatId) {
			let e = this.seats.get(n.seatId);
			e && (e.assigned = !1);
		}
		let r = this.seats.get(t);
		if (!r || r.assigned) return;
		r.assigned = !0, n.seatId = t;
		let i = this.withOwnSeatUnblocked(n, () => B(n.tileCol, n.tileRow, r.seatCol, r.seatRow, this.tileMap, this.blockedTiles));
		i.length > 0 ? (n.path = i, n.moveProgress = 0, n.state = M.WALK, n.frame = 0, n.frameTimer = 0) : (n.state = M.TYPE, n.dir = r.facingDir, n.frame = 0, n.frameTimer = 0, n.isActive || (n.seatTimer = 3 + Math.random() * 2));
	}
	reseatNextToLead(e, t) {
		let n = this.characters.get(e), r = this.characters.get(t);
		if (!n || !r) return;
		let i = jo(r, this.seats);
		if (!i) return;
		let a = this.closestSeatChoice(i.col, i.row);
		if (!a || a === n.seatId) return;
		let o = this.seats.get(a), s = Math.abs(o.seatCol - i.col) + Math.abs(o.seatRow - i.row), c = n.seatId ? this.seats.get(n.seatId) : void 0;
		s < (c ? Math.abs(c.seatCol - i.col) + Math.abs(c.seatRow - i.row) : Infinity) && this.reassignSeat(e, a);
	}
	sendToSeat(e) {
		let t = this.characters.get(e);
		if (!t || !t.seatId) return;
		this.visits.drop(t);
		let n = this.seats.get(t.seatId);
		if (!n) return;
		let r = this.withOwnSeatUnblocked(t, () => B(t.tileCol, t.tileRow, n.seatCol, n.seatRow, this.tileMap, this.blockedTiles));
		r.length > 0 ? (t.path = r, t.moveProgress = 0, t.state = M.WALK, t.frame = 0, t.frameTimer = 0) : (t.state = M.TYPE, t.dir = n.facingDir, t.frame = 0, t.frameTimer = 0, t.isActive || (t.seatTimer = 3 + Math.random() * 2));
	}
	walkToTile(e, t, n) {
		let r = this.characters.get(e);
		if (!r || r.isSubagent) return !1;
		if (!z(t, n, this.tileMap, this.blockedTiles)) {
			let e = this.ownSeatKey(r);
			if (!e || e !== `${t},${n}`) return !1;
		}
		let i = this.withOwnSeatUnblocked(r, () => B(r.tileCol, r.tileRow, t, n, this.tileMap, this.blockedTiles));
		return i.length !== 0 && (this.visits.drop(r), r.path = i, r.moveProgress = 0, r.state = M.WALK, r.frame = 0, r.frameTimer = 0, !0);
	}
	startBuildout(e, t, n) {
		let r = this.layout;
		this.rebuildFromLayout(e, n);
		let i = this.buildout.start(r, e, t.origin, n);
		i && (this.rebuildFurnitureInstances(), this.visits.sendBuilder(t.agentId, i.origin, i.duration));
	}
	shownLayout() {
		return this.buildout.layout() ?? this.layout;
	}
	shownTileMap() {
		return this.buildout.tileMap() ?? this.tileMap;
	}
	addSubagent(e, t) {
		let n = `${e}:${t}`;
		if (this.subagentIdMap.has(n)) return this.subagentIdMap.get(n);
		let r = this.nextSubagentId--, i = this.characters.get(e), a = i ? i.palette : 0, o = i ? i.repeat : 0, s = jo(i, this.seats) ?? {
			col: 0,
			row: 0
		}, c = s;
		this.walkableTiles.length > 0 && (c = this.closestTile(this.takenTiles({ plus: s }), Ho(s)) ?? this.walkableTiles[0]);
		let l = Ba(r, a, null, null, o);
		l.x = c.col * 16 + 8, l.y = c.row * 16 + 8, l.tileCol = c.col, l.tileRow = c.row, l.dir = this.helperFacing(i) ?? l.dir, l.isSubagent = !0, l.parentAgentId = e, l.worktree = i?.worktree;
		let u = this.resyncSubagentSpots.get(n);
		return u ? (this.resyncSubagentSpots.delete(n), Object.assign(l, u)) : K(l, "spawn"), this.characters.set(r, l), this.subagentIdMap.set(n, r), this.subagentMeta.set(r, {
			parentAgentId: e,
			parentToolId: t
		}), r;
	}
	removeSubagent(e, t) {
		let n = `${e}:${t}`, r = this.subagentIdMap.get(n);
		if (r === void 0) return;
		let i = this.characters.get(r);
		if (i) {
			if (i.matrixEffect === "despawn") {
				this.subagentIdMap.delete(n), this.subagentMeta.delete(r);
				return;
			}
			if (i.seatId) {
				let e = this.seats.get(i.seatId);
				e && (e.assigned = !1);
			}
			K(i, "despawn"), i.bubbleType = null;
		}
		this.subagentIdMap.delete(n), this.subagentMeta.delete(r), this.forgetSelection(r);
	}
	detachSubagentsForResync() {
		this.resyncSubagentSpots.clear();
		for (let [e, t] of this.subagentIdMap) {
			let n = this.characters.get(t);
			if (n && n.matrixEffect !== "despawn") {
				let { x: t, y: r, tileCol: i, tileRow: a, dir: o } = n;
				this.resyncSubagentSpots.set(e, {
					x: t,
					y: r,
					tileCol: i,
					tileRow: a,
					dir: o
				});
			}
			if (n?.seatId) {
				let e = this.seats.get(n.seatId);
				e && (e.assigned = !1);
			}
			this.characters.delete(t), this.forgetSelection(t);
		}
		this.subagentIdMap.clear(), this.subagentMeta.clear();
	}
	removeAllSubagents(e) {
		let t = [];
		for (let [n, r] of this.subagentIdMap) {
			let i = this.subagentMeta.get(r);
			if (i && i.parentAgentId === e) {
				let e = this.characters.get(r);
				if (e) {
					if (e.matrixEffect === "despawn") {
						this.subagentMeta.delete(r), t.push(n);
						continue;
					}
					if (e.seatId) {
						let t = this.seats.get(e.seatId);
						t && (t.assigned = !1);
					}
					K(e, "despawn"), e.bubbleType = null;
				}
				this.subagentMeta.delete(r), this.forgetSelection(r), t.push(n);
			}
		}
		for (let e of t) this.subagentIdMap.delete(e);
	}
	getSubagentId(e, t) {
		return this.subagentIdMap.get(`${e}:${t}`) ?? null;
	}
	setAgentActive(e, t) {
		let n = this.characters.get(e);
		if (n) {
			let e = !t && n.isActive;
			n.isActive = t, e && (n.seatTimer = -1, n.path = [], n.moveProgress = 0), this.rebuildFurnitureInstances();
		}
	}
	restAgent(e) {
		let t = this.characters.get(e);
		t && (t.isActive = !1, t.seatId && t.state === M.TYPE ? eo(t) : t.seatTimer = 0, this.rebuildFurnitureInstances());
	}
	pieceShownState(e) {
		return this.shownStates.get(e) ?? null;
	}
	rebuildFurnitureInstances(e = this.pieces.showingStates()) {
		this.shownStates = e;
		let t = this.shownLayout().furniture;
		if (e.size === 0) {
			this.furniture = ua(t);
			return;
		}
		let n = Math.floor(this.furnitureAnimTimer / Dr), r = t.map((t) => {
			let r = e.get(t.uid);
			if (!r) return t;
			let i = ta(t.type, r);
			if (!i || i === t.type) return t;
			let a = na(i);
			return a && a.length > 1 && (i = a[n % a.length]), {
				...t,
				type: i
			};
		});
		this.furniture = ua(r);
	}
	setAgentTool(e, t) {
		let n = this.characters.get(e);
		n && (n.currentTool = t);
	}
	showPermissionBubble(e) {
		let t = this.characters.get(e);
		t && (t.bubbleType = "permission", t.bubbleTimer = 0);
	}
	clearPermissionBubble(e) {
		let t = this.characters.get(e);
		t && t.bubbleType === "permission" && (t.bubbleType = null, t.bubbleTimer = 0);
	}
	showWaitingBubble(e, t = !1) {
		let n = this.characters.get(e);
		n && (n.bubbleType = "waiting", n.waitingAwaitingInput = t, n.bubbleTimer = 2);
	}
	dismissBubble(e) {
		let t = this.characters.get(e);
		t && t.bubbleType && (t.bubbleType === "permission" ? (t.bubbleType = null, t.bubbleTimer = 0) : t.bubbleType === "waiting" && (t.bubbleTimer = Math.min(t.bubbleTimer, kr)));
	}
	addPet(e) {
		if (typeof e.id != "string" || e.id.length === 0 || e.id.length > 128 || !Number.isInteger(e.petType) || e.petType < 0 || e.petType >= ga() || this.pets.some((t) => t.id === e.id) || this.walkableTiles.length === 0) return;
		let t = this.walkableTiles[Math.floor(Math.random() * this.walkableTiles.length)], n = po(e.id, e.petType, t.col, t.row);
		n.name = _a(e.petType), this.pets.push(n), this.syncLayoutPets();
	}
	removePet(e) {
		let t = this.pets.length;
		this.pets = this.pets.filter((t) => t.id !== e), this.pets.length !== t && this.syncLayoutPets();
	}
	getPets() {
		return this.pets.slice();
	}
	getActivePetTypes() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.pets) e.add(t.petType);
		return Array.from(e);
	}
	getPetAt(e, t) {
		let n = this.pets.slice().sort((e, t) => t.y - e.y);
		for (let r of n) {
			let n = r.x - 8, i = r.x + 8, a = r.y - 16, o = r.y;
			if (e >= n && e <= i && t >= a && t <= o) return r.id;
		}
		return null;
	}
	showPetBubble(e) {
		let t = this.pets.find((t) => t.id === e);
		t && (t.bubbleType = "heart", t.bubbleTimer = 2);
	}
	dismissPetBubble(e) {
		let t = this.pets.find((t) => t.id === e);
		t && t.bubbleType && (t.bubbleTimer = Math.min(t.bubbleTimer, kr));
	}
	rebuildPetsFromLayout(e) {
		let t = e.pets ?? [], n = new Set(t.map((e) => e.id));
		this.pets = this.pets.filter((e) => n.has(e.id));
		let r = new Set(this.pets.map((e) => e.id));
		for (let e of t) r.has(e.id) || this.addPet(e);
		this.syncLayoutPets();
	}
	syncLayoutPets() {
		this.layout.pets = this.pets.map((e) => ({
			id: e.id,
			petType: e.petType
		}));
	}
	setTeamInfo(e, t, n, r, i, a) {
		let o = this.characters.get(e);
		if (!o) return;
		let s = o.leadAgentId === void 0;
		o.teamName = t, o.agentName = n, o.isTeamLead = r, o.leadAgentId = i, a !== void 0 && (o.teamUsesTmux = a), i !== void 0 && (o.isHeadless = !1), s && i !== void 0 && !r && this.reseatNextToLead(e, i);
	}
	setHeadless(e, t) {
		let n = this.characters.get(e);
		n && (n.isHeadless = t);
	}
	setAgentContext(e, t, n) {
		let r = this.characters.get(e);
		r && Yi(t, n) !== null && (r.contextTokens = t, r.maxContextTokens = n, r.contextReported = !0);
	}
	update(e) {
		this.buildout.advance(e) && this.rebuildFurnitureInstances();
		let t = Math.floor(this.furnitureAnimTimer / Dr);
		this.furnitureAnimTimer += e, Math.floor(this.furnitureAnimTimer / .2) !== t && this.rebuildFurnitureInstances(), this.greeter && xa(this.greeter, e, !1), this.handoff.update(e), this.greeter && Ea(this.greeter, e) === "despawned" && (this.greeter = null);
		let n = [];
		for (let t of this.characters.values()) {
			xa(t, e, t.state === M.TYPE);
			let r = Ea(t, e);
			if (r !== "none") r === "despawned" && n.push(t.id);
			else {
				if (t.isSubagent) {
					let n = t.parentAgentId === null ? void 0 : this.characters.get(t.parentAgentId), r = jo(n, this.seats) ?? null;
					Xa(t, e, r, this.helperFacing(n), () => r ? this.helperSpot(t, r) : null, this.tileMap, this.blockedTiles);
				} else this.visits.step(t, e) || this.withOwnSeatUnblocked(t, () => Va(t, e, this.walkableTiles, this.seats, this.tileMap, this.blockedTiles));
				t.saying && (t.saying.left -= e, t.saying.left <= 0 && (t.saying = null)), t.bubbleType === "waiting" && (t.bubbleTimer -= e, t.bubbleTimer <= 0 && (t.bubbleType = null, t.bubbleTimer = 0));
			}
		}
		for (let e of n) this.characters.delete(e);
		let r = this.pieces.showingStates();
		Bo(r, this.shownStates) || this.rebuildFurnitureInstances(r);
		for (let t of this.pets) mo(t, e, this.walkableTiles, this.characters, this.tileMap, this.blockedTiles), t.bubbleType && (t.bubbleTimer -= e, t.bubbleTimer <= 0 && (t.bubbleType = null, t.bubbleTimer = 0));
	}
	getPersistableSeats() {
		let e = {};
		for (let t of this.characters.values()) t.isSubagent || (e[t.id] = {
			palette: t.palette,
			repeat: t.repeat,
			seatId: t.seatId
		});
		return e;
	}
	getCharacters() {
		let e = Array.from(this.characters.values());
		return this.greeter && e.push(this.greeter), e;
	}
	getCharacterAt(e, t) {
		let n = Array.from(this.characters.values()).sort((e, t) => t.y - e.y);
		for (let r of n) if (Wo(r, e, t)) return r.id;
		return null;
	}
	greeterAt(e, t) {
		return this.greeter !== null && Wo(this.greeter, e, t);
	}
};
function Wo(e, t, n) {
	if (e.matrixEffect === "despawn" || e.spawnHeld) return !1;
	let r = e.state === M.TYPE ? 6 : 0, i = e.y + r;
	return t >= e.x - 8 && t <= e.x + 8 && n >= i - 24 && n <= i;
}
// ../core/src/agentLabelSetting.ts
var Go = [
	"dot",
	"name",
	"teamRole",
	"activity",
	"directory",
	"branch",
	"gauge"
], Ko = {
	soundEnabled: !0,
	sound: {
		volume: 50,
		turnDone: !0,
		waitingForInput: !0,
		permissionRequest: !0
	},
	agentLabel: {
		resting: {
			statuses: [],
			parts: [...Go]
		},
		hovered: { parts: [...Go] },
		size: "normal",
		restingOpacity: 75,
		permissionBubble: !0
	},
	permissionMode: "auto",
	offeredPermissionModes: [],
	watchAllSessions: !1,
	ghostHeadlessAgents: !1,
	showAreas: !1,
	showHostDirectories: !1,
	uploadDirectory: null
};
function qo() {
	return Ko;
}
// src/office/floorTiles.ts
var Jo = Array.from({ length: 16 }, () => Array(16).fill(qn)), Yo = [];
function Xo(e) {
	Yo = e, Br();
}
function Zo(e) {
	let t = e - 1;
	return t < 0 ? null : t < Yo.length ? Yo[t] : Yo.length === 0 && e >= 1 ? Jo : null;
}
function Qo() {
	return !0;
}
function $o(e, t) {
	let n = `floor-${e}-${t.h}-${t.s}-${t.b}-${t.c}`, r = Zo(e);
	return r ? zr(n, r, {
		...t,
		colorize: !0
	}) : Array.from({ length: 16 }, () => Array(16).fill(vr));
}
// src/office/projection.ts
function es(e, t, n, r, i, a, o) {
	let s = n * 16 * i, c = r * 16 * i;
	return {
		offsetX: Math.floor((e - s) / 2) + Math.round(a),
		offsetY: Math.floor((t - c) / 2) + Math.round(o)
	};
}
// src/office/sprites/carpetTiles.ts
var ts = [], ns = [], rs = /* @__PURE__ */ new Map();
function is(e) {
	ts = e, rs.clear(), ns = e.map((e) => ds(e));
}
function as() {
	return ts.length > 0;
}
function os(e) {
	return `${e.h}|${e.s}|${e.b}|${e.c}|${+!!e.colorize}`;
}
function ss(e, t) {
	return `${os(e)}#${os(t)}`;
}
function cs(e, t, n, r, i, a, o = xr, s = Sr, c = ss(o, s)) {
	if (n < 0 || n >= ts.length) return null;
	let l = ls(e, t, n, r, i, a, c);
	if (l === 0) return null;
	let u = ts[n]?.[l];
	if (!u) return null;
	let d = ns[n];
	return !d || !d.mainRgb ? null : ps(`${n}:${l}:${c}`, u, d, o, s);
}
function ls(e, t, n, r, i, a, o) {
	let s = 0;
	return us(e - 1, t - 1, n, r, i, a, o) && (s |= 1), us(e, t - 1, n, r, i, a, o) && (s |= 2), us(e, t, n, r, i, a, o) && (s |= 4), us(e - 1, t, n, r, i, a, o) && (s |= 8), s;
}
function us(e, t, n, r, i, a, o) {
	if (e < 0 || t < 0 || e >= i || t >= a) return !1;
	let s = r[t * i + e];
	return !(!s || s.variant !== n || o !== void 0 && ss(s.color ?? xr, s.accentColor ?? Sr) !== o);
}
function ds(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (n) for (let e of n) for (let n of e) {
		if (n === "") continue;
		let e = n.length === 9 ? n.slice(0, 7) : n;
		t.add(e);
	}
	if (t.size === 0) return {
		mainRgb: null,
		accentRgb: null
	};
	let n = [...t].sort((e, t) => fs(e) - fs(t));
	return n.length === 1 ? {
		mainRgb: n[0],
		accentRgb: n[0]
	} : {
		mainRgb: n[0],
		accentRgb: n[n.length - 1]
	};
}
function fs(e) {
	let t = parseInt(e.slice(1, 3), 16), n = parseInt(e.slice(3, 5), 16), r = parseInt(e.slice(5, 7), 16);
	return .299 * t + .587 * n + .114 * r;
}
function ps(e, t, n, r, i) {
	let a = rs.get(e);
	if (a) return a;
	if (!n.mainRgb) return null;
	let o = n.accentRgb ?? n.mainRgb, s = ms(t, n.mainRgb), c = ms(t, o), l = hs(qr(s, r), qr(c, i));
	return rs.set(e, l), l;
}
function ms(e, t) {
	return e.map((e) => e.map((e) => e === "" ? "" : (e.length === 9 ? e.slice(0, 7) : e) === t ? e : ""));
}
function hs(e, t) {
	let n = e.length, r = Array(n);
	for (let i = 0; i < n; i++) {
		let n = e[i], a = t[i], o = n.length, s = Array(o);
		for (let e = 0; e < o; e++) {
			let t = a[e];
			s[e] = t === "" ? n[e] : t;
		}
		r[i] = s;
	}
	return r;
}
// src/office/sprites/spriteCache.ts
var gs = /* @__PURE__ */ new Map(), _s = /* @__PURE__ */ new WeakMap();
function vs(e) {
	let t = _s.get(e);
	if (t) return t;
	let n = e.length, r = e[0].length, i = [];
	for (let e = 0; e < n + 2; e++) i.push(Array(r + 2).fill(""));
	for (let t = 0; t < n; t++) for (let n = 0; n < r; n++) {
		if (e[t][n] === "") continue;
		let r = t + 1, a = n + 1;
		i[r - 1][a] === "" && (i[r - 1][a] = k), i[r + 1][a] === "" && (i[r + 1][a] = k), i[r][a - 1] === "" && (i[r][a - 1] = k), i[r][a + 1] === "" && (i[r][a + 1] = k);
	}
	for (let t = 0; t < n; t++) for (let n = 0; n < r; n++) e[t][n] !== "" && (i[t + 1][n + 1] = "");
	return _s.set(e, i), i;
}
function X(e, t) {
	let n = gs.get(t);
	n || (n = /* @__PURE__ */ new WeakMap(), gs.set(t, n));
	let r = n.get(e);
	if (r) return r;
	let i = e.length, a = e[0].length, o = document.createElement("canvas");
	o.width = a * t, o.height = i * t;
	let s = o.getContext("2d");
	s.imageSmoothingEnabled = !1;
	for (let n = 0; n < i; n++) for (let r = 0; r < a; r++) {
		let i = e[n][r];
		i !== "" && (s.fillStyle = i, s.fillRect(r * t, n * t, t, t));
	}
	return n.set(e, o), o;
}
// src/office/wallTiles.ts
var Z = [], Q = [];
function ys(e) {
	Z = e, Q = e.map(Es), ws.clear();
}
var bs = 1, xs = 2, Ss = 4, Cs = 8, ws = /* @__PURE__ */ new Map();
function Ts(e, t, n) {
	let r = Z[e][t];
	if (n === 0) return r;
	let i = `${e}:${t}:${n}`, a = ws.get(i);
	if (a) return a;
	let o = r.length - Q[e], s = r.map((e) => [...e]), c = (s[0]?.length ?? 0) - 1, l = (e, t, n, r) => {
		for (let i = Math.max(0, n); i < Math.min(s.length, r); i++) s[i][e] !== "" && (s[i][e] = s[i][t]);
	};
	return n & bs && l(c, c - 1, o, o + 1), n & Cs && l(0, 1, o, o + 1), n & xs && l(c, c - 1, o + 8, s.length), n & Ss && l(0, 1, o + 8, s.length), ws.set(i, s), s;
}
function Es(e) {
	let t = e[0] ?? [], n = t.findIndex((e) => e.some((e) => e !== ""));
	return n === -1 ? 0 : t.length - n;
}
function Ds() {
	return Z.length > 0;
}
function Os(e, t) {
	let n = wa(e, t);
	return n >= 0 && n < Z.length ? n : 0;
}
function ks(e, t, n, r) {
	return zr(`wall-${e}-${t}-s${n}-${r.h}-${r.s}-${r.b}-${r.c}`, Ts(e, t, n), {
		...r,
		colorize: !0
	});
}
function As(e, t, n, r) {
	let i = n.length, a = i > 0 ? n[0].length : 0, o = Q[r(e, t)], s = (e, t) => n[t][e] === A.WALL && Q[r(e, t)] === o, c = t > 0 && s(e, t - 1), l = e < a - 1 && s(e + 1, t), u = t < i - 1 && s(e, t + 1), d = e > 0 && s(e - 1, t), f = !!c | (l ? 2 : 0) | (u ? 4 : 0) | (d ? 8 : 0), p = 0;
	return c && l && s(e + 1, t - 1) && (p |= bs), u && l && s(e + 1, t + 1) && (p |= xs), u && d && s(e - 1, t + 1) && (p |= Ss), c && d && s(e - 1, t - 1) && (p |= Cs), {
		mask: f,
		seams: p
	};
}
function js(e, t) {
	if (Z.length === 0) return [];
	let n = e.length, r = n > 0 ? e[0].length : 0, { cols: i, tileColors: a } = t, o = (e, n) => Os(t, n * i + e), s = [];
	for (let t = 0; t < n; t++) for (let n = 0; n < r; n++) {
		if (e[t][n] !== A.WALL) continue;
		let r = o(n, t), { mask: c, seams: l } = As(n, t, e, o);
		if (!Z[r][c]) continue;
		let u = Ts(r, c, l), d = a?.[t * i + n], f = d ? ks(r, c, l, d) : u;
		s.push({
			sprite: f,
			x: n * 16,
			y: t * 16 + 16 - u.length,
			zY: (t + 1) * 16
		});
	}
	return s;
}
function Ms(e) {
	let { h: t, s: n, b: r, c: i } = e, a = .5;
	if (i !== 0) {
		let e = (100 + i) / 100;
		a = .5 + (a - .5) * e;
	}
	r !== 0 && (a += r / 200), a = Math.max(0, Math.min(1, a));
	let o = n / 100, s = (1 - Math.abs(2 * a - 1)) * o, c = t / 60, l = s * (1 - Math.abs(c % 2 - 1)), u, d, f;
	c < 1 ? (u = s, d = l, f = 0) : c < 2 ? (u = l, d = s, f = 0) : c < 3 ? (u = 0, d = s, f = l) : c < 4 ? (u = 0, d = l, f = s) : c < 5 ? (u = l, d = 0, f = s) : (u = s, d = 0, f = l);
	let p = a - s / 2, m = (e) => Math.max(0, Math.min(255, Math.round((e + p) * 255)));
	return `#${m(u).toString(16).padStart(2, "0")}${m(d).toString(16).padStart(2, "0")}${m(f).toString(16).padStart(2, "0")}`;
}
// src/office/engine/matrixEffect.ts
function Ns(e, t, n) {
	let r = Math.floor(n * 30);
	return (e * 7 + t * 13 + r * 31 & 255) < 180;
}
function Ps(e, t, n, r, i, a) {
	t.matrixEffect && Fs(e, n, r, i, a, {
		kind: t.matrixEffect,
		timer: t.matrixEffectTimer,
		seeds: t.matrixEffectSeeds,
		cols: 16,
		rows: 24
	});
}
function Fs(e, t, n, r, i, a) {
	let o = a.timer / O, s = a.kind === "spawn", c = a.timer, l = a.rows ?? t.length, u = a.cols ?? t[0]?.length ?? 0, d = a.seeds, f = l + 6;
	for (let a = 0; a < u; a++) {
		let u = (d.length > 0 ? d[a % d.length] : 0) * En, p = Math.max(0, Math.min(1, (o - u) / (1 - En))) * f;
		for (let o = 0; o < l; o++) {
			let l = t[o]?.[a], u = l && l !== "", d = p - o, f = n + a * i, m = r + o * i;
			if (s) {
				if (d < 0) continue;
				if (d < 1) e.fillStyle = Dn, e.fillRect(f, m, i, i);
				else if (d < 6) {
					let t = d / 6;
					if (u) {
						e.fillStyle = l, e.fillRect(f, m, i, i);
						let n = (1 - t) * jn;
						Ns(a, o, c) && (e.fillStyle = On(n), e.fillRect(f, m, i, i));
					} else if (Ns(a, o, c)) {
						let n = (1 - t) * Mn;
						e.fillStyle = t < .33 ? On(n) : t < .66 ? kn(n) : An(n), e.fillRect(f, m, i, i);
					}
				} else u && (e.fillStyle = l, e.fillRect(f, m, i, i));
			} else if (d < 0) u && (e.fillStyle = l, e.fillRect(f, m, i, i));
			else if (d < 1) e.fillStyle = Dn, e.fillRect(f, m, i, i);
			else if (d < 6 && Ns(a, o, c)) {
				let t = d / 6, n = (1 - t) * Mn;
				e.fillStyle = t < .33 ? On(n) : t < .66 ? kn(n) : An(n), e.fillRect(f, m, i, i);
			}
		}
	}
}
// src/office/engine/buildoutRender.ts
function Is(e, t, n, r, i) {
	if (!Qo()) return;
	let a = 16 * i, { before: o } = t;
	for (let s of t.dissolving) {
		if (s.kind !== "floor") continue;
		let t = s.row * o.cols + s.col;
		Fs(e, $o(o.tiles[t], o.tileColors?.[t] ?? br), n + s.col * a, r + s.row * a, i, {
			kind: "despawn",
			timer: s.timer,
			seeds: s.seeds
		});
	}
}
var Ls = /* @__PURE__ */ new WeakMap();
function Rs(e) {
	let { before: t, beforeTileMap: n } = e, r = Ls.get(t);
	if (!r) {
		let e = /* @__PURE__ */ new Map();
		for (let n of ua(t.furniture)) n.uid && e.set(n.uid, n.mirrored ? {
			...n,
			mirrored: !1,
			sprite: n.sprite.map((e) => [...e].reverse())
		} : n);
		r = {
			walls: null,
			furniture: e
		}, Ls.set(t, r);
	}
	if (!r.walls && Ds() && e.dissolving.some((e) => e.kind === "wall")) {
		r.walls = /* @__PURE__ */ new Map();
		for (let e of js(n, t)) r.walls.set(`${e.x / 16},${e.zY / 16 - 1}`, e);
	}
	return r;
}
function zs(e) {
	let t = [], n = Rs(e);
	for (let r of e.dissolving) {
		let e = r.kind === "wall" ? n.walls?.get(`${r.col},${r.row}`) : r.kind === "furniture" ? n.furniture.get(r.item.uid) : void 0;
		e && t.push({
			instance: e,
			timer: r.timer,
			seeds: r.seeds
		});
	}
	return t;
}
// src/components/ui/pixelGrid.ts
function Bs(e, t = 0) {
	let n = [];
	return e.forEach((e, r) => {
		let i = -1;
		for (let a = 0; a <= e.length; a++) {
			let o = e[a] === "#";
			o && i < 0 && (i = a), !o && i >= 0 && (n.push([
				t + i,
				r,
				a - i
			]), i = -1);
		}
	}), n;
}
function Vs(e) {
	let t = Infinity, n = -1, r = Infinity, i = -1;
	return e.forEach((e, a) => {
		for (let o = 0; o < e.length; o++) e[o] === "#" && (t = Math.min(t, o), n = Math.max(n, o), r = Math.min(r, a), i = Math.max(i, a));
	}), {
		minX: t,
		maxX: n,
		minY: r,
		maxY: i
	};
}
// src/components/ui/pixelIcons.ts
var Hs = {
	flag: [
		"##......",
		"######..",
		"#######.",
		"######..",
		"##......",
		"#.......",
		"#.......",
		"#......."
	],
	characters: [
		"..####..",
		".######.",
		".######.",
		".#.##.#.",
		".#.##.#.",
		"..####..",
		".######.",
		"########"
	],
	dot: [
		"..####..",
		".######.",
		"########",
		"########",
		"########",
		"########",
		".######.",
		"..####.."
	],
	layout: [
		"########",
		"#..#...#",
		"#..#...#",
		"#......#",
		"##.#####",
		"#......#",
		"#......#",
		"########"
	],
	erase: [
		"....##..",
		"...####.",
		"..######",
		".#..###.",
		"#....#..",
		".#..#...",
		"..##....",
		"...#####"
	],
	export: [
		"...##...",
		"..####..",
		".######.",
		"...##...",
		"...##...",
		"#..##..#",
		"#......#",
		"########"
	],
	import: [
		"...##...",
		"...##...",
		".######.",
		"..####..",
		"...##...",
		"#......#",
		"#......#",
		"########"
	],
	settings: [
		"...##...",
		".#.##.#.",
		"..####..",
		"###..###",
		"###..###",
		"..####..",
		".#.##.#.",
		"...##..."
	],
	undo: [
		"..#.....",
		".##.....",
		"#######.",
		".##....#",
		"..#....#",
		".......#",
		"......#.",
		"..####.."
	],
	redo: [
		".....#..",
		".....##.",
		".#######",
		"#....##.",
		"#....#..",
		"#.......",
		".#......",
		"..####.."
	],
	save: [
		"#######.",
		"#.###.##",
		"#.#.#..#",
		"#.###..#",
		"#......#",
		"#.####.#",
		"#.#..#.#",
		"########"
	],
	reset: [
		"..###.#.",
		".#...##.",
		"#...###.",
		"#.......",
		"#......#",
		"#......#",
		".#....#.",
		"..####.."
	],
	plus: [
		"...##...",
		"...##...",
		"...##...",
		"########",
		"########",
		"...##...",
		"...##...",
		"...##..."
	],
	close: [
		"........",
		".#...#..",
		"..#.#...",
		"...#....",
		"..#.#...",
		".#...#..",
		"........",
		"........"
	],
	pencil: [
		"......##",
		".....###",
		"....###.",
		"...###..",
		"..###...",
		".###....",
		".##.....",
		"#......."
	],
	check: [
		"........",
		"......##",
		"......##",
		".....##.",
		"##..###.",
		"######..",
		".####...",
		"..##...."
	],
	more: [
		"........",
		"........",
		"........",
		"##.##.##",
		"##.##.##",
		"........",
		"........",
		"........"
	],
	prev: [
		".....#..",
		"....##..",
		"...###..",
		"..####..",
		"..####..",
		"...###..",
		"....##..",
		".....#.."
	],
	sidebarShut: [
		"########",
		"#.#....#",
		"#.#....#",
		"#.#....#",
		"#.#....#",
		"#.#....#",
		"#.#....#",
		"########"
	],
	sidebar: [
		"########",
		"###....#",
		"###....#",
		"###....#",
		"###....#",
		"###....#",
		"###....#",
		"########"
	],
	menu: [
		"########",
		"########",
		"........",
		"########",
		"########",
		"........",
		"########",
		"########"
	],
	terminal: [
		"##......",
		".##.....",
		"..##....",
		"...##...",
		"..##....",
		".##.....",
		"##..####",
		"....####"
	],
	history: [
		"..####..",
		".#....#.",
		"#..#...#",
		"#..#...#",
		"#..###.#",
		"#......#",
		".#....#.",
		"..####.."
	],
	office: [
		"...##...",
		"..####..",
		".######.",
		"########",
		".######.",
		".##..##.",
		".##..##.",
		".##..##."
	],
	down: [
		"........",
		"........",
		"########",
		".######.",
		"..####..",
		"...##...",
		"........",
		"........"
	],
	hide: [
		"........",
		"..##....",
		"...##...",
		"....##..",
		"....##..",
		"...##...",
		"..##....",
		"........"
	],
	next: [
		"..#.....",
		"..##....",
		"..###...",
		"..####..",
		"..####..",
		"..###...",
		"..##....",
		"..#....."
	],
	pause: [
		".##..##.",
		".##..##.",
		".##..##.",
		".##..##.",
		".##..##.",
		".##..##.",
		".##..##.",
		".##..##."
	],
	skip: [
		".#...##.",
		".##..##.",
		".###.##.",
		".######.",
		".######.",
		".###.##.",
		".##..##.",
		".#...##."
	],
	speaker: [
		"...#....",
		"..##..#.",
		"####.#.#",
		"####.#.#",
		"####.#.#",
		"####.#.#",
		"..##..#.",
		"...#...."
	],
	speakerMuted: [
		"...#....",
		"..##....",
		"####.#.#",
		"####..#.",
		"####.#.#",
		"####....",
		"..##....",
		"...#...."
	],
	warning: [
		"...##...",
		"..####..",
		"..#..#..",
		".##..##.",
		".##..##.",
		"########",
		"###..###",
		"########"
	],
	arrows: [
		"....##....",
		"...####...",
		"..........",
		".#......#.",
		"##..##..##",
		"##..##..##",
		".#......#.",
		"..........",
		"...####...",
		"....##...."
	],
	zoomIn: [
		"........",
		"...##...",
		"...##...",
		".######.",
		".######.",
		"...##...",
		"...##...",
		"........"
	],
	zoomOut: [
		"........",
		"........",
		"........",
		".######.",
		".######.",
		"........",
		"........",
		"........"
	],
	trash: [
		"...##...",
		".######.",
		"........",
		".######.",
		".#.##.#.",
		".#.##.#.",
		".#.##.#.",
		".######."
	],
	worktree: [
		"##...##.",
		"##...##.",
		".#...#..",
		".#..#...",
		".#.#....",
		".##.....",
		"##......",
		"##......"
	],
	search: [
		".####...",
		"#....#..",
		"#....#..",
		"#....#..",
		"#....#..",
		".####...",
		".....##.",
		"......##"
	],
	discord: [
		"..##...##..",
		".#########.",
		"###########",
		"##..###..##",
		"##..###..##",
		"###########",
		".###...###.",
		"..#.....#.."
	]
};
// src/components/ui/pixelSnap.ts
function Us(e, t) {
	return Math.max(1, Math.floor(e * t + 1e-6));
}
// src/office/engine/selectionButtons.ts
function Ws(e) {
	let t = Us(2, e), n = Math.round(4 * e);
	return {
		unit: t,
		pad: n,
		size: Hs.close.length * t + n * 2,
		shadow: Math.max(1, Math.round(2 * e)),
		gap: Math.round(4 * e)
	};
}
function Gs({ col: e, row: t, w: n, h: r, offsetX: i, offsetY: a, zoom: o, rotatable: s, centered: c }, { size: l, gap: u }) {
	let d = 16 * o, f = a + t * d - u - l, p = f >= u ? f : a + (t + r) * d + u, m = s ? l * 2 + u : l, h = c ? i + (e + n / 2) * d + m / 2 : i + (e + n) * d, g = Math.max(h, m + u);
	return {
		delete: {
			x: g - l,
			y: p
		},
		rotate: s ? {
			x: g - l * 2 - u,
			y: p
		} : null
	};
}
function Ks(e, t, { size: n }) {
	return e = Math.round(e), t = Math.round(t), {
		cx: e + n / 2,
		cy: t + n / 2,
		half: n / 2
	};
}
// src/office/engine/editorOverlay.ts
function qs(e, t, n, r, i, a, o) {
	let s = 16 * r;
	e.strokeStyle = Zn, e.lineWidth = 1, e.beginPath();
	for (let r = 0; r <= i; r++) {
		let i = t + r * s + .5;
		e.moveTo(i, n), e.lineTo(i, n + a * s);
	}
	for (let r = 0; r <= a; r++) {
		let a = n + r * s + .5;
		e.moveTo(t, a), e.lineTo(t + i * s, a);
	}
	if (e.stroke(), o) {
		e.save(), e.strokeStyle = Qn, e.lineWidth = 1, e.setLineDash($n);
		for (let r = 0; r < a; r++) for (let a = 0; a < i; a++) o[r]?.[a] === A.VOID && e.strokeRect(t + a * s + .5, n + r * s + .5, s - 1, s - 1);
		e.restore();
	}
}
function Js(e, t, n, r, i, a, o, s) {
	let c = 16 * r;
	e.save();
	let l = [];
	for (let e = -1; e <= i; e++) l.push({
		c: e,
		r: -1
	}), l.push({
		c: e,
		r: a
	});
	for (let e = 0; e < a; e++) l.push({
		c: -1,
		r: e
	}), l.push({
		c: i,
		r: e
	});
	for (let { c: r, r: i } of l) {
		let a = t + r * c, l = n + i * c, u = r === o && i === s;
		u && (e.fillStyle = er, e.fillRect(a, l, c, c)), e.strokeStyle = u ? tr : nr, e.lineWidth = 1, e.setLineDash($n), e.strokeRect(a + .5, l + .5, c - 1, c - 1);
	}
	e.restore();
}
function Ys(e, t, n, r, i, a, o, s) {
	if (t.length === 0) return;
	let c = 16 * a, l = Math.max(1, Math.round(a * dr)), u = new Set(t);
	e.save(), e.fillStyle = s;
	for (let a of t) {
		let t = a % n, o = (a - t) / n;
		e.fillRect(r + t * c, i + o * c, c, c);
	}
	e.fillStyle = o;
	for (let a of t) {
		let t = a % n, o = (a - t) / n, s = r + t * c, d = i + o * c;
		o !== 0 && u.has(a - n) || e.fillRect(s, d, c, l), u.has(a + n) || e.fillRect(s, d + c - l, c, l), t !== 0 && u.has(a - 1) || e.fillRect(s, d, l, c), t !== n - 1 && u.has(a + 1) || e.fillRect(s + c - l, d, l, c);
	}
	e.restore();
}
function Xs(e, t, n, r, i, a, o, s, c = !1) {
	let l = X(t, s), u = a + n * 16 * s, d = o + r * 16 * s;
	e.save(), e.globalAlpha = Un, c ? (e.translate(u + l.width, d), e.scale(-1, 1), e.drawImage(l, 0, 0)) : e.drawImage(l, u, d), e.restore(), e.save(), e.globalAlpha = Wn, e.fillStyle = i ? rr : ir, e.fillRect(u, d, l.width, l.height), e.restore();
}
function Zs(e, t, n, r, i, a, o, s) {
	let c = 16 * s, l = a + t * c, u = o + n * c;
	e.save(), e.strokeStyle = ar, e.lineWidth = 2, e.setLineDash(Gn), e.strokeRect(l + 1, u + 1, r * c - 2, i * c - 2), e.restore();
}
function Qs(e, t, n, r, i, a) {
	let { unit: o, size: s, shadow: c } = t, l = Hs[i], u = Ks(n.x, n.y, t), d = a === "pressed" ? Math.ceil(c / 2) : 0, f = Math.round(n.x) + d, p = Math.round(n.y) + d, { minX: m, maxX: h, minY: g, maxY: _ } = Vs(l), v = f + Math.round((s - (h - m + 1) * o) / 2) - m * o, ee = p + Math.round((s - (_ - g + 1) * o) / 2) - g * o;
	e.save(), e.fillStyle = _r, e.fillRect(f + c - d, p + c - d, s, s), e.fillStyle = a === "idle" ? r.idle : r.lit, e.fillRect(f, p, s, s), e.fillStyle = gr;
	for (let [t, n, r] of Bs(l)) e.fillRect(v + t * o, ee + n * o, r * o, o);
	return e.restore(), u;
}
function $s(e, t, n, r) {
	let i = (e) => r === e ? "pressed" : n === e && r === null ? "hover" : "idle", a = Ws(window.devicePixelRatio || 1), o = Gs(t, a);
	return {
		deleteButton: Qs(e, a, o.delete, {
			idle: fr,
			lit: mr
		}, "close", i("delete")),
		rotateButton: o.rotate ? Qs(e, a, o.rotate, {
			idle: pr,
			lit: hr
		}, "reset", i("rotate")) : null
	};
}
function ec(e, t, n) {
	let { cols: r, rows: i, offsetX: a, offsetY: o, zoom: s, tileMap: c } = n;
	t.showGrid && qs(e, a, o, s, r, i, c), t.showGhostBorder && Js(e, a, o, s, r, i, t.ghostBorderHoverCol, t.ghostBorderHoverRow), Ys(e, t.sectionHoverTiles, r, a, o, s, cr, lr), Ys(e, t.sectionTiles, r, a, o, s, or, sr);
	for (let n of t.ghosts) Xs(e, n.sprite, n.col, n.row, t.ghostValid, a, o, s, n.mirrored);
	if (t.marquee) {
		let n = 16 * s, { col: r, row: i, w: c, h: l } = t.marquee;
		e.save(), e.fillStyle = ur, e.fillRect(a + r * n, o + i * n, c * n, l * n), e.restore(), Zs(e, r, i, c, l, a, o, s);
	}
	for (let n of t.extraSelections) Zs(e, n.col, n.row, n.w, n.h, a, o, s);
	if (t.hasSelection) {
		Zs(e, t.selectedCol, t.selectedRow, t.selectedW, t.selectedH, a, o, s);
		let n = $s(e, {
			...t.selectionBox ? {
				...t.selectionBox,
				centered: !0
			} : {
				col: t.selectedCol,
				row: t.selectedRow,
				w: t.selectedW,
				h: t.selectedH
			},
			offsetX: a,
			offsetY: o,
			zoom: s,
			rotatable: t.isRotatable
		}, t.hoveredButton, t.pressedButton);
		t.deleteButtonBounds = n.deleteButton, t.rotateButtonBounds = n.rotateButton;
	} else t.deleteButtonBounds = null, t.rotateButtonBounds = null;
}
// src/office/engine/renderer.ts
function tc(e, t, n, r, i, a, o) {
	if (!as() || !t || t.length === 0) return;
	let s = 16 * o, c = s / 2;
	for (let l = 0; l <= r; l++) for (let u = 0; u <= n; u++) {
		let d = /* @__PURE__ */ new Map(), f = [
			{
				col: u - 1,
				row: l - 1
			},
			{
				col: u,
				row: l - 1
			},
			{
				col: u,
				row: l
			},
			{
				col: u - 1,
				row: l
			}
		];
		for (let e of f) {
			if (e.col < 0 || e.row < 0 || e.col >= n || e.row >= r) continue;
			let i = t[e.row * n + e.col];
			if (!i) continue;
			let a = i.color ?? xr, o = i.accentColor ?? Sr, s = ss(a, o), c = `${i.variant}:${s}`, l = i.order ?? 0, u = d.get(c);
			(!u || l > u.order) && d.set(c, {
				variant: i.variant,
				color: a,
				accentColor: o,
				paletteKey: s,
				order: l
			});
		}
		if (d.size === 0) continue;
		let p = [...d.values()].sort((e, t) => e.order - t.order);
		for (let { variant: d, color: f, accentColor: m, paletteKey: h } of p) {
			let p = cs(u, l, d, t, n, r, f, m, h);
			if (!p) continue;
			let g = X(p, o);
			e.drawImage(g, i + u * s - c, a + l * s - c);
		}
	}
}
function nc(e, t, n, r, i, a, o, s, c) {
	if (!t || t.length === 0 || !n || n.length === 0) return;
	let l = 16 * s, u = /* @__PURE__ */ new Map();
	for (let e of n) u.set(e.label, e.color);
	e.save();
	for (let n = 0; n < i; n++) for (let i = 0; i < r; i++) {
		let s = t[n * r + i];
		if (!s) continue;
		let d = u.get(s);
		d && (e.globalAlpha = c === s ? Cr * wr : Cr, e.fillStyle = d, e.fillRect(a + i * l, o + n * l, l, l));
	}
	e.restore();
}
function rc(e, t, n, r, i, a, o, s) {
	if (!t || t.length === 0 || !n || n.length === 0) return;
	let c = 16 * s, l = /* @__PURE__ */ new Map();
	for (let e of n) l.set(e.label, e.color);
	let u = /* @__PURE__ */ new Map();
	for (let e = 0; e < i; e++) for (let n = 0; n < r; n++) {
		let i = t[e * r + n];
		if (!i) continue;
		let a = u.get(i);
		a ? (a.sumX += n, a.sumY += e, a.count += 1) : u.set(i, {
			sumX: n,
			sumY: e,
			count: 1
		});
	}
	if (u.size === 0) return;
	let d = Math.max(14 * s, 12);
	e.save(), e.font = `bold ${d}px 'FS Pixel Sans'`, e.textAlign = "center", e.textBaseline = "middle";
	for (let [t, n] of u) {
		let r = a + (n.sumX / n.count + .5) * c, i = o + (n.sumY / n.count + .5) * c;
		e.globalAlpha = Er, e.fillStyle = Tr, e.fillText(t, r + 1, i + 1), e.globalAlpha = 1, e.fillStyle = l.get(t) ?? "#ffffff", e.fillText(t, r, i);
	}
	e.restore();
}
function ic(e, t, n, r, i, a, o) {
	let s = 16 * i, c = Qo(), l = t.length, u = l > 0 ? t[0].length : 0, d = o ?? u;
	for (let o = 0; o < l; o++) for (let l = 0; l < u; l++) {
		let u = t[o][l];
		if (u === A.VOID) continue;
		if (u === A.WALL || !c) {
			if (u === A.WALL) {
				let t = o * d + l, n = a?.[t];
				e.fillStyle = n ? Ms(n) : yr;
			} else e.fillStyle = qn;
			e.fillRect(n + l * s, r + o * s, s, s);
			continue;
		}
		let f = o * d + l, p = X($o(u, a?.[f] ?? br), i);
		e.drawImage(p, n + l * s, r + o * s);
	}
}
function ac(e, t, n, r, i, a, o, s = [], c = []) {
	let { selectedAgentId: l, hoveredAgentId: u } = o, d = o.hoveredPieceUid ?? null, f = [];
	for (let e of c) {
		let { instance: t, timer: n, seeds: o } = e, s = t.sprite, c = r + t.x * a, l = i + t.y * a;
		f.push({
			zY: t.zY,
			draw: (e) => Fs(e, s, c, l, a, {
				kind: "despawn",
				timer: n,
				seeds: o
			})
		});
	}
	for (let e of t) {
		let t = X(e.sprite, a), n = r + e.x * a, o = i + e.y * a;
		if (d !== null && e.uid === d) {
			let r = X(vs(e.sprite), a), i = e.mirrored === !0;
			f.push({
				zY: e.zY - zn,
				draw: (e) => {
					e.save(), e.globalAlpha = Vn, i ? (e.translate(n + t.width + a, o - a), e.scale(-1, 1), e.drawImage(r, 0, 0)) : e.drawImage(r, n - a, o - a), e.restore();
				}
			});
		}
		e.mirrored ? f.push({
			zY: e.zY,
			draw: (e) => {
				e.save(), e.translate(n + t.width, o), e.scale(-1, 1), e.drawImage(t, 0, 0), e.restore();
			}
		}) : f.push({
			zY: e.zY,
			draw: (e) => {
				e.drawImage(t, n, o);
			}
		});
	}
	for (let e of n) {
		if (e.spawnHeld) continue;
		let t = $a(e, ci(e.palette, e.repeat, e.blinkShut > 0)), n = X(t, a), o = e.state === M.TYPE ? 6 : 0, s = Math.round(r + e.x * a - n.width / 2), c = Math.round(i + (e.y + o) * a - n.height), d = e.y + 8 + Rn, p = e.isHeadless && qo().ghostHeadlessAgents ? Hn : 1;
		if (e.matrixEffect) {
			let n = s, r = c, i = t, o = e;
			f.push({
				zY: d,
				draw: (e) => {
					e.save(), e.globalAlpha = p, Ps(e, o, i, n, r, a), e.restore();
				}
			});
			continue;
		}
		let m = l !== null && e.id === l, h = u !== null && e.id === u;
		if (m || h) {
			let e = m ? 1 : Bn, n = X(vs(t), a), r = s - a, i = c - a;
			f.push({
				zY: d - zn,
				draw: (t) => {
					t.save(), t.globalAlpha = e, t.drawImage(n, r, i), t.restore();
				}
			});
		}
		f.push({
			zY: d,
			draw: (e) => {
				p === 1 ? e.drawImage(n, s, c) : (e.save(), e.globalAlpha = p, e.drawImage(n, s, c), e.restore());
			}
		});
	}
	for (let e of s) {
		let t = ho(e, ha(e.petType));
		if (!t) continue;
		let n = X(t, a), o = Math.round(r + e.x * a - n.width / 2), s = Math.round(i + e.y * a - n.height), c = e.y + 8;
		f.push({
			zY: c,
			draw: (e) => {
				e.drawImage(n, o, s);
			}
		});
	}
	f.sort((e, t) => e.zY - t.zY);
	for (let t of f) t.draw(e);
}
function oc(e, t, n, r, i, a, o, s) {
	if (r === null || !i) return;
	let c = n.get(r);
	if (c) for (let [n, r] of t) {
		if (r.seatCol !== i.col || r.seatRow !== i.row) continue;
		let t = 16 * s, l = a + r.seatCol * t, u = o + r.seatRow * t;
		e.fillStyle = c.seatId === n ? Jn : r.assigned ? Xn : Yn, e.fillRect(l, u, t, t);
		break;
	}
}
function sc(e, t, n, r, i) {
	for (let a of t) {
		if (!a.bubbleType) continue;
		let t = ei, o = 1;
		a.bubbleTimer < .5 && (o = Math.max(0, a.bubbleTimer / Kn));
		let s = X(t, i), c = Math.round(n + a.x * i - s.width / 2), l = Math.round(r + (a.y - 16) * i - s.height - 1 * i);
		e.save(), o < 1 && (e.globalAlpha = o), e.drawImage(s, c, l), e.restore();
	}
}
function cc(e, t) {
	let { canvasWidth: n, canvasHeight: r, zoom: i, panX: a, panY: o, layout: s, tileMap: c, furniture: l, characters: u } = t, { selection: d, editor: f, showAreas: p, activeAreaLabel: m, pets: h, buildout: g } = t, { tileColors: _, carpetTiles: v, areas: ee, areaTiles: te } = s, ne = s.cols;
	e.clearRect(0, 0, n, r);
	let y = s.cols, b = s.rows, { offsetX: x, offsetY: S } = es(n, r, y, b, i, a, o);
	ic(e, c, x, S, i, _, ne), v && v.length > 0 && tc(e, v, y, b, x, S, i), g && g.dissolving.length > 0 && Is(e, g, x, S, i), p && nc(e, te, ee, y, b, x, S, i, m), d && oc(e, d.seats, d.characters, d.selectedAgentId, d.hoveredTile, x, S, i);
	let re = Ds() ? js(c, s) : [];
	return ac(e, re.length > 0 ? [...re, ...l] : l, u, x, S, i, d ?? {
		selectedAgentId: null,
		hoveredAgentId: null
	}, h ?? [], g && g.dissolving.length > 0 ? zs(g) : []), h && h.length > 0 && sc(e, h, x, S, i), p && rc(e, te, ee, y, b, x, S, i), f && ec(e, f, {
		cols: y,
		rows: b,
		offsetX: x,
		offsetY: S,
		zoom: i,
		tileMap: c
	}), {
		offsetX: x,
		offsetY: S
	};
}
// src/ofis/motor.ts
var $ = 16, lc = 1e9;
async function uc(e, t, n, r) {
	Xo(n.floors), ys(n.walls), is(n.carpets), ea(n);
	let i = {
		renderer: new He(be(await wn(), t.esyalar)),
		profiles: t.kisiler.map((e) => e.gorunum)
	};
	yi({
		getState: () => i,
		subscribe: () => () => void 0
	});
	let { cols: a, rows: o } = t.yerlesim, s = new Uo(t.yerlesim);
	for (let [e, n] of t.kapilar) s.blockedTiles.add(`${e},${n}`);
	t.kisiler.forEach((e, t) => {
		if (!s.seats.has(e.koltuk)) throw Error(`koltuk yok: ${e.koltuk}`);
		s.addAgent(e.id, t, 0, e.koltuk, !0), d(e.id);
	});
	let c = 1, l = 1, u = !1;
	function d(e) {
		s.restAgent(e);
		let t = s.characters.get(e);
		t && r.azHareket && (t.seatTimer = lc);
	}
	function f() {
		l = window.devicePixelRatio || 1;
		let t = e.parentElement.clientWidth;
		c = Math.max(1, Math.floor(Math.min(t * l / (a * $), r.enYuksek() * l / (o * $)))), e.width = a * $ * c, e.height = o * $ * c, e.style.width = `${e.width / l}px`, e.style.height = `${e.height / l}px`;
	}
	f();
	let p = bi(e, {
		update: (e) => {
			u || s.update(e);
		},
		render: (t) => {
			cc(t, {
				canvasWidth: e.width,
				canvasHeight: e.height,
				zoom: c,
				panX: 0,
				panY: 0,
				layout: s.shownLayout(),
				tileMap: s.shownTileMap(),
				furniture: s.furniture,
				characters: s.getCharacters()
			}), r.herKare();
		}
	});
	return new ResizeObserver(() => {
		f(), p.redraw();
	}).observe(e.parentElement), {
		calis(e, t) {
			let n = s.characters.get(e);
			n && (t ? (s.setAgentTool(e, t), n.isActive || s.setAgentActive(e, !0)) : n.isActive && (s.setAgentTool(e, null), s.setAgentActive(e, !1), r.azHareket && d(e)));
		},
		ugra(e, t, n, i, a) {
			r.azHareket || (s.visits.end(e), s.visits.forget(e), s.visits.start(e, [{
				col: t,
				row: n,
				dir: i,
				lingerSec: a
			}], "seat"));
		},
		durdur(e) {
			u = e;
		},
		yer(t) {
			let n = s.characters.get(t), { offsetX: r, offsetY: i } = es(e.width, e.height, a, o, c, 0, 0);
			return {
				x: (r + n.x * c) / l,
				bas: (i + (n.y - 22) * c) / l,
				ayak: (i + (n.y + 13) * c) / l
			};
		},
		kare: () => $ * c / l
	};
}
export { uc as ofisKur };
