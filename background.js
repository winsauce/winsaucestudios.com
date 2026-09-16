(function () {
  const root = document.getElementById('background');
  if (!root) return;

  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const layers = [0, 1, 2, 3].map(() => {
    const el = document.createElement('div');
    el.className = 'layer';
    return el;
  });

  for (let i = 0; i < 220; i++) {
    const r = rnd();
    const size = r < 0.08 ? 12 : r < 0.3 ? 8 : 4;
    const color = rnd() < 0.1 ? '#c8401f' : rnd() < 0.14 ? '#f5c33b' : '#232c36';
    const depth = size === 12 ? 3 : size === 8 ? 2 : rnd() < 0.5 ? 1 : 0;

    const pixel = document.createElement('div');
    pixel.className = 'pixel';
    pixel.style.left = (rnd() * 100) + '%';
    pixel.style.top = (rnd() * 100) + '%';
    pixel.style.width = size + 'px';
    pixel.style.height = size + 'px';
    pixel.style.background = color;
    pixel.style.opacity = color === '#232c36' ? '1' : '0.7';
    layers[depth].appendChild(pixel);
  }

  layers.forEach(el => root.appendChild(el));

  window.addEventListener('mousemove', e => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    layers.forEach((el, depth) => {
      const k = (depth + 1) * 14;
      el.style.transform = `translate(${(-nx * k).toFixed(1)}px, ${(-ny * k).toFixed(1)}px)`;
    });
  });
})();
