// Interactive drawing on the home page: a tunneling diode oscillator and its limit cycle.
(function () {
  'use strict';
  const figure = document.querySelector('[data-figure="oscillator"]');
  if (!figure) return;

  // Diode current in mA at voltage v: Schulman, De Los Santos and Chow,
  // IEEE Electron Device Letters 17, 220 (1996), with a published parameter set at 300 K.
  const kT = 0.025852, a = 3.9, b = 0.05, c = 0.0874, d = 0.0073, h = 36.7, n1 = 0.0352, n2 = 0.0031;
  function diode(v) {
    const supply = Math.log((1 + Math.exp((b - c + n1 * v) / kT)) / (1 + Math.exp((b - c - n1 * v) / kT)));
    return a * supply * (Math.PI / 2 + Math.atan((c - n1 * v) / d)) + h * (Math.exp((n2 * v) / kT) - 1);
  }

  // The diode sits across a capacitor C and is fed through an inductor L from a bias voltage.
  // Time is in units of sqrt(LC). z = sqrt(L/C) in kilo-ohms: small is sinusoidal, large is relaxation.
  //   dv/dt = z (i - diode(v)),   di/dt = (bias - v) / z
  const bias = 2.6;
  function cycle(z) {
    const s = 0.01, f = (v, i) => [z * (i - diode(v)), (bias - v) / z];
    const points = [];
    let v = bias + 0.4, i = diode(bias), on = false;
    for (let k = 0; k < 9000; k++) {
      const p = f(v, i), q = f(v + (s / 2) * p[0], i + (s / 2) * p[1]);
      const r = f(v + (s / 2) * q[0], i + (s / 2) * q[1]), u = f(v + s * r[0], i + s * r[1]);
      const was = v;
      v += (s / 6) * (p[0] + 2 * q[0] + 2 * r[0] + u[0]);
      i += (s / 6) * (p[1] + 2 * q[1] + 2 * r[1] + u[1]);
      if (k > 4000 && was < bias && v >= bias) { if (on) break; on = true; }
      if (on) points.push([84 + (v / 5) * 680, 352 - (i / 41) * 340]);
    }
    return points;
  }

  const loop = figure.querySelector('.cycle'), dot = figure.querySelector('.dot');
  const slider = figure.querySelector('input'), button = figure.querySelector('button');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const secondsPerCycle = 6;
  let points = [], phase = 0, last = 0, playing = false;

  function place() {
    const p = points[Math.floor(phase * points.length) % points.length];
    dot.setAttribute('cx', p[0]);
    dot.setAttribute('cy', p[1]);
  }
  function redraw() {
    points = cycle(0.078 * Math.pow(1000 / 78, Number(slider.value)));
    loop.setAttribute('d', 'M' + points.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z');
    place();
  }
  function tick(now) {
    if (!playing) return;
    // The first frame can carry a time slightly before "last", so never step backward.
    phase = (phase + Math.min(0.05, Math.max(0, now - last) / 1000) / secondsPerCycle) % 1;
    last = now;
    place();
    requestAnimationFrame(tick);
  }
  function play(on) {
    if (on === playing) return;
    playing = on;
    button.textContent = on ? 'Pause' : 'Play';
    if (on) { last = performance.now(); requestAnimationFrame(tick); }
  }
  slider.addEventListener('input', redraw);
  button.addEventListener('click', () => play(!playing));
  calm.addEventListener('change', () => play(!calm.matches));
  figure.querySelector('.controls').hidden = false;
  redraw();
  play(!calm.matches);
})();
