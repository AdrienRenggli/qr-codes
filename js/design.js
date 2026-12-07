// Présélections, couleurs, dégradés, styles des modules et des yeux.
import { state } from "./state.js";
import { $ } from "./dom.js";
import { renderQR } from "./render.js";

// Color Presets
const presets = {
  classic: { fg: '#0f172a', fg2: '#0f172a', grad: false, bg: '#ffffff', eye: false },
  navy: { fg: '#1e3a8a', fg2: '#1e3a8a', grad: false, bg: '#ffffff', eye: false },
  emerald: { fg: '#065f46', fg2: '#10b981', grad: false, bg: '#ffffff', eye: false },
  sunset: { fg: '#e11d48', fg2: '#f59e0b', grad: true, bg: '#ffffff', eye: true, eyeColor: '#be123c' },
  royal: { fg: '#4f46e5', fg2: '#9333ea', grad: true, bg: '#ffffff', eye: true, eyeColor: '#3730a3' },
};

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const p = presets[btn.dataset.preset];
    state.fgColor = p.fg;
    state.fgColor2 = p.fg2;
    state.useGradient = p.grad;
    state.bgColor = p.bg;
    state.transparentBg = false;
    state.useEyeColor = p.eye;
    if (p.eyeColor) state.eyeColor = p.eyeColor;
    syncDesignInputs();
    renderQR();
  });
});

export function syncDesignInputs() {
  $('fgColor').value = state.fgColor;
  $('fgColorHex').textContent = state.fgColor;
  $('fgColor2').value = state.fgColor2;
  $('fgColor2Hex').textContent = state.fgColor2;
  $('useGradient').checked = state.useGradient;
  $('fgColor2Wrap').classList.toggle('hidden', !state.useGradient);
  $('fgColor2Wrap').classList.toggle('flex', state.useGradient);
  $('gradientAngleWrap').classList.toggle('hidden', !state.useGradient);
  $('bgColor').value = state.bgColor;
  $('bgColorHex').textContent = state.bgColor;
  $('transparentBg').checked = state.transparentBg;
  $('bgColorWrap').classList.toggle('opacity-40', state.transparentBg);
  $('useEyeColor').checked = state.useEyeColor;
  $('eyeColor').value = state.eyeColor;
  $('eyeColorHex').textContent = state.eyeColor;
  $('eyeColorWrap').classList.toggle('hidden', !state.useEyeColor);
  $('eyeColorWrap').classList.toggle('flex', state.useEyeColor);
}

// Color & Gradient Controls
$('fgColor').addEventListener('input', (e) => {
  state.fgColor = e.target.value;
  $('fgColorHex').textContent = state.fgColor;
  renderQR();
});
$('fgColor2').addEventListener('input', (e) => {
  state.fgColor2 = e.target.value;
  $('fgColor2Hex').textContent = state.fgColor2;
  renderQR();
});
$('useGradient').addEventListener('change', (e) => {
  state.useGradient = e.target.checked;
  syncDesignInputs();
  renderQR();
});
$('gradientAngle').addEventListener('input', (e) => {
  state.gradientAngle = parseInt(e.target.value, 10);
  $('gradientAngleVal').textContent = `${state.gradientAngle}°`;
  renderQR();
});
$('bgColor').addEventListener('input', (e) => {
  state.bgColor = e.target.value;
  $('bgColorHex').textContent = state.bgColor;
  renderQR();
});
$('transparentBg').addEventListener('change', (e) => {
  state.transparentBg = e.target.checked;
  syncDesignInputs();
  renderQR();
});
$('useEyeColor').addEventListener('change', (e) => {
  state.useEyeColor = e.target.checked;
  syncDesignInputs();
  renderQR();
});
$('eyeColor').addEventListener('input', (e) => {
  state.eyeColor = e.target.value;
  $('eyeColorHex').textContent = state.eyeColor;
  renderQR();
});

// Dot Style Buttons
document.querySelectorAll('.dot-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.dotStyle = btn.dataset.dot;
    document.querySelectorAll('.dot-btn').forEach((b) => {
      const active = b.dataset.dot === state.dotStyle;
      b.className = `dot-btn p-2.5 rounded-xl border text-center text-xs font-medium transition-all ${
        active ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700' : 'border-slate-200 hover:bg-slate-50'
      }`;
    });
    renderQR();
  });
});

// Eye Style Buttons
document.querySelectorAll('.eye-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.eyeStyle = btn.dataset.eye;
    document.querySelectorAll('.eye-btn').forEach((b) => {
      const active = b.dataset.eye === state.eyeStyle;
      b.className = `eye-btn p-2.5 rounded-xl border text-center text-xs font-medium transition-all ${
        active ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700' : 'border-slate-200 hover:bg-slate-50'
      }`;
    });
    renderQR();
  });
});
