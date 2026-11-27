// Yağmur efekti (canvas).

const cv = $('rain'),
  cx = cv.getContext('2d');
let rainOn = false,
  drops = [];
function sizeRain() {
  cv.width = stage.clientWidth;
  cv.height = stage.clientHeight;
  drops = Array.from({ length: 110 }, () => ({
    x: Math.random() * cv.width,
    y: Math.random() * cv.height,
    l: 8 + Math.random() * 16,
    v: 9 + Math.random() * 8,
  }));
}
function rainLoop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  if (rainOn) {
    cx.strokeStyle = 'rgba(190,205,235,.35)';
    cx.lineWidth = 1.2;
    cx.beginPath();
    for (const d of drops) {
      cx.moveTo(d.x, d.y);
      cx.lineTo(d.x - d.l * 0.18, d.y + d.l);
      d.y += d.v;
      d.x -= d.v * 0.18;
      if (d.y > cv.height) {
        d.y = -20;
        d.x = Math.random() * cv.width * 1.2;
      }
    }
    cx.stroke();
  }
  requestAnimationFrame(rainLoop);
}
new ResizeObserver(sizeRain).observe(stage);
rainLoop();
