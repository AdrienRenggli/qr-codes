// Sélection du niveau de correction d’erreur ECC.
import { state } from "./state.js";
import { $ } from "./dom.js";
import { renderQR } from "./render.js";
import { showToast } from "./toast.js";

export function setEcc(level) {
  state.ecc = level;
  document.querySelectorAll('.ecc-btn').forEach((b) => {
    const active = b.dataset.ecc === level;
    b.className = `ecc-btn p-2.5 rounded-xl border text-left transition-all ${
      active ? 'border-indigo-600 bg-indigo-50/70' : 'border-slate-200 hover:bg-slate-50'
    }`;
    b.children[0].className = `text-sm font-bold ${active ? 'text-indigo-900' : 'text-slate-800'}`;
    b.children[1].className = `text-xs ${active ? 'text-indigo-600' : 'text-slate-500'}`;
  });
  renderQR();
}
document.querySelectorAll('.ecc-btn').forEach((btn) => {
  btn.addEventListener('click', () => setEcc(btn.dataset.ecc));
});
$('btnQuickHighEcc').addEventListener('click', () => {
  setEcc('H');
  showToast('Switched to High (H) error correction');
});
