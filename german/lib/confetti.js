// Canvas-based confetti burst that reuses the site's own Bauhaus shape
// language (circle / square / triangle, gold / navy / burgundy) instead of
// generic rainbow confetti, so celebrations feel native to the design
// rather than bolted on.

const COLORS = ["#DC9750", "#6E8CC4", "#E0A868", "#F1E9DA"];
const SHAPES = ["circle", "square", "triangle"];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

function drawShape(ctx, shape, size) {
  ctx.beginPath();
  if (shape === "circle") {
    ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
  } else if (shape === "square") {
    ctx.rect(-size / 2, -size / 2, size, size);
  } else {
    ctx.moveTo(0, -size / 2);
    ctx.lineTo(size / 2, size / 2);
    ctx.lineTo(-size / 2, size / 2);
    ctx.closePath();
  }
  ctx.fill();
}

// originX/originY are viewport pixel coordinates the burst radiates from.
// Falls back to top-center of the viewport if omitted.
export function fireConfetti({ originX, originY, count = 60, big = false } = {}) {
  if (typeof window === "undefined") return;
  if (prefersReducedMotion()) return;

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const ox = originX ?? window.innerWidth / 2;
  const oy = originY ?? window.innerHeight * 0.15;

  const particles = Array.from({ length: big ? count * 1.6 : count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = (big ? 5 : 3) + Math.random() * (big ? 7 : 4);
    return {
      x: ox,
      y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (big ? 4 : 2),
      size: (big ? 8 : 6) + Math.random() * 6,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      life: 1,
    };
  });

  const gravity = 0.18;
  const drag = 0.985;
  let running = true;

  function tick() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of particles) {
      p.vx *= drag;
      p.vy = p.vy * drag + gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.life -= big ? 0.008 : 0.014;

      if (p.life > 0 && p.y < window.innerHeight + 40) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        drawShape(ctx, p.shape, p.size);
        ctx.restore();
      }
    }

    if (alive) {
      requestAnimationFrame(tick);
    } else {
      cleanup();
    }
  }

  function cleanup() {
    running = false;
    canvas.remove();
  }

  requestAnimationFrame(tick);
  // Safety net in case the tab is backgrounded and rAF stalls.
  setTimeout(cleanup, big ? 4500 : 2500);
}
