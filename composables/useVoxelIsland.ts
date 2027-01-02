import * as THREE from "three";
import type { Ref } from "vue";

type BlockKind =
  | "grass"
  | "dirt"
  | "stone"
  | "diamond"
  | "gold"
  | "wood"
  | "leaves"
  | "planks"
  | "roof"
  | "water"
  | "cloud"
  | "flower";
/** Position, plus an optional size for small details. */
type Cell = readonly [x: number, y: number, z: number, size?: number];

const COLORS: Record<BlockKind, { top: string; side: string }> = {
  grass: { top: "#6cbb3c", side: "#866043" },
  dirt: { top: "#866043", side: "#866043" },
  stone: { top: "#8a8a8a", side: "#7d7d7d" },
  diamond: { top: "#4aedd9", side: "#35c9b8" },
  gold: { top: "#fcdb5c", side: "#e0b93a" },
  wood: { top: "#b08a55", side: "#6b4c33" },
  leaves: { top: "#3f8a2e", side: "#357527" },
  planks: { top: "#c29a62", side: "#a88251" },
  roof: { top: "#b5463a", side: "#9a382e" },
  water: { top: "#4a86e8", side: "#3a6fc4" },
  cloud: { top: "#eef4f8", side: "#dbe6ee" },
  flower: { top: "#ff5c4d", side: "#e04436" },
};

// Fake lighting per face: +x, -x, +y, -y, +z, -z
const SHADE = [0.6, 0.4, 1, 0.3, 0.8, 0.5] as const;

/** Seeded random, so the island looks the same on every visit. */
function seeded(seed: number): () => number {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

type Blocks = Partial<Record<BlockKind, Cell[]>>;

function add(blocks: Blocks, kind: BlockKind, ...cell: Cell): void {
  (blocks[kind] ??= []).push(cell);
}

const HALF_WIDTH = 60; // wide enough for the camera to turn
const FAR = -46;
const NEAR = 12;
const HOUSE_Z = -12;

const riverCenter = (z: number) => Math.sin(z * 0.09) * 5 - 2;
const riverHalf = (z: number) => 6 + Math.sin(z * 0.17) * 2;
const houseX = Math.round(riverCenter(HOUSE_Z) + riverHalf(HOUSE_Z)) + 3;

/** Ground height of a column; 0 means river. */
function heightAt(x: number, z: number): number {
  if (Math.abs(x - houseX) <= 3 && Math.abs(z - HOUSE_Z) <= 2) return 1;
  const offset = x - riverCenter(z);
  const bank = Math.abs(offset) - riverHalf(z);
  const distant = Math.max(0, -z - 28) * 0.3;
  if (bank < 0 && z > -34) return 0;

  const bumps = Math.sin(x * 0.35) + Math.cos(z * 0.3 + x * 0.1);
  // Gentle forest on the left, a cliff on the right
  const slope =
    offset > 0 ? Math.min(1 + bank * 0.7, 6) : Math.min(1 + bank * 0.12, 4);
  const height = Math.max(1, Math.round(slope + bumps * 0.7 + distant));
  return z > -4 ? Math.min(height, 3) : height; // keep the view open up close
}

function buildWorld(): Blocks {
  const random = seeded(42);
  const blocks: Blocks = {};

  for (let x = -HALF_WIDTH; x <= HALF_WIDTH; x++) {
    for (let z = FAR; z <= NEAR; z++) {
      const h = heightAt(x, z);
      if (h === 0) {
        add(blocks, "water", x, -0.25, z);
        continue;
      }
      add(blocks, "grass", x, h, z);
      // Only fill the sides that show, not the hidden inside of the hill
      const lowest = Math.min(
        heightAt(x - 1, z),
        heightAt(x + 1, z),
        heightAt(x, z - 1),
        heightAt(x, z + 1),
      );
      for (let y = h - 1; y >= lowest; y--)
        add(blocks, y >= h - 2 ? "dirt" : "stone", x, y, z);

      const inGarden = Math.abs(x - houseX) <= 5 && Math.abs(z - HOUSE_Z) <= 4;
      const chance = x < riverCenter(z) ? 0.045 : 0.015;
      if (!inGarden && z < 2 && random() < chance) {
        addTree(blocks, x, z, h, 2 + Math.floor(random() * 2));
      }
    }
  }

  addHouse(blocks, houseX, HOUSE_Z);
  return blocks;
}

function addTree(
  blocks: Blocks,
  tx: number,
  tz: number,
  ground: number,
  height: number,
): void {
  for (let y = 1; y <= height; y++) add(blocks, "wood", tx, ground + y, tz);
  const top = ground + height;
  for (let x = -1; x <= 1; x++) {
    for (let z = -1; z <= 1; z++) {
      add(blocks, "leaves", tx + x, top + 1, tz + z);
      if (x === 0 || z === 0) add(blocks, "leaves", tx + x, top + 2, tz + z);
    }
  }
}

function addHouse(blocks: Blocks, hx: number, hz: number): void {
  for (let x = -2; x <= 2; x++) {
    for (let z = -1; z <= 1; z++) {
      for (let y = 2; y <= 3; y++) {
        const window = z === 1 && y === 3 && Math.abs(x) === 1;
        add(blocks, window ? "gold" : "planks", hx + x, y, hz + z);
      }
      add(blocks, "wood", hx + x, 4, hz + z);
    }
    add(blocks, "planks", hx + x, 5, hz);
  }
}

/** Our own 8×8 grain, so each face reads as pixel art. */
function grainTexture(random: () => number): THREE.DataTexture {
  const data = new Uint8Array(8 * 8 * 4);
  for (let i = 0; i < data.length; i += 4) {
    const v = 180 + Math.floor(random() * 76);
    data.set([v, v, v, 255], i);
  }
  const texture = new THREE.DataTexture(data, 8, 8);
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  return texture;
}

function blockGeometry(kind: BlockKind): THREE.BoxGeometry {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const colors: number[] = [];
  SHADE.forEach((shade, face) => {
    const { top, side } = COLORS[kind];
    const color = new THREE.Color(face === 2 ? top : side).multiplyScalar(
      shade,
    );
    for (let v = 0; v < 4; v++) colors.push(color.r, color.g, color.b);
  });
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
}

interface Palette {
  fog: string;
  blocks: string; // multiplied over every block colour
  sun: string; // the moon at night
  glow: string;
  cloud: string;
  cloudOpacity: number;
  stars: boolean;
}

const PALETTES: Record<"light" | "dark", Palette> = {
  light: {
    fog: "#b98474",
    blocks: "#ffffff",
    sun: "#fff3c4",
    glow: "#ffc27a",
    cloud: "#c9c3e6",
    cloudOpacity: 0.8,
    stars: false,
  },
  dark: {
    fog: "#1b2142",
    blocks: "#5d6fb0",
    sun: "#e8eefc",
    glow: "#8fa6e0",
    cloud: "#46507e",
    cloudOpacity: 0.5,
    stars: true,
  },
};

export function useVoxelIsland(canvas: Ref<HTMLCanvasElement | null>) {
  let dispose = () => {};

  onMounted(async () => {
    await nextTick();
    const el = canvas.value;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: el,
        alpha: true,
        antialias: true,
      });
    } catch {
      return; // no WebGL: the hero still works
    }

    const scene = new THREE.Scene();
    const fog = new THREE.Fog("#1b2142", 35, 95); // far blocks melt into the sky
    scene.fog = fog;
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);

    const texture = grainTexture(seeded(7));
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      vertexColors: true,
    });
    // Windows use their own material, so they stay lit at night
    const lamp = new THREE.MeshBasicMaterial({ vertexColors: true });
    const dummy = new THREE.Object3D();

    // One InstancedMesh per block kind: thousands of blocks, about 10 draw calls
    const meshes = Object.entries(buildWorld()).map(([key, cells]) => {
      const mesh = new THREE.InstancedMesh(
        blockGeometry(key as BlockKind),
        key === "gold" ? lamp : material,
        cells.length,
      );
      cells.forEach(([x, y, z], i) => {
        dummy.position.set(x, y, z);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      scene.add(mesh);
      return mesh;
    });

    // Square sun and flat clouds share one cube
    const cube = new THREE.BoxGeometry(1, 1, 1);
    const sunMat = new THREE.MeshBasicMaterial({
      color: "#fff3c4",
      fog: false,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: "#ffc27a",
      fog: false,
      transparent: true,
      opacity: 0.35,
    });
    const cloudMat = new THREE.MeshBasicMaterial({
      color: "#c9c3e6",
      fog: false,
      transparent: true,
      opacity: 0.8,
    });
    const box = (
      mat: THREE.Material,
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
    ) => {
      const mesh = new THREE.Mesh(cube, mat);
      mesh.scale.set(w, h, d);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      return mesh;
    };
    box(sunMat, 7, 7, 0.5, 14, 15, -75);
    box(glowMat, 10, 10, 0.2, 14, 15, -76);
    const clouds = [
      box(cloudMat, 14, 1, 5, -28, 23, -55),
      box(cloudMat, 8, 1, 4, -10, 27, -60),
      box(cloudMat, 11, 1, 4, 20, 24, -50),
      box(cloudMat, 6, 1, 3, 38, 20, -58),
    ];

    const random = seeded(3);
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        Array.from({ length: 220 }, () => [
          (random() - 0.5) * 200,
          10 + random() * 45,
          -90,
        ]).flat(),
        3,
      ),
    );
    const starMat = new THREE.PointsMaterial({
      color: "#ffffff",
      size: 2,
      sizeAttenuation: false,
      fog: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const paint = () => {
      const look =
        PALETTES[
          document.documentElement.dataset.theme === "light" ? "light" : "dark"
        ];
      fog.color.set(look.fog);
      material.color.set(look.blocks);
      sunMat.color.set(look.sun);
      glowMat.color.set(look.glow);
      cloudMat.color.set(look.cloud);
      cloudMat.opacity = look.cloudOpacity;
      stars.visible = look.stars;
    };
    // Repaint whenever useTheme() changes <html data-theme>
    const themes = new MutationObserver(() => {
      paint();
      draw();
    });

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    let onScreen = true;

    const draw = () => renderer.render(scene, camera);
    let last = 0;
    let flight = 0; // scroll progress, eased from 0 to 1
    const tick = (t: number) => {
      frame = requestAnimationFrame(tick);
      const delta = t - last;
      if (delta < 33) return; // 30 fps is plenty for a slow background
      last = t;
      for (const cloud of clouds) {
        cloud.position.x += Math.min(delta, 100) * 0.0004;
        if (cloud.position.x > 60) cloud.position.x = -60;
      }
      // Fly forward and up over the river as the page scrolls
      const max = document.documentElement.scrollHeight - innerHeight;
      flight += ((max > 0 ? scrollY / max : 0) - flight) * 0.12;
      camera.position.set(
        pointer.x * 3,
        9 + flight * 8 - pointer.y * 1.5,
        20 - flight * 16,
      );
      // Turns left and right by itself, even when nothing is touched
      camera.lookAt(
        Math.sin(t * 0.00025) * 10,
        4 - flight * 2,
        -20 - flight * 6,
      );
      draw();
    };
    // Animate only when the island can actually be seen
    const run = () => {
      cancelAnimationFrame(frame);
      if (onScreen && !document.hidden && !still)
        frame = requestAnimationFrame(tick);
      else draw();
    };

    const sizes = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = el;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.set(0, 9, 20);
      camera.lookAt(0, 4, -20);
      camera.updateProjectionMatrix();
      draw();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? true;
      run();
    });
    const move = (e: PointerEvent) => {
      pointer.x = e.clientX / innerWidth - 0.5;
      pointer.y = e.clientY / innerHeight - 0.5;
    };

    paint();
    themes.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    sizes.observe(el);
    visibility.observe(el);
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", run);
    run();

    dispose = () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      themes.disconnect();
      visibility.disconnect();
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", run);
      for (const mesh of meshes) {
        mesh.geometry.dispose();
        mesh.dispose();
      }
      for (const item of [cube, sunMat, glowMat, cloudMat]) item.dispose();
      material.dispose();
      lamp.dispose();
      starGeo.dispose();
      starMat.dispose();
      texture.dispose();
      renderer.dispose();
    };
  });

  onBeforeUnmount(() => dispose());
}
