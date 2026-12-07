// État par défaut et état partagé de QR Studio.
export const defaultState = () => ({
  contentType: 'url', // 'url' | 'wifi' | 'email'
  text: 'https://example.com',
  wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
  email: { to: '', subject: '', body: '' },
  ecc: 'M', // 'L' | 'M' | 'Q' | 'H'
  fgColor: '#0f172a',
  fgColor2: '#4f46e5',
  useGradient: false,
  gradientAngle: 45,
  bgColor: '#ffffff',
  transparentBg: false,
  dotStyle: 'rounded', // 'square' | 'rounded' | 'dots' | 'extra-rounded' | 'diamond'
  eyeStyle: 'rounded', // 'square' | 'rounded' | 'circle'
  useEyeColor: false,
  eyeColor: '#4f46e5',
  quietZone: 4,
  exportSize: 1024,
  logo: {
    dataUrl: null,
    name: '',
    sizeRatio: 0.22,
    padding: 6,
    excavate: true,
    shape: 'rounded', // 'square' | 'rounded' | 'circle'
  },
});

// État mutable partagé par l’application.
export const state = defaultState();
export function resetState() {
  const fresh = defaultState();
  for (const key of Object.keys(state)) delete state[key];
  Object.assign(state, fresh);
}
