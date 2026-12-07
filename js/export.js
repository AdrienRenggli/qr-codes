// Export SVG/PNG/JPEG/WebP et copie d’image dans le presse-papiers.
import { state } from "./state.js";
import { buildQrSvg } from "./renderer.js";
import { showToast } from "./toast.js";

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function svgToCanvasBlob(format, callback) {
  const size = state.exportSize;
  const svgStr = buildQrSvg(size);
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // JPEG does not support alpha transparency -> fill white fallback
    if (format === 'jpeg') {
      ctx.fillStyle = state.transparentBg ? '#ffffff' : state.bgColor;
      ctx.fillRect(0, 0, size, size);
    }

    ctx.drawImage(img, 0, 0, size, size);
    URL.revokeObjectURL(url);

    const mime = `image/${format}`;
    const quality = format === 'jpeg' || format === 'webp' ? 0.94 : undefined;
    canvas.toBlob((blob) => callback(blob), mime, quality);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    showToast('Export failed. Please try again.');
  };
  img.src = url;
}

function showDownloadToasts(formatLabel) {
  showToast(`Téléchargement ${formatLabel} demandé.`, {
    duration: 2600,
    next: {
      message: "Avant de l’utiliser, vérifiez votre QR code : scannez-le avec un téléphone et testez-le avec différents lecteurs et appareils.",
      options: { variant: "warning", duration: 8000 }
    }
  });
}

export function exportQr(format) {
  const timestamp = new Date().toISOString().slice(0, 10);
  if (format === 'svg') {
    const svgBlob = new Blob([buildQrSvg(state.exportSize)], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(svgBlob, `qr-code-${timestamp}.svg`);
    showDownloadToasts('SVG');
    return;
  }
  svgToCanvasBlob(format, (blob) => {
    if (!blob) return showToast('Could not generate image');
    triggerDownload(blob, `qr-code-${timestamp}.${format === 'jpeg' ? 'jpg' : format}`);
    showDownloadToasts(`${format.toUpperCase()} (${state.exportSize}px)`);
  });
}

export async function copyQrToClipboard() {
  svgToCanvasBlob('png', async (blob) => {
    if (!blob) return showToast('Failed to render PNG');
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('PNG copied to clipboard!');
      } else {
        showToast('Clipboard image copy not supported in this browser');
      }
    } catch (err) {
      console.error(err);
      showToast('Clipboard access blocked — use PNG download instead');
    }
  });
}
