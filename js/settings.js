// Zone de silence et résolution d’export.
import { state } from "./state.js";
import { $ } from "./dom.js";
import { renderQR } from "./render.js";

// Settings Controls
$('quietZone').addEventListener('input', (e) => {
  state.quietZone = parseInt(e.target.value, 10);
  $('quietZoneVal').textContent = `${state.quietZone} modules`;
  renderQR();
});

document.querySelectorAll('.size-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.exportSize = parseInt(btn.dataset.size, 10);
    document.querySelectorAll('.size-btn').forEach((b) => {
      const active = parseInt(b.dataset.size, 10) === state.exportSize;
      b.className = `size-btn py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
        active ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700' : 'border-slate-200 hover:bg-slate-50'
      }`;
    });
    renderQR();
  });
});
