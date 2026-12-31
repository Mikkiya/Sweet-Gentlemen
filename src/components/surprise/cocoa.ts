/** Must match the brown the home page opens on (.intro in globals.css) */
const BROWN = "#24140a";
const COCOA = ["#6b3417", "#7d3f1c", "#8f4a22", "#5a2b13"];
const COVER_MS = 1500;

type Grain = { x: number; y: number; vx: number; vy: number; size: number; colour: string };

export type Cocoa = {
  /** A light dusting falls once, as the dome lifts */
  drift: () => void;
  /** Cocoa piles over the whole screen from the top, then `done` runs */
  cover: (done: () => void) => void;
  stop: () => void;
};

const pick = () => COCOA[Math.floor(Math.random() * COCOA.length)] ?? BROWN;

export function startCocoa(canvas: HTMLCanvasElement): Cocoa {
  const context = canvas.getContext("2d");
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let frame = 0;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    context?.setTransform(scale, 0, 0, scale, 0, 0);
  };

  const dot = (x: number, y: number, size: number, colour: string) => {
    if (!context) return;
    context.fillStyle = colour;
    context.beginPath();
    context.arc(x, y, size, 0, Math.PI * 2);
    context.fill();
  };

  const drift = () => {
    if (!context) return;
    resize();
    let grains: Grain[] = Array.from({ length: 260 }, () => ({
      x: Math.random() * width,
      y: -Math.random() * height * 0.9,
      vx: (Math.random() - 0.5) * 16,
      vy: 120 + Math.random() * 190,
      size: 0.6 + Math.random() * 1.3,
      colour: pick(),
    }));
    let last = performance.now();
    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, width, height);
      grains = grains.filter((grain) => grain.y < height + 4);
      for (const grain of grains) {
        grain.x += grain.vx * seconds;
        grain.y += grain.vy * seconds;
        dot(grain.x, grain.y, grain.size, grain.colour);
      }
      if (grains.length) frame = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  };

  const cover = (done: () => void) => {
    // Going on to the website never depends on the drawing
    const finish = window.setTimeout(done, COVER_MS + 120);
    if (!context) {
      clearTimeout(finish);
      done();
      return;
    }
    cancelAnimationFrame(frame);
    resize();
    // Nothing is wiped between frames, so the grains build up until no gap is left
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / COVER_MS, 1);
      const line = progress * 1.5 - 0.25; // where the powder is thickest, as a share of height
      for (let i = 0; i < 420; i++) {
        const spread = Math.random() ** 2;
        const y = (line - spread * 0.7 + (Math.random() - 0.5) * 0.22) * height;
        const settled = Math.random() < 0.35 + progress * 0.6;
        dot(
          Math.random() * width,
          y,
          (settled ? 5 : 1.5) + Math.random() * (settled ? 9 : 2.5),
          settled ? BROWN : pick(),
        );
      }
      context.globalAlpha = Math.max(0, (progress - 0.72) / 0.28) ** 2;
      context.fillStyle = BROWN;
      context.fillRect(0, 0, width, height);
      context.globalAlpha = 1;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  return { drift, cover, stop: () => cancelAnimationFrame(frame) };
}
