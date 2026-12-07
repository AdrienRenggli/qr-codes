// Navigation entre panneaux, types de contenu et champs de saisie.
import { state } from "./state.js";
import { $ } from "./dom.js";
import { renderQR } from "./render.js";

// Tab Switching
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle('bg-indigo-600', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('shadow-sm', active);
      b.classList.toggle('text-slate-600', !active);
      b.classList.toggle('hover:bg-slate-100', !active);
    });
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('hidden', p.id !== `panel-${target}`);
    });
  });
});

// Content Type Switching
document.querySelectorAll('.ctype-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.contentType = btn.dataset.ctype;
    document.querySelectorAll('.ctype-btn').forEach((b) => {
      const active = b.dataset.ctype === state.contentType;
      b.className = `ctype-btn py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
        active
          ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700'
          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
      }`;
    });
    ['url', 'wifi', 'email'].forEach((type) => {
      $(`fields-${type}`).classList.toggle('hidden', type !== state.contentType);
    });
    renderQR();
  });
});

// Content Inputs
$('inputText').addEventListener('input', (e) => {
  state.text = e.target.value;
  $('charCount').textContent = `${state.text.length} chars`;
  renderQR();
});

['wifiSsid', 'wifiPass', 'wifiEnc', 'wifiHidden'].forEach((id) => {
  $(id).addEventListener('input', () => {
    state.wifi.ssid = $('wifiSsid').value;
    state.wifi.password = $('wifiPass').value;
    state.wifi.encryption = $('wifiEnc').value;
    state.wifi.hidden = $('wifiHidden').checked;
    renderQR();
  });
});

['emailTo', 'emailSubject', 'emailBody'].forEach((id) => {
  $(id).addEventListener('input', () => {
    state.email.to = $('emailTo').value;
    state.email.subject = $('emailSubject').value;
    state.email.body = $('emailBody').value;
    renderQR();
  });
});
