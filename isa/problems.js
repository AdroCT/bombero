/* Guided exam-style problems. Inspired by the type of exercises in the 2018/19–2025/26 midterm and final exams,
   with fresh random data each time. Each problem: id, s (section), t (title), k (kind of exam exercise),
   g() → data, st(d) → statement HTML, fig(d) → SVG (optional), steps(d) → [{q, u, a, h, s, abs}] */
{
const R = String.raw;
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pk = a => a[Math.floor(Math.random() * a.length)];
const fm = (x, d = 2) => { const r = +(+x).toFixed(d); return (Math.abs(r) < 1e-12 ? 0 : r).toString() };
const D2R = Math.PI / 180;
const txt = (x, y, s, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}"${c ? ` style="fill:${c}"` : ''}>${s}</text>`;
const arr = (x1, y1, x2, y2, c = 'var(--cr)', w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 8; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/><path d="M${x2},${y2}L${x2 - h * Math.cos(a - .4)},${y2 - h * Math.sin(a - .4)}L${x2 - h * Math.cos(a + .4)},${y2 - h * Math.sin(a + .4)}Z" fill="${c}"/>` };
const svg = (h, body) => `<svg viewBox="0 0 400 ${h}" class="pic" role="img">${body}</svg>`;
/* supports: 'pin', 'roll', 'clampL', 'clampR' */
const sup = (x, y, k) => {
  if (k === 'clampL' || k === 'clampR') { const d = k === 'clampL' ? -1 : 1; return `<line x1="${x}" y1="${y - 22}" x2="${x}" y2="${y + 22}" stroke="var(--ink)" stroke-width="3"/>` + [0, 1, 2, 3, 4].map(i => `<line x1="${x}" y1="${y - 20 + i * 10}" x2="${x + d * 8}" y2="${y - 27 + i * 10}" stroke="var(--ink)"/>`).join('') }
  let g = `<path d="M${x},${y + 2}l-11,18h22z" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.6"/>`;
  if (k === 'roll') g += `<circle cx="${x - 6}" cy="${y + 24}" r="3.5" fill="none" stroke="var(--ink)"/><circle cx="${x + 6}" cy="${y + 24}" r="3.5" fill="none" stroke="var(--ink)"/><line x1="${x - 15}" y1="${y + 29}" x2="${x + 15}" y2="${y + 29}" stroke="var(--ink)"/>`;
  else g += `<line x1="${x - 15}" y1="${y + 21}" x2="${x + 15}" y2="${y + 21}" stroke="var(--ink)" stroke-width="2"/>`;
  return g };
const beam = (x0, x1, y) => `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="var(--pr)" stroke-width="5" stroke-linecap="round"/>`;
const hinge = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.2"/>`;
const udl = (x0, x1, y, lab) => { let g = `<line x1="${x0}" y1="${y - 30}" x2="${x1}" y2="${y - 30}" stroke="var(--cr)" stroke-width="1.5"/>`; for (let i = 0; i <= 8; i++) { const x = x0 + (x1 - x0) * i / 8; g += arr(x, y - 30, x, y - 5, 'var(--cr)', 1.4) } return g + txt((x0 + x1) / 2, y - 36, lab, 'middle', 'var(--cr)') };
const mom = (x, y, lab, ccw = true) => { const r = 16; const p = ccw ? `M${x + r},${y}A${r},${r} 0 1 0 ${x},${y - r}` : `M${x - r},${y}A${r},${r} 0 1 1 ${x},${y - r}`; return `<path d="${p}" fill="none" stroke="var(--cr)" stroke-width="2.2"/>` + arr(x + (ccw ? 4 : -4), y - r, x + (ccw ? -1 : 1), y - r, 'var(--cr)', 2.2) + txt(x, y - r - 8, lab, 'middle', 'var(--cr)') };
const dim = (x0, x1, y, lab) => `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="var(--mut)"/><line x1="${x0}" y1="${y - 5}" x2="${x0}" y2="${y + 5}" stroke="var(--mut)"/><line x1="${x1}" y1="${y - 5}" x2="${x1}" y2="${y + 5}" stroke="var(--mut)"/>` + txt((x0 + x1) / 2, y + 16, lab);
const mat = (rows, d = 2) => R`\begin{pmatrix}` + rows.map(r => r.map(v => fm(v, d)).join('&')).join(R`\\`) + R`\end{pmatrix}`;
const S = []; ISA.P = S;

/* ---------- 1. Strain from a displacement field (S1) ---------- */
S.push({id: 'strain-field', s: 1, t: 'Strain tensor from a displacement field', k: 'Midterm, exercise 1 type',
  g: () => ({a: ri(2, 6), b: ri(-3, 3), c: ri(-3, 3), d: ri(-4, 2)}),
  st: d => R`<p>A thin plate moves with the plane displacement field (lengths in m)</p>\[u_x=10^{-4}\left(${d.a}x${d.b < 0 ? '' : '+'}${d.b}y\right),\qquad u_y=10^{-4}\left(${d.c}x${d.d < 0 ? '' : '+'}${d.d}y\right),\qquad u_z=0\]<p>Find the strain tensor [D], the principal strains and directions, and the rigid rotation. Give strains in units of \(10^{-4}\).</p>`,
  steps: d => { const ex = d.a, ey = d.d, g = d.b + d.c, C = (ex + ey) / 2, Rr = Math.hypot((ex - ey) / 2, g / 2), th = 0.5 * Math.atan2(g, ex - ey) / D2R; return [
    {q: R`\(\varepsilon_{xx}=\partial u_x/\partial x\)`, u: '×10⁻⁴', a: ex, h: 'Differentiate u_x with respect to x.', s: R`\(\varepsilon_{xx}=${ex}\cdot10^{-4}\)`},
    {q: R`\(\varepsilon_{yy}=\partial u_y/\partial y\)`, u: '×10⁻⁴', a: ey, h: 'Differentiate u_y with respect to y.', s: R`\(\varepsilon_{yy}=${ey}\cdot10^{-4}\)`},
    {q: R`Engineering shear strain \(\gamma_{xy}\)`, u: '×10⁻⁴', a: g, h: R`\(\gamma_{xy}=\partial u_x/\partial y+\partial u_y/\partial x=2\varepsilon_{xy}\).`, s: R`\(\gamma_{xy}=${d.b}+${d.c}=${g}\cdot10^{-4}\), so \(\varepsilon_{xy}=${fm(g / 2, 2)}\cdot10^{-4}\)`},
    {q: R`Largest principal strain \(\varepsilon_I\) (in the plane)`, u: '×10⁻⁴', a: C + Rr, h: R`\(\varepsilon_{I,II}=\frac{\varepsilon_{xx}+\varepsilon_{yy}}2\pm\sqrt{\left(\frac{\varepsilon_{xx}-\varepsilon_{yy}}2\right)^2+\varepsilon_{xy}^2}\). Use ε_xy = γ/2.`, s: R`\(${fm(C, 2)}+\sqrt{${fm((ex - ey) / 2, 2)}^2+${fm(g / 2, 2)}^2}=${fm(C + Rr, 3)}\)`},
    {q: R`Smallest in-plane principal strain \(\varepsilon_{II}\)`, u: '×10⁻⁴', a: C - Rr, h: 'Same centre, minus the radius.', s: R`\(${fm(C, 2)}-${fm(Rr, 3)}=${fm(C - Rr, 3)}\)`},
    {q: R`Angle \(\theta_p\) from x to the direction of \(\varepsilon_I\)`, u: '°', a: th, abs: 0.6, h: R`\(\tan2\theta_p=\frac{2\varepsilon_{xy}}{\varepsilon_{xx}-\varepsilon_{yy}}=\frac{\gamma_{xy}}{\varepsilon_{xx}-\varepsilon_{yy}}\); take the quadrant from the signs of numerator and denominator.`, s: R`\(\theta_p=\tfrac12\,\mathrm{atan2}(${g},${ex - ey})=${fm(th, 2)}^\circ\)`},
    {q: R`Rigid rotation \(\omega_z=\tfrac12\left(\partial u_y/\partial x-\partial u_x/\partial y\right)\)`, u: '×10⁻⁴ rad', a: (d.c - d.b) / 2, h: 'Antisymmetric part of the displacement gradient: it does not deform.', s: R`\(\omega_z=\tfrac12(${d.c}-(${d.b}))=${fm((d.c - d.b) / 2, 2)}\cdot10^{-4}\) rad`},
    {q: R`Volumetric strain \(I_1^\varepsilon=\Delta V/V\)`, u: '×10⁻⁴', a: ex + ey, h: 'Trace of [D]; here ε_zz = 0.', s: R`\(I_1^\varepsilon=${ex}+(${ey})+0=${ex + ey}\cdot10^{-4}\)`}] }});

/* ---------- 2. Same stress state? invariants (S2) ---------- */
S.push({id: 'invariants', s: 2, t: 'Two tensors, one stress state? Invariants and principal stresses', k: 'Midterm 18/19, exercise 1 type (no Mohr circle)',
  g: () => { const sx = ri(-4, 8) * 10, sy = ri(-4, 8) * 10, t = ri(-5, 5) * 10 || 20, sz = pk([0, 10, 20, -10]), th = pk([30, 45, 60]); return {sx, sy, t, sz, th} },
  st: d => { const C = (d.sx + d.sy) / 2, Dd = (d.sx - d.sy) / 2, c = Math.cos(2 * d.th * D2R), s = Math.sin(2 * d.th * D2R); const x2 = C + Dd * c + d.t * s, y2 = C - Dd * c - d.t * s, t2 = -Dd * s + d.t * c; d.T2 = [x2, y2, t2];
    return R`<p>Two stress tensors at points of an isotropic linear elastic solid (MPa):</p>\[[T^1]=${mat([[d.sx, d.t, 0], [d.t, d.sy, 0], [0, 0, d.sz]], 0)}\qquad [T^2]=${mat([[x2, t2, 0], [t2, y2, 0], [0, 0, d.sz]], 2)}\]<p>Decide with the invariants whether they describe the same stress state, then find the principal stresses and the maximum shear stress, without using Mohr's circle.</p>` },
  steps: d => { const I1 = d.sx + d.sy + d.sz, I2 = d.sx * d.sy + d.sy * d.sz + d.sz * d.sx - d.t * d.t, I3 = d.sz * (d.sx * d.sy - d.t * d.t); const [x2, y2, t2] = d.T2; const I1b = x2 + y2 + d.sz, I2b = x2 * y2 + y2 * d.sz + d.sz * x2 - t2 * t2; const C = (d.sx + d.sy) / 2, Rr = Math.hypot((d.sx - d.sy) / 2, d.t); const p = [C + Rr, C - Rr, d.sz].sort((a, b) => b - a); return [
    {q: R`\(I_1\) of \([T^1]\)`, u: 'MPa', a: I1, h: R`\(I_1=\sigma_x+\sigma_y+\sigma_z\)`, s: R`\(I_1=${d.sx}+${d.sy}+${d.sz}=${I1}\)`},
    {q: R`\(I_2\) of \([T^1]\)`, u: 'MPa²', a: I2, h: R`\(I_2=\sigma_x\sigma_y+\sigma_y\sigma_z+\sigma_z\sigma_x-\tau_{yz}^2-\tau_{zx}^2-\tau_{xy}^2\)`, s: R`\(I_2=${fm(I2, 1)}\)`},
    {q: R`\(I_3=|T^1|\)`, u: 'MPa³', a: I3, abs: 1, h: R`With \(\tau_{xz}=\tau_{yz}=0\) the determinant is \(\sigma_z(\sigma_x\sigma_y-\tau_{xy}^2)\).`, s: R`\(I_3=${d.sz}\cdot(${d.sx}\cdot${d.sy}-${d.t}^2)=${fm(I3, 0)}\)`},
    {q: R`\(I_1\) of \([T^2]\) (equal to that of \([T^1]\) if it is the same state)`, u: 'MPa', a: I1b, h: 'Add the diagonal of the second tensor.', s: R`\(I_1=${fm(I1b, 2)}\) and \(I_2=${fm(I2b, 1)}\): same invariants, so \([T^2]\) is \([T^1]\) seen from axes rotated \(${d.th}^\circ\) about z.`},
    {q: R`\(\sigma_I\)`, u: 'MPa', a: p[0], h: R`Solve \(\sigma^3-I_1\sigma^2+I_2\sigma-I_3=0\). Since z is principal, \(\sigma_z\) is one root and the other two come from the in-plane block.`, s: R`Roots: \(${fm(C, 2)}\pm${fm(Rr, 2)}\) and \(${d.sz}\) → \(\sigma_I=${fm(p[0], 2)}\)`},
    {q: R`\(\sigma_{II}\)`, u: 'MPa', a: p[1], h: R`Order the three roots: \(\sigma_I\ge\sigma_{II}\ge\sigma_{III}\).`, s: R`\(\sigma_{II}=${fm(p[1], 2)}\)`},
    {q: R`\(\sigma_{III}\)`, u: 'MPa', a: p[2], h: 'The smallest root.', s: R`\(\sigma_{III}=${fm(p[2], 2)}\)`},
    {q: R`Absolute maximum shear stress`, u: 'MPa', a: (p[0] - p[2]) / 2, h: R`\(\tau_{max}=(\sigma_I-\sigma_{III})/2\), on the planes that bisect principal planes I and III.`, s: R`\(\tau_{max}=(${fm(p[0], 2)}-(${fm(p[2], 2)}))/2=${fm((p[0] - p[2]) / 2, 2)}\)`}] }});

/* ---------- 3. Stress vector on a plane (S2) ---------- */
const NV = [[[1, 2, 2], 3, R`\tfrac13(1,2,2)`], [[2, 1, 2], 3, R`\tfrac13(2,1,2)`], [[2, 2, 1], 3, R`\tfrac13(2,2,1)`], [[0, 3, 4], 5, R`\tfrac15(0,3,4)`], [[3, 0, 4], 5, R`\tfrac15(3,0,4)`]];
S.push({id: 'stress-vector', s: 2, t: 'Stress vector, normal and shear stress on a plane', k: 'Midterm, exercise 1 type',
  g: () => ({T: [[ri(-5, 8) * 10, ri(-4, 4) * 10, ri(-3, 3) * 10], [0, ri(-5, 8) * 10, ri(-3, 3) * 10], [0, 0, ri(-5, 6) * 10]], n: pk(NV)}),
  st: d => { const T = d.T; T[1][0] = T[0][1]; T[2][0] = T[0][2]; T[2][1] = T[1][2]; return R`<p>At a point P the stress tensor is (MPa)</p>\[[T]=${mat(T, 0)}\]<p>Find the stress vector, the normal stress and the shear stress on the plane π through P with unit normal \(\vec n=${d.n[2]}\).</p>` },
  steps: d => { const T = d.T, n = d.n[0].map(v => v / d.n[1]); const s = T.map(r => r[0] * n[0] + r[1] * n[1] + r[2] * n[2]); const sn = s[0] * n[0] + s[1] * n[1] + s[2] * n[2]; const mag = Math.hypot(...s); const tau = Math.sqrt(Math.max(mag * mag - sn * sn, 0)); const L = ['x', 'y', 'z']; return [
    ...[0, 1, 2].map(i => ({q: R`\(\sigma^*_${L[i]}\)`, u: 'MPa', a: s[i], h: R`Row ${i + 1} of [T] times \((l,m,n)\).`, s: R`\(\sigma^*_${L[i]}=${T[i].map((v, j) => `${v}\cdot${fm(n[j], 4)}`).join('+')}=${fm(s[i], 3)}\)`})),
    {q: R`Normal stress \(\sigma_n=\vec\sigma\cdot\vec n\)`, u: 'MPa', a: sn, h: 'Dot product of the stress vector with the normal.', s: R`\(\sigma_n=${fm(sn, 3)}\)`},
    {q: R`Shear stress \(\tau=\sqrt{\sigma^2-\sigma_n^2}\)`, u: 'MPa', a: tau, h: R`First \(|\vec\sigma|^2=\sigma_x^{*2}+\sigma_y^{*2}+\sigma_z^{*2}\).`, s: R`\(|\vec\sigma|=${fm(mag, 3)}\Rightarrow\tau=\sqrt{${fm(mag * mag, 1)}-${fm(sn * sn, 1)}}=${fm(tau, 3)}\)`}] }});

/* ---------- 4. Confined block (S3, S5) ---------- */
S.push({id: 'confined-block', s: 3, t: 'Block confined between rigid walls', k: 'Midterm 18/19, exercise 2 type',
  g: () => ({sg: ri(5, 15) * 10, E: pk([70, 110, 200]), nu: pk([0.25, 0.3, 0.33]), l: ri(2, 6) * 50}),
  fig: d => svg(150, `<rect x="110" y="40" width="150" height="90" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.5"/><line x1="100" y1="20" x2="100" y2="140" stroke="var(--ink)" stroke-width="4"/><line x1="270" y1="20" x2="270" y2="140" stroke="var(--ink)" stroke-width="4"/><line x1="90" y1="140" x2="280" y2="140" stroke="var(--ink)" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map(i => arr(120 + i * 26, 16, 120 + i * 26, 38, 'var(--cr)', 1.6)).join('')}${txt(185, 12, 'σ = ' + d.sg + ' MPa', 'middle', 'var(--cr)')}${txt(60, 85, 'rigid')}${txt(320, 85, 'rigid')}${arr(330, 120, 370, 120, 'var(--ink)', 1.4)}${txt(374, 124, 'y', 'start')}${arr(330, 120, 330, 84, 'var(--ink)', 1.4)}${txt(330, 78, 'z')}${txt(185, 90, 'l = ' + d.l + ' mm')}`),
  st: d => R`<p>A block of an isotropic material (E = ${d.E} GPa, ν = ${d.nu}) of height l = ${d.l} mm sits on a rigid floor between two rigid, frictionless walls normal to y, so \(\varepsilon_{yy}=0\). It is free in x. A uniform compression σ = ${d.sg} MPa is applied on the top face (along z).</p>`,
  steps: d => { const sz = -d.sg, sy = d.nu * sz, E = d.E * 1000, ex = -d.nu * (sy + sz) / E, ez = (sz - d.nu * sy) / E, vm = Math.sqrt(((0 - sy) ** 2 + (sy - sz) ** 2 + (sz - 0) ** 2) / 2); return [
    {q: R`\(\sigma_z\) (with sign)`, u: 'MPa', a: sz, h: 'Compression is negative.', s: R`\(\sigma_z=-${d.sg}\) MPa`},
    {q: R`\(\sigma_y\), the reaction of the walls`, u: 'MPa', a: sy, h: R`Hooke along y with \(\sigma_x=0\): \(\varepsilon_y=\frac{\sigma_y}E-\frac\nu E(\sigma_x+\sigma_z)=0\).`, s: R`\(\sigma_y=\nu\sigma_z=${d.nu}\cdot(-${d.sg})=${fm(sy, 2)}\) MPa`},
    {q: R`\(\varepsilon_x\)`, u: 'µε (×10⁻⁶)', a: ex * 1e6, h: R`\(\varepsilon_x=\frac{\sigma_x}E-\frac\nu E(\sigma_y+\sigma_z)\), with E in MPa.`, s: R`\(\varepsilon_x=-\frac{${d.nu}}{${E}}(${fm(sy, 2)}${sz})=${fm(ex * 1e6, 1)}\cdot10^{-6}\)`},
    {q: R`\(\varepsilon_z\)`, u: 'µε (×10⁻⁶)', a: ez * 1e6, h: R`\(\varepsilon_z=\frac{\sigma_z}E-\frac\nu E(\sigma_x+\sigma_y)\)`, s: R`\(\varepsilon_z=\frac{${sz}-${d.nu}\cdot(${fm(sy, 2)})}{${E}}=${fm(ez * 1e6, 1)}\cdot10^{-6}\)`},
    {q: R`Change of height \(\Delta l\) (negative if it shortens)`, u: 'mm', a: ez * d.l, h: R`\(\Delta l=\varepsilon_z\,l\)`, s: R`\(\Delta l=${fm(ez * 1e6, 1)}\cdot10^{-6}\cdot${d.l}=${fm(ez * d.l, 4)}\) mm`},
    {q: R`Von Mises equivalent stress`, u: 'MPa', a: vm, h: R`Principal stresses are 0, \(\sigma_y\), \(\sigma_z\). Use \(\sigma_{eq}=\sqrt{\tfrac12[(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2]}\).`, s: R`\(\sigma_{eq}=${fm(vm, 2)}\) MPa: the minimum yield stress \(\sigma_e\) that avoids plasticity`},
    {q: R`Tresca equivalent stress \(\sigma_1-\sigma_3\)`, u: 'MPa', a: d.sg, h: 'Largest principal stress minus the smallest.', s: R`\(0-(-${d.sg})=${d.sg}\) MPa. Tresca asks for a higher σe than Von Mises: it is more conservative.`}] }});

/* ---------- 5. Plate: superposed states, rotation and failure (S2, S5, S6) ---------- */
S.push({id: 'plate-superpose', s: 5, t: 'Plate under two load cases: rotate, add and check failure', k: 'Final 25/26 type (ice sheet)',
  g: () => ({A: [ri(-6, 10) * 5, ri(-6, 10) * 5, ri(-6, 6) * 5], B: [ri(-4, 10) * 5, ri(-4, 6) * 5, ri(-4, 4) * 5], th: pk([20, 30, 45, 60]), se: pk([150, 200, 250])}),
  fig: d => { const sq = (cx, rot, lab, ax) => { const c = 'var(--cr)', b = 'var(--pr)'; let g = `<g transform="rotate(${-rot} ${cx} 72)"><rect x="${cx - 26}" y="46" width="52" height="52" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.5"/>`; g += arr(cx + 28, 72, cx + 52, 72, c) + arr(cx - 28, 72, cx - 52, 72, c) + arr(cx, 44, cx, 20, c) + arr(cx, 100, cx, 124, c); g += arr(cx - 18, 42, cx + 18, 42, b, 1.6) + arr(cx + 18, 102, cx - 18, 102, b, 1.6) + arr(cx + 30, 90, cx + 30, 54, b, 1.6) + arr(cx - 30, 54, cx - 30, 90, b, 1.6); g += `<line x1="${cx}" y1="72" x2="${cx + 64}" y2="72" stroke="var(--mut)" stroke-dasharray="3 3"/>` + txt(cx + 70, 76, ax, 'start') + '</g>'; return g + txt(cx, 148, lab) }; return svg(155, sq(95, 0, 'state A, axes x, y', 'x') + sq(290, d.th, `state B, axes x′, y′ (θ = ${d.th}°)`, 'x′') + txt(192, 78, '+') + `<line x1="290" y1="72" x2="370" y2="72" stroke="var(--rule)"/>`) },
  st: d => R`<p>A point of a thin plate (plane stress) carries the state A in axes x, y and, from a second load case, the state B given in axes x′, y′ rotated \(\theta=${d.th}^\circ\) counterclockwise from x (MPa):</p>\[A:\ \sigma_x=${d.A[0]},\ \sigma_y=${d.A[1]},\ \tau_{xy}=${d.A[2]}\]\[B:\ \sigma_{x'}=${d.B[0]},\ \sigma_{y'}=${d.B[1]},\ \tau_{x'y'}=${d.B[2]}\]<p>Superpose both states and check yield with σe = ${d.se} MPa.</p>`,
  steps: d => { const [a, b, t] = d.B, C = (a + b) / 2, Dd = (a - b) / 2, c = Math.cos(2 * d.th * D2R), s = Math.sin(2 * d.th * D2R); const bx = C + Dd * c - t * s, by = C - Dd * c + t * s, bt = Dd * s + t * c; const sx = d.A[0] + bx, sy = d.A[1] + by, tt = d.A[2] + bt; const Cc = (sx + sy) / 2, Rr = Math.hypot((sx - sy) / 2, tt), s1 = Cc + Rr, s2 = Cc - Rr; const vm = Math.sqrt(sx * sx - sx * sy + sy * sy + 3 * tt * tt); const tr = Math.max(Math.abs(s1 - s2), Math.abs(s1), Math.abs(s2)); return [
    {q: R`State B in x, y: \(\sigma_x^B\)`, u: 'MPa', a: bx, h: R`x is at \(-\theta\) from x′: \(\sigma_x=\frac{\sigma_{x'}+\sigma_{y'}}2+\frac{\sigma_{x'}-\sigma_{y'}}2\cos2\theta-\tau_{x'y'}\sin2\theta\).`, s: R`\(\sigma_x^B=${fm(C, 2)}+${fm(Dd, 2)}\cdot${fm(c, 4)}-(${t})\cdot${fm(s, 4)}=${fm(bx, 3)}\)`},
    {q: R`\(\sigma_y^B\)`, u: 'MPa', a: by, h: R`\(\sigma_x^B+\sigma_y^B=\sigma_{x'}+\sigma_{y'}\) (first invariant).`, s: R`\(\sigma_y^B=${fm(a + b, 2)}-${fm(bx, 3)}=${fm(by, 3)}\)`},
    {q: R`\(\tau_{xy}^B\)`, u: 'MPa', a: bt, h: R`\(\tau_{xy}=\frac{\sigma_{x'}-\sigma_{y'}}2\sin2\theta+\tau_{x'y'}\cos2\theta\)`, s: R`\(\tau_{xy}^B=${fm(Dd, 2)}\cdot${fm(s, 4)}+(${t})\cdot${fm(c, 4)}=${fm(bt, 3)}\)`},
    {q: R`Total \(\sigma_x\)`, u: 'MPa', a: sx, h: 'Superposition: add component by component, both in x, y.', s: R`\(${d.A[0]}+${fm(bx, 3)}=${fm(sx, 3)}\)`},
    {q: R`Total \(\tau_{xy}\)`, u: 'MPa', a: tt, h: 'Same for the shear component.', s: R`\(${d.A[2]}+${fm(bt, 3)}=${fm(tt, 3)}\) (and \(\sigma_y=${fm(sy, 3)}\))`},
    {q: R`Largest principal stress \(\sigma_1\)`, u: 'MPa', a: s1, h: R`\(\sigma_{1,2}=\frac{\sigma_x+\sigma_y}2\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}2\right)^2+\tau_{xy}^2}\)`, s: R`\(\sigma_1=${fm(Cc, 3)}+${fm(Rr, 3)}=${fm(s1, 3)}\), \(\sigma_2=${fm(s2, 3)}\)`},
    {q: R`Von Mises equivalent stress`, u: 'MPa', a: vm, h: R`Plane stress: \(\sigma_{eq}=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}\).`, s: R`\(\sigma_{eq}=${fm(vm, 3)}\) MPa`},
    {q: R`Safety factor with Von Mises, \(n=\sigma_e/\sigma_{eq}\)`, u: '', a: d.se / vm, h: 'Divide the yield stress by the equivalent stress.', s: R`\(n=${d.se}/${fm(vm, 3)}=${fm(d.se / vm, 3)}\)`},
    {q: R`Safety factor with Tresca (remember \(\sigma_3=0\))`, u: '', a: d.se / tr, h: R`\(\sigma_{eq}^{T}=\max(|\sigma_1-\sigma_2|,|\sigma_1|,|\sigma_2|)\).`, s: R`\(\sigma_{eq}^T=${fm(tr, 3)}\Rightarrow n=${fm(d.se / tr, 3)}\), never larger than the Von Mises one`}] }});

/* ---------- 6. Strain rosette (S1, S3, S6) ---------- */
S.push({id: 'rosette', s: 6, t: 'Strain-gauge rosette 0°/45°/90° to principal stresses', k: 'Exercises of Sections 1 and 6',
  g: () => ({a: ri(-2, 8) * 50, b: ri(-4, 8) * 50, c: ri(-4, 6) * 50, E: pk([70, 72, 110, 210]), nu: pk([0.3, 0.33, 0.25])}),
  fig: d => svg(130, `<rect x="140" y="20" width="120" height="100" fill="var(--pan)" stroke="var(--rule)"/>${[0, 45, 90].map((a, i) => `<g transform="rotate(${-a} 200 70)"><rect x="205" y="64" width="44" height="12" rx="2" fill="none" stroke="${['var(--cr)', 'var(--pr)', 'var(--ok)'][i]}" stroke-width="2"/></g>`).join('')}${txt(270, 74, 'a (0°)', 'start', 'var(--cr)')}${txt(250, 28, 'b (45°)', 'start', 'var(--pr)')}${txt(200, 14, 'c (90°)', 'middle', 'var(--ok)')}`),
  st: d => R`<p>A rectangular rosette on the free surface of a part (plane stress) reads, in µε: \(\varepsilon_a=${d.a}\) (along x), \(\varepsilon_b=${d.b}\) (at 45°), \(\varepsilon_c=${d.c}\) (along y). Material: E = ${d.E} GPa, ν = ${d.nu}.</p>`,
  steps: d => { const g = 2 * d.b - d.a - d.c, C = (d.a + d.c) / 2, Rr = Math.hypot((d.a - d.c) / 2, g / 2), e1 = C + Rr, e2 = C - Rr, k = d.E * 1000 / (1 - d.nu * d.nu) * 1e-6, s1 = k * (e1 + d.nu * e2), s2 = k * (e2 + d.nu * e1); return [
    {q: R`\(\gamma_{xy}\)`, u: 'µε', a: g, h: R`At 45°: \(\varepsilon_b=\frac{\varepsilon_{xx}+\varepsilon_{yy}}2+\frac{\gamma_{xy}}2\), so \(\gamma_{xy}=2\varepsilon_b-\varepsilon_a-\varepsilon_c\).`, s: R`\(\gamma_{xy}=2\cdot${d.b}-${d.a}-(${d.c})=${g}\)`},
    {q: R`\(\varepsilon_I\)`, u: 'µε', a: e1, h: R`Centre \((\varepsilon_a+\varepsilon_c)/2\), radius \(\sqrt{((\varepsilon_a-\varepsilon_c)/2)^2+(\gamma_{xy}/2)^2}\).`, s: R`\(\varepsilon_I=${fm(C, 1)}+${fm(Rr, 2)}=${fm(e1, 2)}\)`},
    {q: R`\(\varepsilon_{II}\)`, u: 'µε', a: e2, h: 'Centre minus radius.', s: R`\(\varepsilon_{II}=${fm(e2, 2)}\)`},
    {q: R`\(\sigma_I\) (plane stress)`, u: 'MPa', a: s1, h: R`\(\sigma_I=\frac E{1-\nu^2}(\varepsilon_I+\nu\varepsilon_{II})\) with E in MPa and strains ×10⁻⁶.`, s: R`\(\sigma_I=\frac{${d.E * 1000}}{1-${d.nu}^2}(${fm(e1, 1)}+${d.nu}\cdot${fm(e2, 1)})\cdot10^{-6}=${fm(s1, 2)}\)`},
    {q: R`\(\sigma_{II}\)`, u: 'MPa', a: s2, h: R`\(\sigma_{II}=\frac E{1-\nu^2}(\varepsilon_{II}+\nu\varepsilon_I)\)`, s: R`\(\sigma_{II}=${fm(s2, 2)}\)`},
    {q: R`Out-of-plane strain \(\varepsilon_{zz}\)`, u: 'µε', a: -d.nu / (1 - d.nu) * (e1 + e2), h: R`\(\varepsilon_{zz}=-\frac\nu E(\sigma_I+\sigma_{II})=-\frac\nu{1-\nu}(\varepsilon_I+\varepsilon_{II})\).`, s: R`\(\varepsilon_{zz}=${fm(-d.nu / (1 - d.nu) * (e1 + e2), 2)}\) µε: the gauge cannot see it, but the plate gets thinner or thicker`}] }});

/* ---------- 7. Degree of static indeterminacy (S7) ---------- */
const DS = [
  {L: 'Pinned A, rollers at B and C (two spans)', sup: [['pin', 0], ['roll', .5], ['roll', 1]], h: [], R: 4, IL: 0, b: 1},
  {L: 'Clamp at A, hinge at B, roller at C (Gerber beam)', sup: [['clampL', 0], ['roll', 1]], h: [.55], R: 4, IL: 2, b: 2},
  {L: 'Clamps at both ends with a hinge in between', sup: [['clampL', 0], ['clampR', 1]], h: [.5], R: 6, IL: 2, b: 2},
  {L: 'Pinned A, rollers at C and D, hinge at E, clamp at F', sup: [['pin', 0], ['roll', .33], ['roll', .62], ['clampR', 1]], h: [.8], R: 7, IL: 2, b: 2},
  {L: 'Pinned supports at both ends', sup: [['pin', 0], ['pin', 1]], h: [], R: 4, IL: 0, b: 1},
  {L: 'Clamp at A, rollers at B and C', sup: [['clampL', 0], ['roll', .5], ['roll', 1]], h: [], R: 5, IL: 0, b: 1},
  {L: 'Pinned A, hinges at B and C, rollers at D and E', sup: [['pin', 0], ['roll', .66], ['roll', 1]], h: [.3, .45], R: 4, IL: 4, b: 3}];
S.push({id: 'dsi', s: 7, t: 'Count the degree of static indeterminacy', k: 'Final exam, first part of the beam exercise',
  g: () => ({c: pk(DS)}),
  fig: d => { const x0 = 40, x1 = 360, y = 60; let g = beam(x0, x1, y); for (const [k, u] of d.c.sup) g += sup(x0 + (x1 - x0) * u, y, k); for (const u of d.c.h) g += hinge(x0 + (x1 - x0) * u, y); return svg(110, g) },
  st: d => R`<p>${d.c.L}. Plane structure, all bars on one straight line. Find the external, internal and global degrees of static indeterminacy and say whether the structure is a mechanism, isostatic or hyperstatic.</p>`,
  steps: d => { const c = d.c, ED = c.R - 3, ID = c.IL - (3 * c.b - 3), D = ED + ID; return [
    {q: 'Number of reactions R', u: '', a: c.R, abs: 0.01, h: 'Roller 1, pinned support 2, clamp 3.', s: R`\(R=${c.R}\)`},
    {q: R`\(EDSI=R-EDOF\)`, u: '', a: ED, abs: 0.01, h: 'A plane rigid body has EDOF = 3.', s: R`\(EDSI=${c.R}-3=${ED}\)`},
    {q: 'Internal links IL', u: '', a: c.IL, abs: 0.01, h: 'A hinge joining n bars gives 2(n − 1) links; a hinge inside a straight beam joins 2 bars.', s: R`\(IL=${c.IL}\)`},
    {q: R`\(IDOF=3\cdot\text{bars}-3\)`, u: '', a: 3 * c.b - 3, abs: 0.01, h: 'Each hinge splits the beam into one more bar.', s: R`${c.b} bar${c.b > 1 ? 's' : ''}: \(IDOF=3\cdot${c.b}-3=${3 * c.b - 3}\)`},
    {q: R`\(IDSI=IL-IDOF\)`, u: '', a: ID, abs: 0.01, h: 'Subtract.', s: R`\(IDSI=${c.IL}-${3 * c.b - 3}=${ID}\)`},
    {q: R`\(DSI=EDSI+IDSI\)`, u: '', a: D, abs: 0.01, h: 'Add both.', s: R`\(DSI=${D}\): ${D < 0 ? 'mechanism' : D === 0 ? 'isostatic, reactions from statics alone' : `hyperstatic of degree ${D}: you need ${D} compatibility equation${D > 1 ? 's' : ''} (Section 12)`}`}] }});

/* ---------- 8. Simply supported beam: reactions and diagrams (S7, S8) ---------- */
S.push({id: 'ss-beam', s: 8, t: 'Simply supported beam: reactions, shear and moment', k: 'Final exam, beam exercise',
  g: () => { const L = ri(4, 8); return {L, a: ri(1, L - 1), P: ri(2, 8) * 5, q: ri(1, 6) * 2} },
  fig: d => { const x0 = 50, x1 = 350, y = 80, xa = x0 + (x1 - x0) * d.a / d.L; return svg(150, beam(x0, x1, y) + sup(x0, y, 'pin') + sup(x1, y, 'roll') + udl(x0, x1, y, 'q = ' + d.q + ' kN/m') + arr(xa, y - 70, xa, y - 36, 'var(--ink)', 2.2) + txt(xa + 6, y - 60, 'P = ' + d.P + ' kN', 'start') + dim(x0, xa, y + 44, 'a = ' + d.a + ' m') + dim(x0, x1, y + 62, '') + txt(x0 - 6, y - 8, 'A', 'end') + txt(x1 + 6, y - 8, 'B', 'start') + txt(200, y + 78, 'L = ' + d.L + ' m')) },
  st: d => R`<p>Beam AB of span L = ${d.L} m, pinned at A and on a roller at B, with a uniform load q = ${d.q} kN/m on the whole span and a point load P = ${d.P} kN at a = ${d.a} m from A. Take reactions upward positive and sagging moment positive.</p>`,
  steps: d => { const {L, a, P, q} = d, VA = P * (L - a) / L + q * L / 2, VB = P * a / L + q * L / 2, Ma = VA * a - q * a * a / 2; let Mm = -1e9, zm = 0; for (let i = 0; i <= 4000; i++) { const z = L * i / 4000, M = VA * z - q * z * z / 2 - (z > a ? P * (z - a) : 0); if (M > Mm) { Mm = M; zm = z } } return [
    {q: R`\(V_A\)`, u: 'kN', a: VA, h: 'Take moments about B: the uniform load acts as qL at L/2.', s: R`\(\sum M_B=0:\ V_A L=P(L-a)+qL^2/2\Rightarrow V_A=${fm(VA, 3)}\)`},
    {q: R`\(V_B\)`, u: 'kN', a: VB, h: R`\(\sum F_y=0\).`, s: R`\(V_B=P+qL-V_A=${fm(VB, 3)}\)`},
    {q: R`Shear just to the left of P, \(Q(a^-)\)`, u: 'kN', a: VA - q * a, h: R`\(Q(z)=V_A-qz\) before the load.`, s: R`\(Q(a^-)=${fm(VA, 3)}-${q}\cdot${a}=${fm(VA - q * a, 3)}\); it jumps by −P under the load`},
    {q: R`Bending moment under P, \(M(a)\)`, u: 'kN·m', a: Ma, h: R`\(M(a)=V_A a-qa^2/2\)`, s: R`\(M(a)=${fm(VA, 3)}\cdot${a}-${q}\cdot${a}^2/2=${fm(Ma, 3)}\)`},
    {q: R`Maximum bending moment`, u: 'kN·m', a: Mm, h: 'The moment is maximum where the shear changes sign: under P or where Q = 0 on the uniform-load part.', s: R`\(M_{max}=${fm(Mm, 3)}\) kN·m at z = ${fm(zm, 3)} m`},
    {q: R`Position z of the maximum moment`, u: 'm', a: zm, abs: 0.03, h: 'Look for Q(z) = 0. If it never crosses zero between supports, the maximum is under P.', s: R`\(z=${fm(zm, 3)}\) m`}] }});

/* ---------- 9. Rectangular section: N + Mx and Colignon (S9) ---------- */
S.push({id: 'rect-section', s: 9, t: 'Rectangular section: axial force, bending and shear', k: 'Final exam, stresses in a section',
  g: () => { let b, h, N, M; do { b = ri(4, 10) * 10; h = ri(10, 30) * 10; N = ri(-10, 10) * 20; M = ri(2, 20) * 2 } while (Math.abs(N * 1e3 / (b * h)) >= M * 1e6 * (h / 2) / (b * h ** 3 / 12) * 0.9 || N === 0); return {b, h, N, M, Q: ri(2, 20) * 5} },
  fig: d => { const s = 90 / Math.max(d.b, d.h); const w = d.b * s, hh = d.h * s; return svg(130, `<rect x="${200 - w / 2}" y="${65 - hh / 2}" width="${w}" height="${hh}" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.6"/>${arr(200, 65, 200, 8, 'var(--ink)', 1.2)}${txt(208, 14, 'y', 'start')}${arr(200, 65, 290, 65, 'var(--ink)', 1.2)}${txt(296, 70, 'x', 'start')}<circle cx="200" cy="65" r="3" fill="var(--cr)"/>${txt(192, 80, 'G', 'end')}${txt(200, 126, 'b = ' + d.b + ' mm')}${txt(200 + w / 2 + 6, 65 - hh / 2 + 12, 'h = ' + d.h + ' mm', 'start')}`) },
  st: d => R`<p>A beam section is a rectangle b = ${d.b} mm by h = ${d.h} mm (y vertical, through G). At the section the internal forces are N = ${d.N} kN (positive in tension), \(M_x\) = ${d.M} kN·m (positive: tension at y > 0) and \(Q_y\) = ${d.Q} kN.</p>`,
  steps: d => { const A = d.b * d.h, I = d.b * d.h ** 3 / 12, sN = d.N * 1e3 / A, sT = sN + d.M * 1e6 * (d.h / 2) / I, sB = sN - d.M * 1e6 * (d.h / 2) / I, yf = -d.N * 1e3 * I / (A * d.M * 1e6), tm = 1.5 * d.Q * 1e3 / A; return [
    {q: R`\(I_x=bh^3/12\)`, u: '×10⁶ mm⁴', a: I / 1e6, h: 'Second moment of area about the axis x through G.', s: R`\(I_x=${d.b}\cdot${d.h}^3/12=${fm(I / 1e6, 3)}\cdot10^6\) mm⁴`},
    {q: R`\(\sigma_z\) at the top fibre (y = +h/2)`, u: 'MPa', a: sT, h: R`\(\sigma_z(y)=\frac NA+\frac{M_x\,y}{I_x}\) in N and mm.`, s: R`\(\frac{${d.N * 1e3}}{${A}}+\frac{${d.M}\cdot10^6\cdot${d.h / 2}}{${fm(I, 0)}}=${fm(sT, 3)}\) MPa`},
    {q: R`\(\sigma_z\) at the bottom fibre (y = −h/2)`, u: 'MPa', a: sB, h: 'Same formula with y negative.', s: R`\(\sigma_z(-h/2)=${fm(sB, 3)}\) MPa`},
    {q: R`Position of the neutral fibre \(y_{fn}\)`, u: 'mm', a: yf, h: R`\(\sigma_z(y_{fn})=0\Rightarrow y_{fn}=-\frac{N\,I_x}{A\,M_x}\)`, s: R`\(y_{fn}=${fm(yf, 2)}\) mm (${fm(yf / d.h, 3)}h): the axial force moves the neutral fibre away from G`},
    {q: R`Maximum shear stress (Colignon)`, u: 'MPa', a: tm, h: R`\(\tau_{yz}=\frac{Q_y\,m_{e_x}^{A^*}}{a_o(y)\,I_x}\); at y = 0, \(m=b\,h^2/8\) and \(a_o=b\), which gives \(1.5\,Q_y/(bh)\).`, s: R`\(\tau_{max}=1.5\cdot${d.Q * 1e3}/${A}=${fm(tm, 3)}\) MPa`}] }});

/* ---------- 10. I-section shear stresses (S9) ---------- */
S.push({id: 'i-section', s: 9, t: 'I-section: shear stress distribution with Colignon', k: 'Section 9 exercises',
  g: () => ({B: ri(8, 20) * 10, tf: ri(8, 20), tw: ri(5, 12), H: ri(20, 50) * 10, Q: ri(5, 40) * 5}),
  fig: d => { const s = 110 / d.H, B = d.B * s, H = d.H * s, tf = Math.max(d.tf * s, 3), tw = Math.max(d.tw * s, 3), x = 200, y0 = 10; return svg(135, `<path d="M${x - B / 2},${y0}h${B}v${tf}h${-(B - tw) / 2}v${H - 2 * tf}h${(B - tw) / 2}v${tf}h${-B}v${-tf}h${(B - tw) / 2}v${-(H - 2 * tf)}h${-(B - tw) / 2}z" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.5"/>${txt(x, y0 + H + 18, 'B = ' + d.B + ', H = ' + d.H + ', t_f = ' + d.tf + ', t_w = ' + d.tw + ' mm')}${arr(x + B / 2 + 30, y0 + H * .8, x + B / 2 + 30, y0 + H * .25, 'var(--cr)')}${txt(x + B / 2 + 38, y0 + H * .5, 'Q_y', 'start', 'var(--cr)')}`) },
  st: d => R`<p>A symmetric I-section has flanges B = ${d.B} mm by \(t_f\) = ${d.tf} mm, web thickness \(t_w\) = ${d.tw} mm and total height H = ${d.H} mm. It carries \(Q_y\) = ${d.Q} kN.</p>`,
  steps: d => { const {B, tf, tw, H} = d, I = B * H ** 3 / 12 - (B - tw) * (H - 2 * tf) ** 3 / 12, mf = B * tf * (H / 2 - tf / 2), mN = mf + tw * (H / 2 - tf) ** 2 / 2, Q = d.Q * 1e3; return [
    {q: R`\(I_x\)`, u: '×10⁶ mm⁴', a: I / 1e6, h: 'Outer rectangle minus the two empty rectangles beside the web.', s: R`\(I_x=\frac{${B}\cdot${H}^3}{12}-\frac{${B - tw}\cdot${H - 2 * tf}^3}{12}=${fm(I / 1e6, 3)}\cdot10^6\)`},
    {q: R`First moment of one flange about x, \(m_{e_x}^{flange}\)`, u: '×10³ mm³', a: mf / 1e3, h: 'Area of the flange times the distance from its centroid to G.', s: R`\(${B}\cdot${tf}\cdot(${H / 2}-${tf / 2})=${fm(mf / 1e3, 3)}\cdot10^3\)`},
    {q: R`\(\tau_{yz}\) in the web just below the flange`, u: 'MPa', a: Q * mf / (tw * I), h: R`\(a_o=t_w\) there.`, s: R`\(\tau=\frac{${Q}\cdot${fm(mf, 0)}}{${tw}\cdot${fm(I, 0)}}=${fm(Q * mf / (tw * I), 3)}\) MPa`},
    {q: R`\(\tau_{yz}\) in the flange just above the junction (Colignon average)`, u: 'MPa', a: Q * mf / (B * I), h: R`Same first moment, but now \(a_o=B\).`, s: R`\(${fm(Q * mf / (B * I), 3)}\) MPa: the width jump makes the stress jump`},
    {q: R`Maximum \(\tau_{yz}\) (at the neutral axis)`, u: 'MPa', a: Q * mN / (tw * I), h: R`Add the half web above G: \(t_w\,(H/2-t_f)^2/2\).`, s: R`\(m=${fm(mN, 0)}\) mm³ → \(\tau_{max}=${fm(Q * mN / (tw * I), 3)}\) MPa`},
    {q: R`Quick check: \(Q_y/(t_w(H-2t_f))\)`, u: 'MPa', a: Q / (tw * (H - 2 * tf)), h: 'Shear divided by the web area: the web carries almost all the shear.', s: R`\(${fm(Q / (tw * (H - 2 * tf)), 3)}\) MPa, close to the Colignon values`}] }});

/* ---------- 11. Circular tube in torsion (S10) ---------- */
S.push({id: 'tube-torsion', s: 10, t: 'Circular tube in torsion (Coulomb)', k: 'Section 10 exercises',
  g: () => { const R2 = ri(15, 40); return {R2, R1: ri(0, R2 - 4), MT: ri(1, 20) / 2, G: pk([26, 27, 80, 81]), L: ri(1, 4)} },
  fig: d => svg(130, `<circle cx="120" cy="65" r="52" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.6"/>${d.R1 ? `<circle cx="120" cy="65" r="${52 * d.R1 / d.R2}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>` : ''}${arr(120, 65, 157, 28, 'var(--pr)', 1.4)}${txt(160, 26, 'R₂ = ' + d.R2 + ' mm', 'start')}${d.R1 ? txt(120, 70, 'R₁ = ' + d.R1, 'middle') : ''}<path d="M250,40 h110" stroke="var(--pr)" stroke-width="22" opacity=".25"/>${txt(305, 80, 'M_T = ' + d.MT + ' kN·m, L = ' + d.L + ' m')}`),
  st: d => R`<p>A ${d.R1 ? 'tube' : 'solid shaft'} of outer radius \(R_2\) = ${d.R2} mm${d.R1 ? ` and inner radius \(R_1\) = ${d.R1} mm` : ''}, length L = ${d.L} m, shear modulus G = ${d.G} GPa, carries a torque \(M_T\) = ${d.MT} kN·m.</p>`,
  steps: d => { const J = Math.PI / 2 * (d.R2 ** 4 - d.R1 ** 4), M = d.MT * 1e6, w = M / (d.G * 1e3 * J) * 1000; return [
    {q: R`\(J=\tfrac12\pi(R_2^4-R_1^4)\)`, u: '×10⁴ mm⁴', a: J / 1e4, h: 'Polar moment of the annulus.', s: R`\(J=${fm(J / 1e4, 3)}\cdot10^4\) mm⁴`},
    {q: R`Maximum shear stress`, u: 'MPa', a: M * d.R2 / J, h: R`\(\tau=\frac{M_T}{J}r\) at \(r=R_2\), with \(M_T\) in N·mm.`, s: R`\(\tau_{max}=\frac{${M}\cdot${d.R2}}{${fm(J, 0)}}=${fm(M * d.R2 / J, 3)}\) MPa`},
    {q: R`Shear stress at the inner surface`, u: 'MPa', a: M * d.R1 / J, abs: 0.01, h: 'Linear in r.', s: R`\(\tau(R_1)=${fm(M * d.R1 / J, 3)}\) MPa`},
    {q: R`Unit rotation \(\omega=M_T/(GJ)\)`, u: 'rad/m', a: w, h: 'G in N/mm², J in mm⁴ gives rad/mm; multiply by 1000.', s: R`\(\omega=\frac{${M}}{${d.G * 1e3}\cdot${fm(J, 0)}}=${fm(w, 5)}\) rad/m`},
    {q: R`Twist between the ends \(\phi=\omega L\)`, u: '°', a: w * d.L * 180 / Math.PI, h: 'Multiply by L and convert to degrees.', s: R`\(\phi=${fm(w * d.L, 5)}\) rad \(=${fm(w * d.L * 180 / Math.PI, 3)}^\circ\)`}] }});

/* ---------- 12. Thin-walled box in torsion (S10) ---------- */
S.push({id: 'box-torsion', s: 10, t: 'Thin-walled closed box in torsion (Bredt)', k: 'Section 10, thin-walled beams',
  g: () => ({b: ri(10, 30) * 10, h: ri(5, 20) * 10, ef: ri(2, 6), ew: ri(2, 6), MT: ri(2, 30), G: pk([27, 80])}),
  fig: d => { const s = 140 / Math.max(d.b, d.h * 1.4); const w = d.b * s, h = d.h * s; return svg(130, `<rect x="${200 - w / 2}" y="${62 - h / 2}" width="${w}" height="${h}" fill="none" stroke="var(--pr)" stroke-width="5" opacity=".5"/><rect x="${200 - w / 2}" y="${62 - h / 2}" width="${w}" height="${h}" fill="none" stroke="var(--ink)" stroke-dasharray="4 3"/>${txt(200, 62 - h / 2 - 6, 'e_f = ' + d.ef + ' mm')}${txt(200 + w / 2 + 6, 66, 'e_w = ' + d.ew + ' mm', 'start')}${txt(200, 125, 'mid-line ' + d.b + ' × ' + d.h + ' mm')}`) },
  st: d => R`<p>A closed rectangular thin-walled box has a mid-line of ${d.b} mm by ${d.h} mm, flanges (horizontal walls) of thickness \(e_f\) = ${d.ef} mm and webs of thickness \(e_w\) = ${d.ew} mm. G = ${d.G} GPa, \(M_T\) = ${d.MT} kN·m.</p>`,
  steps: d => { const Sm = d.b * d.h, M = d.MT * 1e6, q = M / (2 * Sm), oi = 2 * d.b / d.ef + 2 * d.h / d.ew, w = M / (4 * Sm * Sm * d.G * 1e3) * oi * 1000 * 180 / Math.PI; return [
    {q: R`Enclosed mid-line area \(S_m\)`, u: '×10³ mm²', a: Sm / 1e3, h: 'Area inside the mid-line, not the material area.', s: R`\(S_m=${d.b}\cdot${d.h}=${fm(Sm / 1e3, 3)}\cdot10^3\) mm²`},
    {q: R`Shear flow \(\tau e=M_T/(2S_m)\)`, u: 'N/mm', a: q, h: 'Constant all around a single closed cell.', s: R`\(\frac{${M}}{2\cdot${Sm}}=${fm(q, 3)}\) N/mm`},
    {q: R`\(\tau\) in the flanges`, u: 'MPa', a: q / d.ef, h: R`\(\tau=\frac{M_T}{2S_m e}\)`, s: R`\(${fm(q, 3)}/${d.ef}=${fm(q / d.ef, 3)}\) MPa`},
    {q: R`\(\tau\) in the webs`, u: 'MPa', a: q / d.ew, h: 'Same flow, other thickness.', s: R`\(${fm(q, 3)}/${d.ew}=${fm(q / d.ew, 3)}\) MPa: the thinner wall is the critical one`},
    {q: R`\(\oint ds/e\)`, u: '', a: oi, h: 'Two flanges and two webs.', s: R`\(2\cdot${d.b}/${d.ef}+2\cdot${d.h}/${d.ew}=${fm(oi, 3)}\)`},
    {q: R`Unit rotation \(\omega=\frac{M_T}{4S_m^2G}\oint\frac{ds}e\)`, u: '°/m', a: w, h: 'Units N, mm, then rad/mm → °/m.', s: R`\(\omega=${fm(w, 4)}\ ^\circ/\text{m}\)`}] }});

/* ---------- 13. Navier–Bresse: point moment at mid-span (S11) ---------- */
S.push({id: 'navier-bresse', s: 11, t: 'Navier–Bresse: rotations and deflections with a point moment', k: 'Final 25/26, exercise 3 part I type',
  g: () => ({L: ri(3, 8), M: ri(2, 8) * 5, EI: ri(4, 20) * 1000}),
  fig: d => svg(130, beam(50, 350, 70) + sup(50, 70, 'pin') + sup(350, 70, 'roll') + mom(200, 70, 'M₁ = ' + d.M + ' kN·m') + hinge(200, 70).replace('r="5.5"', 'r="3"') + txt(44, 60, 'A', 'end') + txt(200, 104, 'C') + txt(356, 60, 'B', 'start') + dim(50, 350, 118, 'L = ' + d.L + ' m')),
  st: d => R`<p>Beam AB, span L = ${d.L} m, pinned at A, roller at B, EI = ${d.EI} kN·m², with a concentrated moment \(M_1\) = ${d.M} kN·m at mid-span C (no other loads). Use Navier–Bresse: \(v_B=v_A+\theta_A L-\int_A^B\frac{M}{EI}(z_B-z)\,dz\). Give magnitudes.</p>`,
  steps: d => { const {L, M, EI} = d, th = M * L / (24 * EI), vq = M * L * L / (128 * EI); return [
    {q: R`Reactions \(|V_A|=|V_B|\)`, u: 'kN', a: M / L, h: 'The two reactions form a couple that balances M₁.', s: R`\(\sum M_A=0\Rightarrow|V_B|=M_1/L=${fm(M / L, 3)}\) kN, \(V_A=-V_B\)`},
    {q: R`\(|M_x|\) just to the left of C`, u: 'kN·m', a: M / 2, h: R`\(|V_A|\cdot L/2\).`, s: R`\(${fm(M / L, 3)}\cdot${L / 2}=${fm(M / 2, 3)}\); the diagram is antisymmetric and jumps by M₁ at C`},
    {q: R`\(|\theta_A|\)`, u: 'mrad', a: th * 1000, h: R`Impose \(v_B=0\). The M diagram is two triangles of height M₁/2 with opposite sign; with Mohr's second theorem the integral equals \(M_1L^2/(24EI)\).`, s: R`\(\theta_A=\frac{M_1L}{24EI}=\frac{${M}\cdot${L}}{24\cdot${EI}}=${fm(th * 1000, 4)}\) mrad`},
    {q: R`\(v_C\) at mid-span`, u: 'mm', a: 0, abs: 0.005, h: 'Load antisymmetric about C on a symmetric beam.', s: R`\(v_C=0\): C does not move, the beam rotates around it`},
    {q: R`\(|v|\) at z = L/4`, u: 'mm', a: vq * 1000, h: R`\(v(L/4)=\theta_A\frac L4-\int_0^{L/4}\frac{M(z)}{EI}(\tfrac L4-z)dz\) with \(M=V_Az\).`, s: R`\(|v|=\frac{M_1L^2}{128EI}=${fm(vq * 1000, 4)}\) mm`},
    {q: R`\(|\theta_B|\)`, u: 'mrad', a: th * 1000, h: R`\(\theta_B=\theta_A-\int_A^B\frac M{EI}dz\); the two triangles cancel.`, s: R`\(\theta_B=\theta_A\): both ends turn the same way`}] }});

/* ---------- 14. Propped cantilever with uniform load (S12) ---------- */
S.push({id: 'propped-q', s: 12, t: 'Force method: propped cantilever with a uniform load', k: 'Final exam, hyperstatic beam',
  g: () => ({L: ri(3, 8), q: ri(2, 12) * 2, EI: ri(5, 30) * 1000}),
  fig: d => svg(130, beam(50, 350, 80) + sup(50, 80, 'clampL') + sup(350, 80, 'roll') + udl(50, 350, 80, 'q = ' + d.q + ' kN/m') + txt(60, 112, 'A', 'start') + txt(350, 120, 'B') + dim(50, 350, 122, '')),
  st: d => R`<p>Beam clamped at A and on a roller at B, span L = ${d.L} m, EI = ${d.EI} kN·m², uniform load q = ${d.q} kN/m. Take \(V_B\) as the redundant: Stage I is the cantilever with q, Stage II the cantilever with \(V_B\).</p>`,
  steps: d => { const {L, q, EI} = d, v1 = q * L ** 4 / (8 * EI), VB = 3 * q * L / 8; return [
    {q: R`Degree of indeterminacy DSI`, u: '', a: 1, abs: 0.01, h: 'R = 3 + 1, EDOF = 3, no hinges.', s: R`\(DSI=4-3=1\)`},
    {q: R`Stage I: \(v_{B,I}\) (downward)`, u: 'mm', a: v1 * 1000, h: R`Cantilever with uniform load: \(v=qL^4/(8EI)\).`, s: R`\(v_{B,I}=\frac{${q}\cdot${L}^4}{8\cdot${EI}}=${fm(v1 * 1000, 3)}\) mm`},
    {q: R`Compatibility gives \(V_B\)`, u: 'kN', a: VB, h: R`\(v_B=0=-\frac{qL^4}{8EI}+\frac{V_BL^3}{3EI}\).`, s: R`\(V_B=\frac{3qL}8=${fm(VB, 3)}\) kN`},
    {q: R`\(V_A\)`, u: 'kN', a: q * L - VB, h: 'Vertical equilibrium.', s: R`\(V_A=qL-V_B=\frac{5qL}8=${fm(q * L - VB, 3)}\) kN`},
    {q: R`Clamp moment \(|M_A|\)`, u: 'kN·m', a: q * L * L / 8, h: 'Moments about A.', s: R`\(|M_A|=\frac{qL^2}2-V_BL=\frac{qL^2}8=${fm(q * L * L / 8, 3)}\) kN·m (hogging)`},
    {q: R`Largest sagging moment`, u: 'kN·m', a: 9 * q * L * L / 128, h: R`Where Q = 0, at \(z=L-V_B/q\) from A.`, s: R`\(M_{max}^+=\frac{9qL^2}{128}=${fm(9 * q * L * L / 128, 3)}\) kN·m at \(z=5L/8=${fm(5 * L / 8, 3)}\) m`}] }});

/* ---------- 15. Propped cantilever with a point load (S12) ---------- */
S.push({id: 'propped-P', s: 12, t: 'Force method: roller at A, clamp at B, point load at mid-span', k: 'Section 12 example type',
  g: () => ({L: ri(3, 8), P: ri(2, 12) * 5, EI: ri(5, 30) * 1000}),
  fig: d => svg(130, beam(50, 350, 80) + sup(50, 80, 'roll') + sup(350, 80, 'clampR') + arr(200, 22, 200, 74, 'var(--ink)', 2.2) + txt(208, 30, 'P = ' + d.P + ' kN', 'start') + txt(44, 72, 'A', 'end') + txt(340, 116, 'B') + dim(50, 350, 122, '')),
  st: d => R`<p>Beam with a roller at A and clamped at B, span L = ${d.L} m, EI = ${d.EI} kN·m², point load P = ${d.P} kN at mid-span. Take \(V_A\) as redundant (as in the slides' example): the primary structure is the cantilever clamped at B.</p>`,
  steps: d => { const {L, P, EI} = d, v1 = 5 * P * L ** 3 / (48 * EI), VA = 5 * P / 16; return [
    {q: R`Stage I: deflection of the free end A, \(v_{A,I}\)`, u: 'mm', a: v1 * 1000, h: R`Load at a = L/2 from the clamp: \(v_{tip}=\frac{Pa^2}{6EI}(3L-a)\).`, s: R`\(v_{A,I}=\frac{5PL^3}{48EI}=${fm(v1 * 1000, 3)}\) mm`},
    {q: R`\(V_A\) from \(v_A=0\)`, u: 'kN', a: VA, h: R`\(V_A L^3/(3EI)=v_{A,I}\).`, s: R`\(V_A=\frac{5P}{16}=${fm(VA, 3)}\) kN`},
    {q: R`\(V_B\)`, u: 'kN', a: P - VA, h: 'Vertical equilibrium.', s: R`\(V_B=\frac{11P}{16}=${fm(P - VA, 3)}\) kN`},
    {q: R`Clamp moment \(|M_B|\)`, u: 'kN·m', a: 3 * P * L / 16, h: 'Moments about B.', s: R`\(|M_B|=P\frac L2-V_AL=\frac{3PL}{16}=${fm(3 * P * L / 16, 3)}\) kN·m`},
    {q: R`Moment under the load`, u: 'kN·m', a: 5 * P * L / 32, h: R`\(V_A\cdot L/2\).`, s: R`\(M=\frac{5PL}{32}=${fm(5 * P * L / 32, 3)}\) kN·m (sagging)`}] }});
}
