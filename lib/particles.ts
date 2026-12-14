export type Scene = {
  width: number;
  height: number;
  low: boolean;
  night: boolean;
  gold: boolean;
  active: boolean;
  burst?: [number, number];
};
export function particles(
  c: HTMLCanvasElement | OffscreenCanvas,
  options: Scene,
) {
  const ctx = c.getContext("2d") as
    OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) throw Error("No drawing surface");
  let { night, gold } = options;
  let w = 0,
    h = 0,
    frame = 0,
    last = 0,
    fire = 0;
  w = c.width = options.width;
  h = c.height = options.height;
  const low = options.low;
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
    const color = gold || rand() < 0.5 ? "#ffc759" : "#eda9ff";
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
  function draw(t: number) {
    frame = requestAnimationFrame(draw);
    if (t - last < (low ? 31 : 15)) return;
    const d = Math.min(2.5, (t - last) / 16.67);
    last = t;
    ctx!.clearRect(0, 0, w, h);
    ctx!.fillStyle = gold ? "#ffd049" : night ? "#ffe18d" : "white";
    for (const p of snow) {
      p.y += d * (0.16 + p.z * 0.7) * (night ? -1 : 1);
      p.x += Math.sin(t / 1400 + p.t) * 0.3 * d;
      if (p.y > h || p.y < 0) {
        p.y = night ? h : 0;
        p.x = rand() * w;
      }
      ctx!.globalAlpha = 0.52 + 0.34 * Math.sin(t * 0.0016 + p.t);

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

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function update(state: Scene) {
    if (state.night !== night) {
      sparks.length = 0;
      fire = 0;
    }
    night = state.night;
    gold = state.gold;
    if (state.width !== w || state.height !== h) {
      for (const p of snow) {
        p.x *= state.width / w;
        p.y *= state.height / h;
      }
      w = c.width = state.width;
      h = c.height = state.height;
    }
    if (!state.active) {
      stop();
      ctx!.clearRect(0, 0, w, h);
      return;
    }
    if (state.burst) explode(...state.burst, true);
    if (!frame) frame = requestAnimationFrame(draw);
  }
  update(options);
  return { update, stop };
}
