"use client";
import { useEffect, useRef } from "react";
export function Effects({
  night,
  burst,
  gold,
}: {
  night: boolean;
  burst: boolean;
  gold: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0,
      h = 0,
      frame = 0,
      last = 0,
      fire = 0;
    function size() {
      w = c.width = innerWidth;
      h = c.height = innerHeight;
    }
    size();
    const low = innerWidth < 700 || navigator.hardwareConcurrency <= 4;
    const rand = Math.random;
    const snow = Array.from({ length: low ? 58 : 170 }, () => ({
      x: rand() * w,
      y: rand() * h,
      z: rand(),
      t: rand() * 6,
    }));
    const sparks: {
      x: number;
      y: number;
      dx: number;
      dy: number;
      life: number;
      color: string;
    }[] = [];
    function explode(x: number, y: number, confetti = false) {
      let color = gold || rand() < 0.5 ? "#ffc759" : "#eda9ff";
      for (let i = 0; i < (low ? 46 : 95); i++) {
        const a = rand() * Math.PI * 2,
          v = (1 + rand() * 3) * (confetti ? 1.9 : 1);
        sparks.push({
          x,
          y,
          dx: Math.cos(a) * v,
          dy: Math.sin(a) * v - (confetti ? 3 : 0),
          life: 1,
          color: confetti
            ? ["#ffd870", "#ff4567", "#fff", "#4fffe2"][i % 4]
            : color,
        });
      }
    }
    const box = document.querySelector(".parcel")?.getBoundingClientRect();
    if (burst && box)
      explode(box.x + box.width / 2, box.y + box.height / 2, true);
    function draw(t: number) {
      frame = requestAnimationFrame(draw);
      if (t - last < (low ? 31 : 15)) return;
      const d = Math.min(2.5, (t - last) / 16.67);
      last = t;
      ctx!.clearRect(0, 0, w, h);
      for (const p of snow) {
        p.y += d * (0.16 + p.z * 0.7) * (night ? -1 : 1);
        p.x += Math.sin(t / 1400 + p.t) * 0.3 * d;
        if (p.y > h || p.y < 0) {
          p.y = night ? h : 0;
          p.x = rand() * w;
        }
        ctx!.globalAlpha = 0.52 + 0.34 * Math.sin(t * 0.0016 + p.t);
        ctx!.fillStyle = gold ? "#ffd049" : night ? "#ffe18d" : "white";
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 0.45 + p.z ** 4 * (low ? 2 : 3), 0, 7);
        ctx!.fill();
      }
      if (night && t > fire) {
        explode(
          (rand() < 0.5 ? 0.16 : 0.84) * w + rand() * 60 - 30,
          h * (0.15 + rand() * 0.35),
        );
        fire = t + (gold ? 750 : 1150);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= 0.012 * d;
        if (p.life < 0) {
          sparks.splice(i, 1);
          continue;
        }
        p.x += p.dx * d;
        p.y += p.dy * d;
        p.dy += (night ? 0.028 : 0.14) * d;
        p.dx *= 0.987;
        ctx!.globalAlpha = p.life;
        ctx!.fillStyle = p.color;
        ctx!.fillRect(
          p.x,
          p.y,
          night ? 2 : 5,
          night ? 3 : 8 * Math.cos(p.life * 15),
        );
      }
    }
    function play() {
      cancelAnimationFrame(frame);
      ctx!.clearRect(0, 0, w, h);
      if (!document.hidden && !reduce.matches)
        frame = requestAnimationFrame(draw);
    }
    play();
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", play);
    reduce.addEventListener("change", play);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", play);
      reduce.removeEventListener("change", play);
    };
  }, [night, burst, gold]);
  return <canvas ref={ref} aria-hidden="true" />;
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
