/**
 * The office engine: a small doorway to the Pixel Agents canvas engine, without its server,
 * terminals or Claude Code parts. Built by build.sh; the office itself is described in pocket_crew/web/plan.js.
 */
import type { CharacterProfile } from '../../../core/src/characterProfiles.js';
import { CharacterRenderer } from '../../../core/src/characters/renderer.js';
import type { CastState } from '../characters/cast.js';
import { loadWardrobe } from '../characters/loadWardrobe.js';
import { startOfficeSync } from '../characters/officeSprites.js';
import { type ItemArt, withItems } from '../../../core/src/characters/wardrobe.js';
import { startGameLoop } from '../office/engine/gameLoop.js';
import { OfficeState } from '../office/engine/officeState.js';
import { renderFrame } from '../office/engine/renderer.js';
import { setFloorSprites } from '../office/floorTiles.js';
import { buildDynamicCatalog, type LoadedAssetData } from '../office/layout/furnitureCatalog.js';
import { mapOffset } from '../office/projection.js';
import type { Direction, OfficeLayout } from '../office/types.js';
import { setCarpetSprites } from '../office/sprites/carpetTiles.js';
import { setWallSprites } from '../office/wallTiles.js';

const TILE = 16;
const FOREVER = 1e9;

export interface Kisi {
  id: number;
  koltuk: string;
  gorunum: CharacterProfile;
}

export interface Plan {
  yerlesim: OfficeLayout;
  /** Tiles drawn as open doorways that nobody walks through, so each team stays in its room. */
  kapilar: Array<[col: number, row: number]>;
  kisiler: Kisi[];
  /** Clothing drawn by us, on top of the built-in wardrobe. */
  esyalar: ItemArt[];
}

export async function ofisKur(
  canvas: HTMLCanvasElement,
  plan: Plan,
  assets: LoadedAssetData & { floors: string[][][]; walls: string[][][][]; carpets: string[][][][] },
  secenek: { azHareket: boolean; enYuksek: () => number; herKare: () => void },
) {
  setFloorSprites(assets.floors);
  setWallSprites(assets.walls);
  setCarpetSprites(assets.carpets);
  buildDynamicCatalog(assets);
  const state = {
    renderer: new CharacterRenderer(withItems(await loadWardrobe(), plan.esyalar)),
    profiles: plan.kisiler.map((k) => k.gorunum),
  };
  startOfficeSync({ getState: () => state as unknown as CastState, subscribe: () => () => undefined });

  const { cols, rows } = plan.yerlesim;
  const os = new OfficeState(plan.yerlesim);
  for (const [col, row] of plan.kapilar) os.blockedTiles.add(`${col},${row}`);
  plan.kisiler.forEach((k, i) => {
    if (!os.seats.has(k.koltuk)) throw new Error(`koltuk yok: ${k.koltuk}`);
    os.addAgent(k.id, i, 0, k.koltuk, true);
    dinlen(k.id);
  });

  let zoom = 1;
  let dpr = 1;
  let durdu = false;

  function dinlen(id: number) {
    os.restAgent(id);
    const ch = os.characters.get(id);
    if (ch && secenek.azHareket) ch.seatTimer = FOREVER;
  }

  function boyutla() {
    dpr = window.devicePixelRatio || 1;
    const en = canvas.parentElement!.clientWidth;
    // Whole device pixels per art pixel keep the drawing crisp.
    zoom = Math.max(
      1,
      Math.floor(Math.min((en * dpr) / (cols * TILE), (secenek.enYuksek() * dpr) / (rows * TILE))),
    );
    canvas.width = cols * TILE * zoom;
    canvas.height = rows * TILE * zoom;
    canvas.style.width = `${canvas.width / dpr}px`;
    canvas.style.height = `${canvas.height / dpr}px`;
  }

  boyutla();
  const loop = startGameLoop(canvas, {
    update: (dt) => {
      if (!durdu) os.update(dt);
    },
    render: (ctx) => {
      renderFrame(ctx, {
        canvasWidth: canvas.width,
        canvasHeight: canvas.height,
        zoom,
        panX: 0,
        panY: 0,
        layout: os.shownLayout(),
        tileMap: os.shownTileMap(),
        furniture: os.furniture,
        characters: os.getCharacters(),
      });
      secenek.herKare();
    },
  });
  new ResizeObserver(() => {
    boyutla();
    loop.redraw();
  }).observe(canvas.parentElement!);

  return {
    /** Work at the desk ("Read" shows reading, anything else typing), or rest when null. */
    calis(id: number, arac: string | null) {
      const ch = os.characters.get(id);
      if (!ch) return;
      if (arac) {
        os.setAgentTool(id, arac);
        if (!ch.isActive) os.setAgentActive(id, true);
      } else if (ch.isActive) {
        os.setAgentTool(id, null);
        os.setAgentActive(id, false);
        if (secenek.azHareket) dinlen(id);
      }
    },
    /** Walk to a tile, stand there facing `dir` for a moment, then go back to the desk. */
    ugra(id: number, col: number, row: number, dir: Direction, saniye: number) {
      if (secenek.azHareket) return;
      os.visits.end(id);
      os.visits.forget(id);
      os.visits.start(id, [{ col, row, dir, lingerSec: saniye }], 'seat');
    },
    durdur(evet: boolean) {
      durdu = evet;
    },
    /** A character's place on the page, in CSS pixels from the canvas corner (head and feet). */
    yer(id: number) {
      const ch = os.characters.get(id)!;
      const { offsetX, offsetY } = mapOffset(canvas.width, canvas.height, cols, rows, zoom, 0, 0);
      return {
        x: (offsetX + ch.x * zoom) / dpr,
        bas: (offsetY + (ch.y - 22) * zoom) / dpr,
        ayak: (offsetY + (ch.y + 13) * zoom) / dpr,
      };
    },
    /** CSS pixels per tile. */
    kare: () => (TILE * zoom) / dpr,
  };
}
