import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { defineConfig } from 'vite';

import { buildFurnitureCatalog } from '../core/src/assets/build.ts';
import { decodeAllCarpets, decodeAllFloors, decodeAllFurniture, decodeAllWalls } from '../core/src/assets/loader.ts';

const out = process.env.OFIS_OUT!;
const assets = resolve(import.meta.dirname, 'public/assets');

export default defineConfig({
  publicDir: false,
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [
    {
      name: 'ofis-assets',
      closeBundle() {
        mkdirSync(out, { recursive: true });
        const catalog = buildFurnitureCatalog(assets);
        writeFileSync(
          resolve(out, 'assets.json'),
          JSON.stringify({
            floors: decodeAllFloors(assets),
            carpets: decodeAllCarpets(assets),
            walls: decodeAllWalls(assets),
            catalog,
            sprites: decodeAllFurniture(assets, catalog),
          }),
        );
      },
    },
  ],
  build: {
    outDir: out,
    emptyOutDir: true,
    lib: { entry: 'src/ofis/motor.ts', formats: ['es'], fileName: () => 'motor.js' },
  },
});
