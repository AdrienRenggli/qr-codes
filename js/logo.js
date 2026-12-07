// Import, glisser-déposer et personnalisation du logo.
import { state } from "./state.js";
import { $ } from "./dom.js";
import { renderQR } from "./render.js";
import { showToast } from "./toast.js";

// Logo Upload & Controls
function handleLogoFile(file) {
  if (!file) return;
  const validTypes = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp', 'image/gif'];
  if (!validTypes.includes(file.type)) {
    showToast('Unsupported image format. Use PNG, JPG, SVG, WebP, or GIF.');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    state.logo.dataUrl = e.target.result;
    state.logo.name = file.name;
    $('logoThumb').src = state.logo.dataUrl;
    $('logoFileName').textContent = file.name;
    $('logoPreviewBar').classList.remove('hidden');
    $('logoPreviewBar').classList.add('flex');
    $('logoControls').classList.remove('opacity-50', 'pointer-events-none');
    renderQR();
    showToast('Logo added to QR code');
  };
  reader.readAsDataURL(file);
}

$('logoInput').addEventListener('change', (e) => handleLogoFile(e.target.files[0]));

// Drag & drop visual feedback
const dropzone = $('dropzone');
['dragenter', 'dragover'].forEach((evt) => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.add('border-indigo-500', 'bg-indigo-50/50');
  });
});
['dragleave', 'drop'].forEach((evt) => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
  });
});
dropzone.addEventListener('drop', (e) => {
  if (e.dataTransfer.files.length) handleLogoFile(e.dataTransfer.files[0]);
});

$('btnRemoveLogo').addEventListener('click', () => {
  state.logo.dataUrl = null;
  state.logo.name = '';
  $('logoInput').value = '';
  $('logoPreviewBar').classList.add('hidden');
  $('logoPreviewBar').classList.remove('flex');
  $('logoControls').classList.add('opacity-50', 'pointer-events-none');
  renderQR();
  showToast('Logo removed');
});

$('logoSize').addEventListener('input', (e) => {
  const val = parseInt(e.target.value, 10);
  state.logo.sizeRatio = val / 100;
  $('logoSizeVal').textContent = `${val}%`;
  renderQR();
});

$('logoPadding').addEventListener('input', (e) => {
  const val = parseInt(e.target.value, 10);
  state.logo.padding = val;
  $('logoPaddingVal').textContent = `${val} px`;
  renderQR();
});

$('logoExcavate').addEventListener('change', (e) => {
  state.logo.excavate = e.target.checked;
  renderQR();
});

document.querySelectorAll('.lshape-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.logo.shape = btn.dataset.lshape;
    document.querySelectorAll('.lshape-btn').forEach((b) => {
      const active = b.dataset.lshape === state.logo.shape;
      b.className = `lshape-btn py-2 px-3 rounded-xl border text-xs font-medium ${
        active ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700' : 'border-slate-200 hover:bg-slate-50'
      }`;
    });
    renderQR();
  });
});
