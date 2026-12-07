// Construction vectorielle du QR : modules, yeux, couleurs et logo.
import { state } from "./state.js";
import { getPayloadString } from "./utils.js";

function isFinderModule(r, c, count) {
  const inTopLeft = r < 7 && c < 7;
  const inTopRight = r < 7 && c >= count - 7;
  const inBottomLeft = r >= count - 7 && c < 7;
  return inTopLeft || inTopRight || inBottomLeft;
}

/**
 * Generates a path for a rounded rectangle with individual corner radii
 */
function roundedRectPath(x, y, w, h, tl, tr, br, bl) {
  return [
    `M ${x + tl} ${y}`,
    `H ${x + w - tr}`,
    tr ? `A ${tr} ${tr} 0 0 1 ${x + w} ${y + tr}` : '',
    `V ${y + h - br}`,
    br ? `A ${br} ${br} 0 0 1 ${x + w - br} ${y + h}` : '',
    `H ${x + bl}`,
    bl ? `A ${bl} ${bl} 0 0 1 ${x} ${y + h - bl}` : '',
    `V ${y + tl}`,
    tl ? `A ${tl} ${tl} 0 0 1 ${x + tl} ${y}` : '',
    'Z',
  ].join(' ');
}

/**
 * Renders a single 7x7 finder pattern (outer ring + 3x3 inner eye)
 */
function renderFinderEye(x, y, style, fill) {
  if (style === 'circle') {
    // Outer ring (stroke-width 1 centered at radius 3) + Inner circle (radius 1.5)
    const cx = x + 3.5;
    const cy = y + 3.5;
    return `
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${fill}" stroke-width="1" />
      <circle cx="${cx}" cy="${cy}" r="1.5" fill="${fill}" />
    `;
  }
  if (style === 'rounded') {
    // Outer rounded frame using evenodd path, inner rounded rect
    const outer = roundedRectPath(x, y, 7, 7, 1.8, 1.8, 1.8, 1.8);
    const hole = roundedRectPath(x + 1, y + 1, 5, 5, 1.1, 1.1, 1.1, 1.1);
    return `
      <path d="${outer} ${hole}" fill="${fill}" fill-rule="evenodd" />
      <rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.85" fill="${fill}" />
    `;
  }
  // Default: square
  return `
    <path d="M ${x} ${y} h 7 v 7 h -7 Z M ${x + 1} ${y + 1} h 5 v 5 h -5 Z" fill="${fill}" fill-rule="evenodd" />
    <rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${fill}" />
  `;
}

/**
 * Builds the complete standalone SVG string for the current state
 */
export function buildQrSvg(size = state.exportSize) {
  const payload = getPayloadString();
  const qr = qrcode(0, state.ecc);
  qr.addData(payload, 'Byte');
  qr.make();

  const count = qr.getModuleCount();
  const margin = state.quietZone;
  const totalModules = count + margin * 2;

  // Calculate logo geometry in module coordinates
  let logoModSize = 0;
  let logoPadMod = 0;
  let logoCenter = totalModules / 2;
  if (state.logo.dataUrl) {
    logoModSize = count * state.logo.sizeRatio;
    // Convert pixel padding (relative to 340px preview) into module units
    logoPadMod = (state.logo.padding / 340) * totalModules;
  }
  const excavateHalf = (logoModSize / 2) + logoPadMod;

  function isExcavated(r, c) {
    if (!state.logo.dataUrl || !state.logo.excavate) return false;
    const mx = margin + c + 0.5;
    const my = margin + r + 0.5;
    const dx = Math.abs(mx - logoCenter);
    const dy = Math.abs(my - logoCenter);
    if (state.logo.shape === 'circle') {
      return Math.hypot(dx, dy) < excavateHalf;
    }
    return dx < excavateHalf && dy < excavateHalf;
  }

  const isDark = (r, c) => {
    if (r < 0 || c < 0 || r >= count || c >= count) return false;
    if (isFinderModule(r, c, count)) return false;
    if (isExcavated(r, c)) return false;
    return qr.isDark(r, c);
  };

  // Defs (Gradient + Logo ClipPath)
  let defs = '';
  let fgFill = state.fgColor;
  if (state.useGradient) {
    const rad = (state.gradientAngle * Math.PI) / 180;
    const x1 = 50 - Math.cos(rad) * 50;
    const y1 = 50 - Math.sin(rad) * 50;
    const x2 = 50 + Math.cos(rad) * 50;
    const y2 = 50 + Math.sin(rad) * 50;
    defs += `
      <linearGradient id="qrGrad" x1="${x1.toFixed(1)}%" y1="${y1.toFixed(1)}%" x2="${x2.toFixed(1)}%" y2="${y2.toFixed(1)}%">
        <stop offset="0%" stop-color="${state.fgColor}" />
        <stop offset="100%" stop-color="${state.fgColor2}" />
      </linearGradient>
    `;
    fgFill = 'url(#qrGrad)';
  }

  const eyeFill = state.useEyeColor ? state.eyeColor : fgFill;

  if (state.logo.dataUrl) {
    const lx = logoCenter - logoModSize / 2;
    const ly = logoCenter - logoModSize / 2;
    if (state.logo.shape === 'circle') {
      defs += `<clipPath id="logoClip"><circle cx="${logoCenter}" cy="${logoCenter}" r="${logoModSize / 2}" /></clipPath>`;
    } else if (state.logo.shape === 'rounded') {
      const rx = logoModSize * 0.2;
      defs += `<clipPath id="logoClip"><rect x="${lx}" y="${ly}" width="${logoModSize}" height="${logoModSize}" rx="${rx}" /></clipPath>`;
    } else {
      defs += `<clipPath id="logoClip"><rect x="${lx}" y="${ly}" width="${logoModSize}" height="${logoModSize}" /></clipPath>`;
    }
  }

  // Background
  const bgRect = state.transparentBg
    ? ''
    : `<rect width="${totalModules}" height="${totalModules}" fill="${state.bgColor}" />`;

  // Finder Patterns (3 corners)
  const eyesSvg =
    renderFinderEye(margin, margin, state.eyeStyle, eyeFill) +
    renderFinderEye(margin + count - 7, margin, state.eyeStyle, eyeFill) +
    renderFinderEye(margin, margin + count - 7, state.eyeStyle, eyeFill);

  // Data Modules
  let dotsPaths = [];
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!isDark(r, c)) continue;
      const x = margin + c;
      const y = margin + r;

      if (state.dotStyle === 'square') {
        dotsPaths.push(`M ${x} ${y} h 1.02 v 1.02 h -1.02 Z`);
      } else if (state.dotStyle === 'rounded') {
        dotsPaths.push(roundedRectPath(x + 0.06, y + 0.06, 0.88, 0.88, 0.28, 0.28, 0.28, 0.28));
      } else if (state.dotStyle === 'dots') {
        const cx = x + 0.5;
        const cy = y + 0.5;
        const rad = 0.43;
        dotsPaths.push(`M ${cx - rad} ${cy} a ${rad} ${rad} 0 1 0 ${rad * 2} 0 a ${rad} ${rad} 0 1 0 ${-rad * 2} 0`);
      } else if (state.dotStyle === 'diamond') {
        dotsPaths.push(`M ${x + 0.5} ${y + 0.04} L ${x + 0.96} ${y + 0.5} L ${x + 0.5} ${y + 0.96} L ${x + 0.04} ${y + 0.5} Z`);
      } else if (state.dotStyle === 'extra-rounded') {
        // Neighbor-aware connected organic modules
        const top = isDark(r - 1, c);
        const right = isDark(r, c + 1);
        const bottom = isDark(r + 1, c);
        const left = isDark(r, c - 1);
        const rad = 0.42;
        const tl = !top && !left ? rad : 0;
        const tr = !top && !right ? rad : 0;
        const br = !bottom && !right ? rad : 0;
        const bl = !bottom && !left ? rad : 0;
        dotsPaths.push(roundedRectPath(x, y, 1.01, 1.01, tl, tr, br, bl));
      }
    }
  }

  // Logo Layer
  let logoSvg = '';
  if (state.logo.dataUrl) {
    const lx = logoCenter - logoModSize / 2;
    const ly = logoCenter - logoModSize / 2;
    logoSvg = `<image href="${state.logo.dataUrl}" x="${lx}" y="${ly}" width="${logoModSize}" height="${logoModSize}" preserveAspectRatio="xMidYMid slice" clip-path="url(#logoClip)" />`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalModules} ${totalModules}" width="${size}" height="${size}" shape-rendering="geometricPrecision">
    ${defs ? `<defs>${defs}</defs>` : ''}
    ${bgRect}
    <g>${eyesSvg}</g>
    <path d="${dotsPaths.join(' ')}" fill="${fgFill}" />
    ${logoSvg}
  </svg>`;
}
