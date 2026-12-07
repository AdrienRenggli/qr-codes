// Boutons d’export, copie et remise à zéro.
import { state, resetState } from "./state.js";
import { $ } from "./dom.js";
import { exportQr, copyQrToClipboard } from "./export.js";
import { setEcc } from "./error-correction.js";
import { syncDesignInputs } from "./design.js";
import { renderQR } from "./render.js";
import { showToast } from "./toast.js";

// Export Buttons
document.querySelectorAll('.export-btn').forEach((btn) => {
  btn.addEventListener('click', () => exportQr(btn.dataset.export));
});
$('btnCopyImg').addEventListener('click', copyQrToClipboard);

// Reset Button
$('btnReset').addEventListener('click', () => {
  resetState();
  $('inputText').value = state.text;
  $('charCount').textContent = `${state.text.length} chars`;
  $('logoInput').value = '';
  $('logoPreviewBar').classList.add('hidden');
  $('logoPreviewBar').classList.remove('flex');
  $('logoControls').classList.add('opacity-50', 'pointer-events-none');
  $('quietZone').value = state.quietZone;
  $('quietZoneVal').textContent = `${state.quietZone} modules`;
  setEcc('M');
  syncDesignInputs();
  renderQR();
  showToast('Reset to defaults');
});
