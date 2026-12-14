"use client";
import { useEffect, useRef } from "react";
import { particles, type Scene } from "../lib/particles";
export function Effects({
  night,
  burst,
  gold,
}: {
  night: boolean;
  burst: boolean;
  gold: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const refresh = useRef<(burst?: boolean) => void>(() => {});
  const current = useRef({ night, gold });
  useEffect(() => {
    const container = host.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let canvas: HTMLCanvasElement,
      worker: Worker | undefined,
      fallback: ReturnType<typeof particles> | undefined;
    let visible = true,
      disposed = false,
      failed = false,
      animation = 0;
    function makeCanvas() {
      const el = document.createElement("canvas");
      container.replaceChildren(el);
      return el;
    }
    function render(pop = false) {
      if (disposed || failed) return;
      const active = visible && !document.hidden && !reduce.matches;
      if (!active && !worker && !fallback) return;
      const rect =
        pop && document.querySelector(".parcel")?.getBoundingClientRect();
      const scene: Scene = {
        ...current.current,
        low: innerWidth < 700 || navigator.hardwareConcurrency <= 4,
        width: Math.max(1, innerWidth),
        height: Math.max(1, innerHeight),
        active,
        burst: rect
          ? [rect.x + rect.width / 2, rect.y + rect.height / 2]
          : undefined,
      };
      if (worker) return worker.postMessage({ scene });
      if (fallback) return fallback.update(scene);
      function local() {
        worker?.terminate();
        worker = undefined;
        if (disposed) return;
        canvas = makeCanvas();
        try {
          fallback = particles(canvas, scene);
          container.dataset.renderer = "main";
        } catch {
          failed = true;
        }
      }
      canvas = makeCanvas();
      if (typeof Worker === "undefined" || !canvas.transferControlToOffscreen)
        return local();
      try {
        worker = new Worker(
          new URL("../lib/particles.worker.ts", import.meta.url),
          { type: "module" },
        );
        worker.onerror = () => local();
        const surface = canvas.transferControlToOffscreen();
        worker.postMessage({ surface, scene }, [surface]);
        container.dataset.renderer = "worker";
      } catch {
        local();
      }
    }
    refresh.current = render;
    const sync = () => render();
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          });
    observer?.observe(container);
    if (!observer) animation = requestAnimationFrame(sync);
    addEventListener("resize", sync);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      disposed = true;
      cancelAnimationFrame(animation);
      observer?.disconnect();
      worker?.terminate();
      fallback?.stop();
      container.replaceChildren();
      removeEventListener("resize", sync);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    current.current = { night, gold };
    if (burst || host.current?.firstChild) refresh.current(burst);
  }, [night, gold, burst]);
  return <div className="particles" ref={host} aria-hidden="true" />;
}
export function music() {
  const a = new AudioContext();
  function bell(n: number, delay: number) {
    const o = a.createOscillator(),
      g = a.createGain(),
      t = a.currentTime + delay;
    o.frequency.value = 440 * 2 ** (n / 12);
    g.gain.setValueAtTime(0.045, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + 2);
  }
  let i = 0;
  function note() {
    bell([0, 7, 12, 11, 4, 7, 2, 4, -3, 4, 9, 7, 2, 6, 7, 11][i++ % 16], 0);
  }
  note();
  const timer = setInterval(note, 625);
  const pause = () => (document.hidden ? a.suspend() : a.resume());
  document.addEventListener("visibilitychange", pause);
  return {
    chime: () => [7, 12, 16, 19].forEach((n, i) => bell(n, i * 0.1)),
    stop: () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", pause);
      a.close();
    },
  };
}
