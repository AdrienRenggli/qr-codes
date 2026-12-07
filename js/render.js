// Rendu du SVG dans l’aperçu et mise à jour des alertes.
let currentSvgString = ""; // SVG courant également conservé pour compatibilité avec le moteur d’export.
import { state } from "./state.js";
import { buildQrSvg } from "./renderer.js";
import { getContrastRatio } from "./utils.js";
import { qrContainer, previewWrapper, qrMetaBadge, alertLogoEcc, alertContrast } from "./dom.js";

export function renderQR() {
  try {
    currentSvgString = buildQrSvg(state.exportSize);
    // Inject responsive SVG into preview container
    qrContainer.innerHTML = currentSvgString.replace(
      /<svg([^>]*)width="[^"]*"\s*height="[^"]*"/,
      '<svg$1class="w-full h-full max-w-full max-h-full block"'
    );

    // Update preview backdrop for transparency
    if (state.transparentBg) {
      previewWrapper.classList.add('checkerboard');
      previewWrapper.classList.remove('bg-slate-50');
    } else {
      previewWrapper.classList.remove('checkerboard');
      previewWrapper.classList.add('bg-slate-50');
    }

    // Update metadata badge
    qrMetaBadge.textContent = `ECC: ${state.ecc} • ${state.exportSize}px`;

    // Scannability Warning 1: Logo + Low/Medium ECC
    if (state.logo.dataUrl && (state.ecc === 'L' || state.ecc === 'M')) {
      alertLogoEcc.classList.remove('hidden');
      alertLogoEcc.classList.add('flex');
    } else {
      alertLogoEcc.classList.add('hidden');
      alertLogoEcc.classList.remove('flex');
    }

    // Scannability Warning 2: Low Contrast
    if (!state.transparentBg) {
      const ratio1 = getContrastRatio(state.fgColor, state.bgColor);
      const ratio2 = state.useGradient ? getContrastRatio(state.fgColor2, state.bgColor) : ratio1;
      const minRatio = Math.min(ratio1, ratio2);
      if (minRatio < 3.0) {
        alertContrast.classList.remove('hidden');
        alertContrast.classList.add('flex');
      } else {
        alertContrast.classList.add('hidden');
        alertContrast.classList.remove('flex');
      }
    } else {
      alertContrast.classList.add('hidden');
      alertContrast.classList.remove('flex');
    }
  } catch (err) {
    console.error('QR generation error:', err);
    qrContainer.innerHTML = `<div class="text-center p-4 text-xs text-rose-600 font-medium">Content is too long for this error correction level. Try shortening the text or lowering ECC.</div>`;
  }
}
