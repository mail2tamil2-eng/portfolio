/* Kolam: dots are the rules, the line is the design.
   The line is traced like a ball bouncing inside the dot grid. It passes
   between every pair of dots and turns at the edges, the way a
   traditional "sikku" kolam is drawn around its dots. */
export function buildKolam(svg, n = 5, { animate = true } = {}) {
  svg.replaceChildren();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = 60;                       // spacing between dots
  const pad = 30;
  const size = n * S;
  const NS = 'http://www.w3.org/2000/svg';
  svg.setAttribute('viewBox', `${-pad} ${-pad} ${size + pad * 2} ${size + pad * 2}`);
  const g = document.createElementNS(NS, 'g');
  svg.appendChild(g);

  // Trace loops in grid units (box 0..n, dots at half steps).
  const seen = new Set();
  const loops = [];
  const key = (x, y, dx, dy) => `${x},${y},${dx},${dy}`;
  const starts = [];
  for (let k = 0; k < n; k++) { starts.push([k + .5, 0, 1, 1], [k + .5, 0, -1, 1]); }
  for (const [sx, sy, sdx, sdy] of starts) {
    if (seen.has(key(sx, sy, sdx, sdy))) continue;
    const pts = [];
    let x = sx, y = sy, dx = sdx, dy = sdy, guard = 0;
    do {
      seen.add(key(x, y, dx, dy));
      pts.push([x, y]);
      const tx = dx > 0 ? n - x : x;
      const ty = dy > 0 ? n - y : y;
      const t = Math.min(tx, ty);
      x += dx * t; y += dy * t;
      if (Math.abs(x) < 1e-9 || Math.abs(x - n) < 1e-9) dx = -dx;
      if (Math.abs(y) < 1e-9 || Math.abs(y - n) < 1e-9) dy = -dy;
      x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2;
    } while (!(x === sx && y === sy && dx === sdx && dy === sdy) && ++guard < 500);
    loops.push(pts);
  }

  // Turn each loop of bounce points into a smooth closed path.
  const r = .5;
  const paths = loops.map(pts => {
    const L = pts.length;
    let d = '';
    for (let i = 0; i < L; i++) {
      const p = pts[i], a = pts[(i - 1 + L) % L], b = pts[(i + 1) % L];
      const ri = Math.min(r, Math.abs(a[0] - p[0]) / 2), ro = Math.min(r, Math.abs(b[0] - p[0]) / 2);
      const inX = p[0] + Math.sign(a[0] - p[0]) * ri, inY = p[1] + Math.sign(a[1] - p[1]) * ri;
      const outX = p[0] + Math.sign(b[0] - p[0]) * ro, outY = p[1] + Math.sign(b[1] - p[1]) * ro;
      d += `${i === 0 ? 'M' : 'L'}${inX * S} ${inY * S} Q${p[0] * S} ${p[1] * S} ${outX * S} ${outY * S} `;
    }
    return { pts, d: d + 'Z' };
  });

  const glowLayer = document.createElementNS(NS, 'g');
  const lineLayer = document.createElementNS(NS, 'g');
  g.append(glowLayer, lineLayer);
  const lines = paths.map(({ d }) => {
    const glow = document.createElementNS(NS, 'path');
    glow.setAttribute('d', d); glow.setAttribute('class', 'glow');
    glowLayer.appendChild(glow);
    const line = document.createElementNS(NS, 'path');
    line.setAttribute('d', d); line.setAttribute('class', 'line');
    lineLayer.appendChild(line);
    return { line, glow };
  });

  // Dots on top. Hover a dot to light up the thread nearest to it.
  const distToLoop = (px, py, pts) => {
    let best = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      const vx = bx - ax, vy = by - ay;
      const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)));
      best = Math.min(best, Math.hypot(ax + t * vx - px, ay + t * vy - py));
    }
    return best;
  };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const cx = i + .5, cy = j + .5;
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', cx * S); dot.setAttribute('cy', cy * S); dot.setAttribute('r', 5);
    dot.setAttribute('class', 'dot');
    g.appendChild(dot);
    const dists = paths.map(p => distToLoop(cx, cy, p.pts));
    const min = Math.min(...dists);
    const near = dists.map((v, k) => (v - min < 1e-6 ? k : -1)).filter(k => k >= 0);
    const on = () => { dot.classList.add('lit'); near.forEach(k => lines[k].glow.classList.add('on')); };
    const off = () => { dot.classList.remove('lit'); lines.forEach(l => l.glow.classList.remove('on')); };
    dot.addEventListener('pointerenter', on);
    dot.addEventListener('pointerleave', off);
    dot.addEventListener('click', () => { off(); on(); setTimeout(off, 1400); });
  }

  // Draw the thread.
  if (animate && !reduced) {
    lines.forEach(({ line }, k) => {
      const len = line.getTotalLength();
      line.style.strokeDasharray = len;
      line.style.strokeDashoffset = len;
      line.getBoundingClientRect();
      line.style.transition = `stroke-dashoffset 2.6s cubic-bezier(.6,.1,.2,1) ${0.3 + k * 0.25}s`;
      line.style.strokeDashoffset = 0;
    });
  }
  return paths.length;
}
