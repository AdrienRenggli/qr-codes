// Formatage des contenus QR et utilitaires WCAG de contraste.
import { state } from "./state.js";

export function getPayloadString() {
  if (state.contentType === 'url') {
    return state.text.trim() || 'https://example.com';
  }
  if (state.contentType === 'wifi') {
    const esc = (s) => s.replace(/([\\;,:"])/g, '\\$1');
    const ssid = esc(state.wifi.ssid || 'MyNetwork');
    const pass = state.wifi.encryption === 'nopass' ? '' : esc(state.wifi.password);
    const hidden = state.wifi.hidden ? 'H:true;' : '';
    return `WIFI:T:${state.wifi.encryption};S:${ssid};P:${pass};${hidden};`;
  }
  if (state.contentType === 'email') {
    const to = encodeURIComponent(state.email.to.trim() || 'hello@example.com');
    const params = [];
    if (state.email.subject.trim()) params.push(`subject=${encodeURIComponent(state.email.subject.trim())}`);
    if (state.email.body.trim()) params.push(`body=${encodeURIComponent(state.email.body.trim())}`);
    return `mailto:${to}${params.length ? '?' + params.join('&') : ''}`;
  }
  return 'https://example.com';
}

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
