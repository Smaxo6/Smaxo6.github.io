'use strict';

const comparison = document.getElementById('comparison');
const range = document.getElementById('reveal-range');

// A local presentation of two real game renders. No data leaves this page.
function updateReveal(value) {
  const amount = Math.max(0, Math.min(100, Number(value)));
  comparison.style.setProperty('--reveal', `${amount}%`);
  range.value = String(amount);
  range.setAttribute('aria-valuetext', `${amount} % en couleurs`);
}

range.addEventListener('input', () => updateReveal(range.value));

// The image also accepts a horizontal drag. A vertical gesture still scrolls.
let start = null;
comparison.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  start = {id:event.pointerId, x:event.clientX, y:event.clientY, dragging:false};
});
comparison.addEventListener('pointermove', event => {
  if (!start || event.pointerId !== start.id) return;
  const dx = Math.abs(event.clientX - start.x);
  const dy = Math.abs(event.clientY - start.y);
  if (!start.dragging && dy > dx && dy > 7) { start = null; return; }
  if (!start.dragging && dx < 7) return;
  start.dragging = true;
  comparison.setPointerCapture(event.pointerId);
  const bounds = comparison.getBoundingClientRect();
  updateReveal(Math.round((event.clientX - bounds.left) / bounds.width * 100));
});
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  comparison.addEventListener(name, () => {start = null;});
}
