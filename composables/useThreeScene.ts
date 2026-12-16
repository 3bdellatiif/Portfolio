import * as THREE from "three";
import type { Ref } from "vue";
import { useTheme } from "./useTheme";

export function useThreeScene(canvas: Ref<HTMLCanvasElement | null>) {
  const { theme } = useTheme();
  let dispose = () => {};

  onMounted(async () => {
    await nextTick(); // .client components render their canvas one tick after mount
    if (!canvas.value) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas.value,
        alpha: true,
        antialias: true,
      });
    } catch {
      return;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 7;

    const geo = new THREE.IcosahedronGeometry(2, 1);
    const knotGeo = new THREE.TorusKnotGeometry(0.9, 0.26, 120, 16);
    const dots = new THREE.BufferGeometry();
    dots.setAttribute(
      "position",
      new THREE.BufferAttribute(
        Float32Array.from({ length: 1800 }, () => (Math.random() - 0.5) * 12),
        3,
      ),
    );
    const wireMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const knotMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    const dotMat = new THREE.PointsMaterial({ size: 0.04 });
    const group = new THREE.Group().add(
      new THREE.Mesh(geo, wireMat),
      new THREE.Points(dots, dotMat),
      knot,
    );
    scene.add(group);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    let frame = 0;

    const draw = () => renderer.render(scene, camera);
    const tick = (t: number) => {
      group.rotation.y = t * 0.00008 + pointer.x * 0.3;
      group.rotation.x = pointer.y * 0.2 + scrollY * 0.0003;
      knot.rotation.set(t * 0.0002, -t * 0.00035, 0); // spins against the outer shell
      draw();
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) frame = requestAnimationFrame(tick);
      else draw();
    };
    const resize = () => {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(innerWidth, innerHeight, false);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      group.position.x = innerWidth > 900 ? 2.6 : 0; // beside the text on wide screens
      group.scale.setScalar(innerWidth > 900 ? 1 : 0.75);
      draw();
    };
    const move = (e: PointerEvent) => {
      pointer.x = e.clientX / innerWidth - 0.5;
      pointer.y = e.clientY / innerHeight - 0.5;
    };
    const paint = () => {
      const css = getComputedStyle(document.documentElement);
      wireMat.color.set(css.getPropertyValue("--accent").trim());
      knotMat.color.set(css.getPropertyValue("--accent2").trim()); // was --fg
      dotMat.color.set(css.getPropertyValue("--accent2").trim());
      draw();
    };

    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", run);
    const stop = watch(theme, paint, { flush: "post" });
    resize();
    paint();
    run();

    dispose = () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      sentinel.remove();
      stop();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", run);
      geo.dispose();
      knotGeo.dispose();
      dots.dispose();
      wireMat.dispose();
      knotMat.dispose();
      dotMat.dispose();
      renderer.dispose();
    };
  });
  onBeforeUnmount(() => dispose());
}
