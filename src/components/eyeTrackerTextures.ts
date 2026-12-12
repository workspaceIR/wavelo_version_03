import * as THREE from 'three';
import natureAlpinePhotoUrl from '../assets/images/nature_alpine_forest_1797083578201.jpg';
import natureWaterfallPhotoUrl from '../assets/images/nature_green_waterfall_1797083578953.jpg';

const loadCachedPhoto = (src: string): HTMLImageElement | null => {
  if (typeof Image === 'undefined') return null;
  const img = new Image();
  img.src = src;
  return img;
};

const NATURE_ALPINE_IMG = loadCachedPhoto(natureAlpinePhotoUrl);
const NATURE_WATERFALL_IMG = loadCachedPhoto(natureWaterfallPhotoUrl);

export type MonitorContentMode =
  | 'website'
  | 'web_showcase'
  | 'dialogue'
  | 'code'
  | 'math'
  | 'eye_scan'
  | 'video'
  | 'diagram'
  | 'random';

export type ResolvedMonitorMode = Exclude<MonitorContentMode, 'random'>;

export const MONITOR_MODES: ResolvedMonitorMode[] = [
  'website',
  'web_showcase',
  'dialogue',
  'code',
  'math',
  'eye_scan',
  'video',
  'diagram',
];

export interface MonitorConversationState {
  speaker: 'operator' | 'camera' | 'reading';
  mood: 'neutral' | 'happy' | 'sad' | 'curious';
  operatorLine: string;
  cameraLine: string;
  readingLineIndex: number;
  activeSiteName?: string;
  turnLabel?: string;
}

/**
 * 512x512 warm Scandinavian light-oak desktop grain texture.
 */
export function createOakDeskTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const baseGrad = ctx.createLinearGradient(0, 0, size, size);
    baseGrad.addColorStop(0.0, '#e5dbce');
    baseGrad.addColorStop(0.5, '#dfd3c3');
    baseGrad.addColorStop(1.0, '#d8cab8');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    const staveCount = 6;
    const staveH = size / staveCount;
    for (let s = 0; s < staveCount; s++) {
      const shade = ((s % 3) - 1) * 4;
      ctx.fillStyle = `rgba(${180 + shade}, ${160 + shade}, ${138 + shade}, 0.08)`;
      ctx.fillRect(0, s * staveH, size, staveH - 1);
      ctx.fillStyle = 'rgba(130, 108, 86, 0.1)';
      ctx.fillRect(0, s * staveH, size, 1);
    }

    let seed = 31337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 220; i++) {
      const y0 = rand() * size;
      const amp = 1 + rand() * 3.5;
      const freq = 0.008 + rand() * 0.012;
      ctx.strokeStyle =
        rand() > 0.35
          ? `rgba(156, 132, 108, ${0.06 + rand() * 0.09})`
          : `rgba(246, 240, 232, ${0.08 + rand() * 0.09})`;
      ctx.lineWidth = 0.7 + rand() * 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      for (let x = 24; x <= size; x += 24) {
        ctx.lineTo(x, y0 + Math.sin(x * freq + i) * amp);
      }
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

/**
 * Crisp engraved/printed WAVELO hardware nameplate texture for carriage & optical pod.
 */
export function createDeviceWaveloBadgeTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0e1724';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#5bb0f0';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // Mini optical iris emblem on left
    const cx = 66;
    const cy = h / 2;
    ctx.strokeStyle = '#6ec4ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#5bb0f0';
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();

    // Bold WAVELO hardware wordmark
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 54px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('WAVELO', 112, cy - 2);

    ctx.fillStyle = '#8cc9f8';
    ctx.font = '700 18px monospace';
    ctx.fillText('2-DOF', 390, cy + 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 1024x512 crisp ceramic wrap texture for the WaveloT / WAVELO studio mug.
 */
export function createWavelotMugTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#1d5b8c';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillRect(0, h - 54, w, 54);

    ctx.fillStyle = '#5bb0f0';
    ctx.fillRect(0, 46, w, 7);
    ctx.fillRect(0, h - 61, w, 7);

    ctx.strokeStyle = 'rgba(29, 91, 140, 0.14)';
    ctx.lineWidth = 2.5;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const y = h * 0.56 + Math.sin(x * 0.016 + k * 0.7) * 20 + k * 9;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    [w * 0.25, w * 0.72].forEach((cx) => {
      const cy = h * 0.44;
      ctx.strokeStyle = '#1d5b8c';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy - 40, 34, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#3c85c4';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy - 40, 21, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#0e2d48';
      ctx.beginPath();
      ctx.arc(cx, cy - 40, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f5f7fa';
      ctx.beginPath();
      ctx.arc(cx + 3.5, cy - 43.5, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f2338';
      ctx.font = '700 42px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WAVELO', cx, cy + 26);

      ctx.fillStyle = '#1d5b8c';
      ctx.font = '600 16px Inter, system-ui, sans-serif';
      ctx.fillText('WAVELOT · OPTICAL LAB', cx, cy + 53);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 512x512 dot-grid research notebook page with WAVELO math & optical calibration sketches.
 */
export function createNotebookPageTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#faf8f3';
    ctx.fillRect(0, 0, size, size);

    const spineG = ctx.createLinearGradient(0, 0, 48, 0);
    spineG.addColorStop(0, 'rgba(30, 40, 52, 0.16)');
    spineG.addColorStop(1, 'rgba(30, 40, 52, 0)');
    ctx.fillStyle = spineG;
    ctx.fillRect(0, 0, 48, size);

    ctx.fillStyle = 'rgba(29, 91, 140, 0.22)';
    for (let y = 36; y < size - 24; y += 20) {
      for (let x = 36; x < size - 24; x += 20) {
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = 'rgba(29, 91, 140, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(32, 60);
    ctx.lineTo(size - 32, 60);
    ctx.stroke();

    ctx.fillStyle = '#1d5b8c';
    ctx.font = '700 16px Inter, system-ui, sans-serif';
    ctx.fillText('WAVELO · Lab Telemetry Notes', 36, 46);

    ctx.fillStyle = '#1b2d42';
    ctx.font = '600 14px monospace';
    ctx.fillText('1. Pupil-Glint Vector:', 38, 94);
    ctx.fillStyle = '#1d5b8c';
    ctx.font = '600 15px Georgia, serif';
    ctx.fillText('v_pc(t) = u_pupil(t) − u_P1(t)', 52, 118);

    ctx.fillStyle = '#1b2d42';
    ctx.font = '600 14px monospace';
    ctx.fillText('2. Screen Homography:', 38, 154);
    ctx.fillStyle = '#1d5b8c';
    ctx.font = '600 15px Georgia, serif';
    ctx.fillText('p_s = K · H · [ v_pc , 1 ]ᵀ', 52, 178);

    ctx.fillStyle = '#1b2d42';
    ctx.font = '600 14px monospace';
    ctx.fillText('3. Rail & Gimbal Law:', 38, 214);
    ctx.fillStyle = '#1d5b8c';
    ctx.font = '600 14px Georgia, serif';
    ctx.fillText('θ_aim = −atan2(Δy, √(Δx² + Δz²))', 52, 238);

    const diagX = 256;
    const diagY = 365;
    ctx.strokeStyle = '#1d5b8c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(diagX - 88, diagY, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diagX - 88, diagY, 13, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#2b71a8';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(diagX - 88, diagY);
    ctx.lineTo(diagX + 104, diagY - 38);
    ctx.moveTo(diagX - 88, diagY);
    ctx.lineTo(diagX + 108, diagY + 24);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#162332';
    ctx.strokeRect(diagX + 96, diagY - 54, 52, 36);
    ctx.fillStyle = '#162332';
    ctx.font = '600 11px monospace';
    ctx.fillText('CAM DOF-2', diagX + 94, diagY - 62);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Radial studio floor contact shadow texture.
 */
export function createSoftContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, size * 0.48);
    grad.addColorStop(0.0, 'rgba(18, 34, 52, 0.42)');
    grad.addColorStop(0.55, 'rgba(18, 34, 52, 0.16)');
    grad.addColorStop(1.0, 'rgba(18, 34, 52, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface DynamicMonitorHandle {
  texture: THREE.CanvasTexture;
  draw: (
    timeSec: number,
    mode: ResolvedMonitorMode,
    gazeNormU: number,
    gazeNormV: number,
    conversation?: MonitorConversationState
  ) => void;
  dispose: () => void;
}

const CODE_LINES = [
  'import { DualAxisRail, PupilEstimator } from "@wavelot/sdk";',
  '',
  'const tracker = new DualAxisRail({',
  '  spanMm: 1080,',
  '  irWavelengthNm: 850,',
  '  sampleRateHz: 240,',
  '});',
  '',
  'export function solveCornealGaze(frame: NirFrame) {',
  '  const pupil = PupilEstimator.fitEllipse(frame.roi);',
  '  const glintP1 = frame.extractPurkinjeCluster(12);',
  '  const v_pc = pupil.center.sub(glintP1.centroid);',
  '',
  '  // Planar multi-monitor homography projection',
  '  const screenPt = H_matrix.project(v_pc, frame.planeId);',
  '  const railX = clamp(screenPt.x, -540, 540);',
  '  const yaw = atan2(eye.x - railX, eye.z);',
  '  const pitch = -atan2(eye.y - camY, hypot(dx, dz));',
  '',
  '  tracker.dispatchServo({ railX, yaw, pitch });',
  '  return { screenPt, confidence: pupil.snrDb };',
  '}',
  '',
  '// Stream packet verified: RMSE 0.14 deg @ 240Hz',
  'tracker.on("fixation", (ev) => telemetry.push(ev));',
];

const MATH_STREAM = [
  { label: '1. Ocular Gaze Rotation', eq: 'g(t) = R_y(ψ) · R_x(θ) · ê₀  ∈ ℝ³' },
  { label: '2. Pupil–Corneal Vector', eq: 'v_pc(t) = u_pupil(t) − (1/N) Σ u_P1,k(t)' },
  { label: '3. Homography Screen Map', eq: 'p̃_s ~ K · H · [ v_pc,x , v_pc,y , 1 ]ᵀ' },
  { label: '4. Linear Rail Servo Law', eq: 'x_rail(t) = clamp(p_s,x , −0.54 , +0.54)' },
  { label: '5. Dual-Axis Gimbal Pitch', eq: 'θ_aim = −atan2(Δy , √(Δx² + Δz²))' },
  { label: '6. Saccadic Velocity Norm', eq: 'ω(t) = ||dg/dt||₂ · (180 / π)  [°/s]' },
];

/**
 * Lightweight 640x360 live-updating procedural monitor renderer.
 * Designed to run smoothly at ~15-18fps staggered across 3 screens with zero UI stutter.
 */
export function createDynamicMonitorDrawer(
  screenLabel: string
): DynamicMonitorHandle {
  const w = 640;
  const h = 360;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;

  const drawFrameBase = (
    c: CanvasRenderingContext2D,
    modeTag: string,
    timeSec: number
  ) => {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#07121e');
    bg.addColorStop(1, '#0d1e30');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle dark coordinate grid
    c.strokeStyle = 'rgba(43, 113, 168, 0.12)';
    c.lineWidth = 1;
    for (let x = 40; x < w; x += 64) {
      c.beginPath();
      c.moveTo(x, 34);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let y = 40; y < h; y += 64) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }

    // Header Bar
    c.fillStyle = 'rgba(11, 29, 48, 0.96)';
    c.fillRect(0, 0, w, 34);
    c.fillStyle = '#1d5b8c';
    c.fillRect(0, 33, w, 1.5);

    // Small WAVELO pill in header corner
    c.fillStyle = '#1d5b8c';
    c.beginPath();
    c.roundRect(12, 7, 74, 20, 4);
    c.fill();
    c.fillStyle = '#f6f7f9';
    c.font = '800 11px Inter, system-ui, sans-serif';
    c.fillText('WAVELO', 24, 21);

    c.fillStyle = '#cbe0f5';
    c.font = '600 11px monospace';
    c.fillText(`${screenLabel} · ${modeTag}`, 98, 21);

    const pulseDot = Math.floor(timeSec * 2) % 2 === 0;
    c.fillStyle = pulseDot ? '#5bb0f0' : '#2b71a8';
    c.beginPath();
    c.arc(w - 22, 17, 4, 0, Math.PI * 2);
    c.fill();

    // Small discrete WAVELO watermark in bottom-right corner
    c.fillStyle = 'rgba(148, 198, 240, 0.55)';
    c.font = '700 10px Inter, system-ui, sans-serif';
    c.fillText('WAVELO OPTICAL · 240Hz', w - 144, h - 10);
  };

  const drawCodeMode = (c: CanvasRenderingContext2D, timeSec: number) => {
    drawFrameBase(c, 'IDE · PROGRAMMING WORKSPACE', timeSec);

    // Editor Tabs Strip
    c.fillStyle = 'rgba(9, 24, 40, 0.96)';
    c.fillRect(0, 34, w, 26);
    const codeTabs = ['eyeTracker.ts', 'gazeSolver.py', 'natureCam.tsx'];
    for (let t = 0; t < codeTabs.length; t++) {
      const tx = 16 + t * 124;
      c.fillStyle = t === 0 ? '#1d5b8c' : 'rgba(19, 43, 68, 0.85)';
      c.beginPath();
      c.roundRect(tx, 37, 118, 20, 4);
      c.fill();
      c.fillStyle = t === 0 ? '#ffffff' : '#8cc9f8';
      c.font = '700 10px monospace';
      c.fillText(codeTabs[t], tx + 10, 50);
    }

    // Left File Explorer Sidebar
    c.fillStyle = 'rgba(8, 20, 34, 0.95)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.25)';
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(16, 66, 116, h - 92, 6);
    c.fill();
    c.stroke();

    const treeItems = [
      'src/',
      '  optics/',
      '  eyeTracker.ts',
      '  gazeSolver.py',
      '  textures.ts',
      '  natureCam.tsx',
      '  config.json',
    ];
    for (let f = 0; f < treeItems.length; f++) {
      const selected = f === 2;
      if (selected) {
        c.fillStyle = 'rgba(29, 91, 140, 0.42)';
        c.fillRect(18, 76 + f * 22, 112, 20);
      }
      c.fillStyle = selected ? '#ffffff' : f < 2 ? '#6ec4ff' : '#94a3b8';
      c.font = f < 2 ? '700 10px monospace' : '500 10px monospace';
      c.fillText(treeItems[f], 24, 90 + f * 22);
    }

    // Code editor container
    c.fillStyle = 'rgba(7, 17, 29, 0.94)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.3)';
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(140, 66, w - 156, h - 92, 8);
    c.fill();
    c.stroke();

    c.save();
    c.beginPath();
    c.roundRect(140, 66, w - 156, h - 92, 8);
    c.clip();

    const lineH = 21;
    const totalScrollH = CODE_LINES.length * lineH;
    const scrollPx = (timeSec * 22) % totalScrollH;
    const activeLine = Math.floor(timeSec * 2.1) % CODE_LINES.length;

    for (let repeat = 0; repeat < 2; repeat++) {
      for (let i = 0; i < CODE_LINES.length; i++) {
        const y = 88 + i * lineH + repeat * totalScrollH - scrollPx;
        if (y < 60 || y > h - 22) continue;

        if (i === activeLine) {
          c.fillStyle = 'rgba(29, 91, 140, 0.34)';
          c.fillRect(144, y - 14, w - 164, lineH);
        }

        // Line number
        c.fillStyle = '#4c6d8e';
        c.font = '500 10.5px monospace';
        c.fillText(String(i + 1).padStart(2, '0'), 150, y);

        const text = CODE_LINES[i];
        if (text.trim().startsWith('//')) {
          c.fillStyle = '#6ee7b7';
        } else if (
          text.includes('import') ||
          text.includes('export') ||
          text.includes('return') ||
          text.includes('const')
        ) {
          c.fillStyle = '#6ec4ff';
        } else if (text.includes('tracker') || text.includes('PupilEstimator')) {
          c.fillStyle = '#fbbf24';
        } else {
          c.fillStyle = '#e2effb';
        }
        c.font = '500 11.5px monospace';
        c.fillText(text, 174, y, w - 190);
      }
    }

    // Terminal cursor bar at bottom
    c.fillStyle = 'rgba(13, 33, 54, 0.96)';
    c.fillRect(140, h - 54, w - 156, 28);
    c.fillStyle = '#34d399';
    c.font = '600 10.5px monospace';
    const pkt = (Math.floor(timeSec * 240) % 9000) + 1000;
    c.fillText(
      `> tsc --watch · pkt #${pkt} · 0 errors ${Math.floor(timeSec * 2) % 2 ? '█' : ''}`,
      152,
      h - 36
    );
    c.restore();
  };

  const drawMathMode = (c: CanvasRenderingContext2D, timeSec: number) => {
    drawFrameBase(c, 'MATH & VECTOR FIELD', timeSec);

    // Left column: scrolling formula blocks
    c.save();
    c.beginPath();
    c.rect(14, 42, 338, h - 54);
    c.clip();

    const blockH = 78;
    const totalH = MATH_STREAM.length * blockH;
    const offset = (timeSec * 20) % totalH;

    for (let rep = 0; rep < 2; rep++) {
      for (let i = 0; i < MATH_STREAM.length; i++) {
        const y = 46 + i * blockH + rep * totalH - offset;
        if (y < -40 || y > h) continue;
        const item = MATH_STREAM[i];

        c.fillStyle = 'rgba(11, 29, 48, 0.9)';
        c.strokeStyle = 'rgba(91, 176, 240, 0.32)';
        c.lineWidth = 1;
        c.beginPath();
        c.roundRect(16, y, 332, 66, 7);
        c.fill();
        c.stroke();

        c.fillStyle = '#9ec3e6';
        c.font = '600 11px Inter, system-ui, sans-serif';
        c.fillText(item.label, 28, y + 22);

        c.fillStyle = '#74c8ff';
        c.font = '700 13.5px Georgia, serif';
        c.fillText(item.eq, 28, y + 48);
      }
    }
    c.restore();

    // Right panel: animated live phase convergence curve & gaze heatmap
    c.fillStyle = 'rgba(11, 29, 48, 0.9)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.32)';
    c.beginPath();
    c.roundRect(366, 46, 258, h - 72, 8);
    c.fill();
    c.stroke();

    c.fillStyle = '#6ec4ff';
    c.font = '700 11px monospace';
    c.fillText('CONVERGENCE FIELD · ψ(t)', 382, 68);

    // Moving Lissajous / ocular trajectory inside plot
    c.strokeStyle = 'rgba(91, 176, 240, 0.25)';
    c.lineWidth = 1;
    c.strokeRect(384, 82, 222, 134);

    c.strokeStyle = '#6ec4ff';
    c.lineWidth = 2;
    c.beginPath();
    for (let t = 0; t <= 48; t++) {
      const p = t / 48;
      const px = 495 + Math.sin(p * Math.PI * 2 + timeSec * 1.4) * 86;
      const py = 149 + Math.sin(p * Math.PI * 4 + timeSec * 2.1) * 46;
      if (t === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();

    // Moving live sample dot
    const dotX = 495 + Math.sin(timeSec * 1.4) * 86;
    const dotY = 149 + Math.sin(timeSec * 2.1) * 46;
    c.fillStyle = '#f59e0b';
    c.beginPath();
    c.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
    c.fill();

    // Moving numeric solver readouts
    c.fillStyle = '#dceaf7';
    c.font = '600 11px monospace';
    const rmse = (0.12 + Math.abs(Math.sin(timeSec * 1.3)) * 0.05).toFixed(2);
    const vel = (14 + Math.abs(Math.cos(timeSec * 1.9)) * 42).toFixed(1);
    c.fillText(`RMSE : ${rmse}°`, 384, 244);
    c.fillText(`VEL  : ${vel} °/s`, 384, 266);
    c.fillText(`SNR  : 38.6 dB`, 384, 288);
  };

  const drawEyeScanMode = (
    c: CanvasRenderingContext2D,
    timeSec: number,
    gazeNormU: number,
    gazeNormV: number
  ) => {
    drawFrameBase(c, '940nm EYE SCANNING', timeSec);

    // Left panel: Animated NIR Iris & Pupil Tracker
    c.fillStyle = 'rgba(11, 29, 48, 0.9)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.34)';
    c.beginPath();
    c.roundRect(16, 46, 290, h - 72, 8);
    c.fill();
    c.stroke();

    const cx = 161 + gazeNormU * 14;
    const cy = 176 - gazeNormV * 10;
    const irisR = 78;

    // Iris radial fill
    const ig = c.createRadialGradient(cx, cy, 16, cx, cy, irisR);
    ig.addColorStop(0, '#071422');
    ig.addColorStop(0.35, '#1d5b8c');
    ig.addColorStop(0.82, '#3b88c8');
    ig.addColorStop(1, '#091826');
    c.fillStyle = ig;
    c.beginPath();
    c.arc(cx, cy, irisR, 0, Math.PI * 2);
    c.fill();

    // Breathing pupil + detection ring
    const pupilR = 26 + Math.sin(timeSec * 2.6) * 2.5;
    c.fillStyle = '#03080f';
    c.beginPath();
    c.arc(cx, cy, pupilR, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#6ec4ff';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(cx, cy, pupilR + 4, 0, Math.PI * 2);
    c.stroke();

    // Rotating scanner arc around iris
    const scanAng = timeSec * 2.2;
    c.strokeStyle = '#f59e0b';
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(cx, cy, irisR + 8, scanAng, scanAng + 1.15);
    c.stroke();

    // 12 IR corneal glint dots
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + timeSec * 0.15;
      c.fillStyle = '#eef7ff';
      c.beginPath();
      c.arc(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44, 2.2, 0, Math.PI * 2);
      c.fill();
    }

    // Sweeping horizontal laser scan line inside eye box
    const scanLineY = 72 + ((timeSec * 90) % 210);
    c.strokeStyle = 'rgba(110, 196, 255, 0.55)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(28, scanLineY);
    c.lineTo(294, scanLineY);
    c.stroke();

    c.fillStyle = '#e2effb';
    c.font = '600 11px monospace';
    c.fillText(
      `PUPIL Ø ${(3.2 + Math.sin(timeSec * 2.6) * 0.25).toFixed(2)}mm · LOCKED`,
      56,
      308
    );

    // Right panel: Scrolling Saccadic Velocity Waveforms
    c.fillStyle = 'rgba(11, 29, 48, 0.9)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.34)';
    c.beginPath();
    c.roundRect(320, 46, 304, h - 72, 8);
    c.fill();
    c.stroke();

    c.fillStyle = '#6ec4ff';
    c.font = '700 11px monospace';
    c.fillText('LIVE OCULOMOTOR TRACE', 336, 68);

    const drawSignal = (yMid: number, amp: number, freq: number, col: string) => {
      c.strokeStyle = col;
      c.lineWidth = 2;
      c.beginPath();
      for (let x = 336; x <= 608; x += 6) {
        const p = (x - 336) / 272;
        const y =
          yMid +
          Math.sin(p * Math.PI * freq - timeSec * 5.2) * amp +
          Math.cos(p * Math.PI * freq * 2.2 - timeSec * 3.1) * (amp * 0.35);
        if (x === 336) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    };
    drawSignal(124, 24, 5, '#5bb0f0');
    drawSignal(200, 20, 8, '#9fd6ff');
    drawSignal(272, 16, 4, '#f59e0b');
  };

  const drawVideoMode = (c: CanvasRenderingContext2D, timeSec: number) => {
    drawFrameBase(c, 'OPTICAL CALIBRATION REEL', timeSec);

    // Simulated animated video frame viewport
    c.fillStyle = '#050c15';
    c.strokeStyle = 'rgba(91, 176, 240, 0.38)';
    c.beginPath();
    c.roundRect(16, 44, w - 32, h - 88, 8);
    c.fill();
    c.stroke();

    c.save();
    c.beginPath();
    c.roundRect(16, 44, w - 32, h - 88, 8);
    c.clip();

    // Animated perspective horizon grid (camera tracking motion)
    const horizonY = 148;
    const shiftX = Math.sin(timeSec * 0.9) * 48;
    c.strokeStyle = 'rgba(43, 113, 168, 0.35)';
    c.lineWidth = 1;
    for (let i = -6; i <= 6; i++) {
      c.beginPath();
      c.moveTo(w / 2 + shiftX + i * 16, horizonY);
      c.lineTo(w / 2 + i * 92, h - 40);
      c.stroke();
    }
    for (let r = 0; r < 6; r++) {
      const prog = ((r / 6 + timeSec * 0.35) % 1);
      const y = horizonY + Math.pow(prog, 1.8) * (h - 40 - horizonY);
      c.beginPath();
      c.moveTo(16, y);
      c.lineTo(w - 16, y);
      c.stroke();
    }

    // Moving glowing calibration target orb in the video feed
    const orbX = w / 2 + Math.sin(timeSec * 1.45) * 195;
    const orbY = 152 + Math.cos(timeSec * 2.15) * 58;
    const orbGlow = c.createRadialGradient(orbX, orbY, 4, orbX, orbY, 48);
    orbGlow.addColorStop(0, 'rgba(110, 196, 255, 0.95)');
    orbGlow.addColorStop(0.4, 'rgba(29, 91, 140, 0.48)');
    orbGlow.addColorStop(1, 'rgba(29, 91, 140, 0)');
    c.fillStyle = orbGlow;
    c.beginPath();
    c.arc(orbX, orbY, 48, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#f8fafc';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(orbX, orbY, 16, 0, Math.PI * 2);
    c.stroke();

    // REC overlay & frame timecode
    c.fillStyle = '#ef4444';
    c.beginPath();
    c.arc(34, 62, 5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f8fafc';
    c.font = '700 11px monospace';
    const secs = Math.floor(timeSec % 60)
      .toString()
      .padStart(2, '0');
    const frames = Math.floor((timeSec * 60) % 60)
      .toString()
      .padStart(2, '0');
    c.fillText(`REC · 00:${secs}:${frames} · WAVELO TEST REEL`, 46, 66);
    c.restore();

    // Video player timeline scrubber
    c.fillStyle = 'rgba(13, 33, 54, 0.92)';
    c.fillRect(16, h - 38, w - 32, 18);
    const playProg = (timeSec * 0.08) % 1;
    c.fillStyle = '#2b71a8';
    c.fillRect(24, h - 31, w - 168, 4);
    c.fillStyle = '#6ec4ff';
    c.fillRect(24, h - 31, (w - 168) * playProg, 4);
    c.fillStyle = '#f8fafc';
    c.beginPath();
    c.arc(24 + (w - 168) * playProg, h - 29, 5, 0, Math.PI * 2);
    c.fill();
  };

  const drawDiagramMode = (
    c: CanvasRenderingContext2D,
    timeSec: number,
    gazeNormU: number
  ) => {
    drawFrameBase(c, '2-DOF RAIL SCHEMATIC', timeSec);

    c.fillStyle = 'rgba(11, 29, 48, 0.9)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.34)';
    c.beginPath();
    c.roundRect(16, 46, w - 32, h - 72, 8);
    c.fill();
    c.stroke();

    // Overhead linear rail bar
    c.fillStyle = '#475569';
    c.fillRect(58, 92, w - 116, 12);
    c.fillStyle = '#94a3b8';
    c.fillRect(58, 96, w - 116, 4);

    // Moving camera carriage synced with gazeNormU
    const camX = w / 2 + gazeNormU * 200;
    c.fillStyle = '#1d5b8c';
    c.beginPath();
    c.roundRect(camX - 24, 82, 48, 28, 5);
    c.fill();
    c.fillStyle = '#f8fafc';
    c.font = '700 9px monospace';
    c.fillText('WAVELO', camX - 18, 99);

    // Triple-monitor arc schematic below
    const monY = 236;
    [-165, 0, 165].forEach((ox) => {
      c.strokeStyle = '#6ec4ff';
      c.lineWidth = 2;
      c.strokeRect(w / 2 + ox - 58, monY - 34, 116, 68);
    });

    // Animated optical rays from carriage to operator eye & monitor
    const eyeX = w / 2;
    const eyeY = 285;
    c.strokeStyle = '#f59e0b';
    c.setLineDash([6, 4]);
    c.lineDashOffset = -timeSec * 28;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(camX, 110);
    c.lineTo(eyeX, eyeY);
    c.stroke();

    c.strokeStyle = '#6ec4ff';
    c.beginPath();
    c.moveTo(eyeX, eyeY);
    c.lineTo(w / 2 + gazeNormU * 205, monY);
    c.stroke();
    c.setLineDash([]);

    // Eye symbol
    c.fillStyle = '#0f2338';
    c.strokeStyle = '#f8fafc';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(eyeX, eyeY, 13, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#6ec4ff';
    c.beginPath();
    c.arc(eyeX + gazeNormU * 4, eyeY, 5, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#cde2f7';
    c.font = '600 11px monospace';
    c.fillText(
      `DOF-1 CARRIAGE X: ${Math.round(gazeNormU * 540)} mm   |   DOF-2 GIMBAL LOCKED`,
      92,
      316
    );
  };

  const drawWrappedText = (
    c: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number,
    maxLines = 3
  ) => {
    const words = text.split(' ');
    let line = '';
    let lineIdx = 0;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (c.measureText(testLine).width > maxWidth && line) {
        c.fillText(line, x, y + lineIdx * lineHeight);
        line = words[i];
        lineIdx++;
        if (lineIdx >= maxLines - 1) {
          const rest = [line, ...words.slice(i + 1)].join(' ');
          c.fillText(rest, x, y + lineIdx * lineHeight, maxWidth);
          return;
        }
      } else {
        line = testLine;
      }
    }
    if (line) {
      c.fillText(line, x, y + lineIdx * lineHeight, maxWidth);
    }
  };

  const WEBSITE_CARDS = [
    {
      tag: '01 · OPTICAL ARCHITECTURE',
      title: 'Dual-axis tracking built around natural human gaze.',
      body: 'Follows your pupils smoothly across three 1450R curved displays with zero headsets.',
    },
    {
      tag: '02 · SUB-MILLIMETER SPEED',
      title: '240 Hz sapphire lens lock · 11.1 ms latency.',
      body: 'Instant corneal reflection solver keeps reticle steady from center to outer screen.',
    },
    {
      tag: '03 · ADAPTIVE EYE COMFORT',
      title: 'Low-glare 850 nm infrared protection mode.',
      body: 'Detects user fatigue or discomfort and softens IR illumination automatically.',
    },
  ];

  const drawWebsiteMode = (
    c: CanvasRenderingContext2D,
    timeSec: number,
    conversation?: MonitorConversationState
  ) => {
    const siteIdx = Math.floor(timeSec / 6.8) % 3;
    const activeCard =
      conversation?.readingLineIndex ?? Math.floor(timeSec / 3.2) % 3;

    // Browser Chrome Bar
    const isLightSite = siteIdx === 2;
    if (isLightSite) {
      c.fillStyle = '#f4f6f9';
      c.fillRect(0, 0, w, h);
    } else {
      drawFrameBase(c, 'MULTI-SITE BROWSER', timeSec);
    }

    // Browser Tab Strip
    c.fillStyle = isLightSite ? '#e2e8f0' : 'rgba(9, 24, 40, 0.96)';
    c.fillRect(0, isLightSite ? 0 : 34, w, 30);
    const tabY = isLightSite ? 4 : 38;
    const tabs = ['wavelot.tech', 'nordicphoto.org', 'archstudio.design'];
    for (let t = 0; t < tabs.length; t++) {
      const tx = 14 + t * 142;
      const selected = t === siteIdx;
      c.fillStyle = selected
        ? isLightSite
          ? '#ffffff'
          : '#1d5b8c'
        : isLightSite
          ? '#cbd5e1'
          : 'rgba(19, 43, 68, 0.8)';
      c.beginPath();
      c.roundRect(tx, tabY, 134, 22, 5);
      c.fill();
      c.fillStyle = selected
        ? isLightSite
          ? '#0f172a'
          : '#ffffff'
        : isLightSite
          ? '#475569'
          : '#8cc9f8';
      c.font = '700 10px Inter, system-ui, sans-serif';
      c.fillText(tabs[t], tx + 10, tabY + 14);
    }

    // URL pill on right
    c.fillStyle = isLightSite ? '#ffffff' : 'rgba(13, 33, 54, 0.94)';
    c.beginPath();
    c.roundRect(446, tabY, 178, 22, 5);
    c.fill();
    c.fillStyle = isLightSite ? '#1d5b8c' : '#6ec4ff';
    c.font = '600 9.5px monospace';
    c.fillText(`https://${tabs[siteIdx]}`, 454, tabY + 14);

    if (siteIdx === 0) {
      // SITE 1: WaveloT Tech Optics Website (Photo/Art + 3 Readable Cards)
      c.fillStyle = '#081829';
      c.strokeStyle = 'rgba(110, 196, 255, 0.36)';
      c.lineWidth = 1;
      c.beginPath();
      c.roundRect(16, 76, 210, h - 98, 8);
      c.fill();
      c.stroke();

      const imgCx = 121;
      const imgCy = 160;
      const glow = c.createRadialGradient(imgCx, imgCy, 10, imgCx, imgCy, 74);
      glow.addColorStop(0, '#6ec4ff');
      glow.addColorStop(0.38, '#1d5b8c');
      glow.addColorStop(0.85, '#0b223a');
      glow.addColorStop(1, '#081829');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(imgCx, imgCy, 72, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#040b14';
      c.beginPath();
      c.arc(imgCx, imgCy, 21, 0, Math.PI * 2);
      c.fill();

      c.strokeStyle = '#9fd6ff';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(imgCx, imgCy, 35 + Math.sin(timeSec * 2) * 2, 0, Math.PI * 2);
      c.stroke();

      c.fillStyle = '#f8fafc';
      c.font = '700 13px Inter, system-ui, sans-serif';
      c.fillText('WaveloT Optics', 30, 262);
      c.fillStyle = '#9ec3e6';
      c.font = '500 10.5px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Calm hardware built around natural eye movement.',
        30,
        280,
        182,
        15,
        2
      );

      for (let i = 0; i < WEBSITE_CARDS.length; i++) {
        const card = WEBSITE_CARDS[i];
        const cy = 76 + i * 87;
        const isActive = i === activeCard;

        c.fillStyle = isActive
          ? 'rgba(29, 91, 140, 0.36)'
          : 'rgba(11, 29, 48, 0.88)';
        c.strokeStyle = isActive ? '#6ec4ff' : 'rgba(91, 176, 240, 0.25)';
        c.lineWidth = isActive ? 2 : 1;
        c.beginPath();
        c.roundRect(238, cy, w - 254, 78, 8);
        c.fill();
        c.stroke();

        c.fillStyle = isActive ? '#82ccff' : '#6b94ba';
        c.font = '700 9.5px monospace';
        c.fillText(card.tag, 250, cy + 17);

        c.fillStyle = '#f8fafc';
        c.font = '700 12.5px Inter, system-ui, sans-serif';
        c.fillText(card.title, 250, cy + 35, w - 278);

        c.fillStyle = '#cbd5e1';
        c.font = '400 11px Inter, system-ui, sans-serif';
        drawWrappedText(c, card.body, 250, cy + 52, w - 278, 14, 2);
      }
    } else if (siteIdx === 1) {
      // SITE 2: Nordic Photo Magazine (Sunset Alpine Lake Photo + Gallery + Article)
      c.fillStyle = 'rgba(10, 22, 36, 0.92)';
      c.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      c.lineWidth = 1;
      c.beginPath();
      c.roundRect(16, 76, 300, 174, 8);
      c.fill();
      c.stroke();

      // Real photorealistic Alpine Forest Lake photograph (with procedural fallback before decode)
      c.save();
      c.beginPath();
      c.roundRect(22, 82, 288, 126, 6);
      c.clip();
      if (NATURE_ALPINE_IMG && NATURE_ALPINE_IMG.complete && NATURE_ALPINE_IMG.naturalWidth > 0) {
        c.drawImage(NATURE_ALPINE_IMG, 22, 82, 288, 126);
      } else {
        const sky = c.createLinearGradient(22, 82, 22, 165);
        sky.addColorStop(0, '#1e293b');
        sky.addColorStop(0.55, '#7c3aed');
        sky.addColorStop(0.85, '#f97316');
        sky.addColorStop(1, '#fde047');
        c.fillStyle = sky;
        c.fillRect(22, 82, 288, 126);
      }
      c.restore();

      c.fillStyle = '#fef3c7';
      c.font = '700 11.5px Inter, system-ui, sans-serif';
      c.fillText('Alpine Forest & Lake · Environment', 26, 228);
      c.fillStyle = '#94a3b8';
      c.font = '500 10px monospace';
      c.fillText('FEATURED NATURE PHOTO · ECO ATLAS', 26, 243);

      // Waterfall Photo Thumbnail + Mini Gallery Strip below main photo
      c.save();
      c.beginPath();
      c.roundRect(16, 258, 142, 78, 6);
      c.clip();
      if (NATURE_WATERFALL_IMG && NATURE_WATERFALL_IMG.complete && NATURE_WATERFALL_IMG.naturalWidth > 0) {
        c.drawImage(NATURE_WATERFALL_IMG, 16, 258, 142, 78);
      } else {
        c.fillStyle = '#16a34a';
        c.fillRect(16, 258, 142, 78);
      }
      c.fillStyle = 'rgba(7, 18, 30, 0.68)';
      c.fillRect(16, 312, 142, 24);
      c.fillStyle = '#f8fafc';
      c.font = '600 10px Inter, system-ui, sans-serif';
      c.fillText('Forest Waterfall', 24, 328);
      c.restore();

      c.fillStyle = '#0f392c';
      c.beginPath();
      c.roundRect(166, 258, 150, 78, 6);
      c.fill();
      c.fillStyle = '#6ee7b7';
      c.font = '700 9.5px monospace';
      c.fillText('ECO TELEMETRY', 176, 278);
      c.fillStyle = '#e2effb';
      c.font = '500 10.5px Inter, system-ui, sans-serif';
      drawWrappedText(c, 'Pure mountain watershed & forest canopy.', 176, 296, 132, 14, 2);

      // Right Column Editorial Article & Story Cards
      const photoStories = [
        {
          k: 'EDITORIAL · LIGHT & COLOR',
          t: 'Capturing alpine dusk in natural HDR',
          b: 'Dynamic range studies across mountain lakes and twilight horizons.',
        },
        {
          k: 'FIELD NOTES · LENS OPTICS',
          t: 'Wide-angle framing across 3 screens',
          b: 'Curved panoramic previews preserve peripheral perspective naturally.',
        },
        {
          k: 'USER STORY · READERS',
          t: 'Why visual readers scan photos first',
          b: 'Eye tracking reveals natural jumps between skyline highlights and captions.',
        },
      ];
      for (let i = 0; i < photoStories.length; i++) {
        const st = photoStories[i];
        const cy = 76 + i * 87;
        const active = i === activeCard;
        c.fillStyle = active
          ? 'rgba(234, 88, 12, 0.25)'
          : 'rgba(11, 29, 48, 0.88)';
        c.strokeStyle = active ? '#fb923c' : 'rgba(91, 176, 240, 0.25)';
        c.lineWidth = active ? 2 : 1;
        c.beginPath();
        c.roundRect(328, cy, w - 344, 78, 8);
        c.fill();
        c.stroke();

        c.fillStyle = active ? '#fdba74' : '#8cc9f8';
        c.font = '700 9.5px monospace';
        c.fillText(st.k, 340, cy + 17);
        c.fillStyle = '#ffffff';
        c.font = '700 12px Inter, system-ui, sans-serif';
        c.fillText(st.t, 340, cy + 35, w - 366);
        c.fillStyle = '#cbd5e1';
        c.font = '400 10.5px Inter, system-ui, sans-serif';
        drawWrappedText(c, st.b, 340, cy + 52, w - 366, 14, 2);
      }
    } else {
      // SITE 3: Architectural Design Studio (Light Editorial Website + Architectural Sketch/Photo)
      c.fillStyle = '#0f172a';
      c.font = '800 17px Inter, system-ui, sans-serif';
      c.fillText('NORTHERN PAVILION · 2026 DESIGN STUDY', 18, 62);

      // Architectural Pavilion Illustration Card
      c.fillStyle = '#ffffff';
      c.strokeStyle = '#cbd5e1';
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(16, 74, 312, 266, 10);
      c.fill();
      c.stroke();

      c.save();
      c.beginPath();
      c.roundRect(24, 82, 296, 168, 6);
      c.clip();
      const skyG = c.createLinearGradient(24, 82, 24, 250);
      skyG.addColorStop(0, '#bae6fd');
      skyG.addColorStop(0.65, '#f0f9ff');
      skyG.addColorStop(1, '#e2e8f0');
      c.fillStyle = skyG;
      c.fillRect(24, 82, 296, 168);

      // Sunlit glass & concrete architecture
      c.fillStyle = '#334155';
      c.beginPath();
      c.moveTo(46, 166);
      c.lineTo(290, 142);
      c.lineTo(290, 156);
      c.lineTo(46, 178);
      c.closePath();
      c.fill();

      c.fillStyle = '#93c5fd';
      c.fillRect(72, 168, 192, 54);
      c.strokeStyle = '#1e293b';
      c.lineWidth = 2;
      for (let x = 72; x <= 264; x += 38) {
        c.beginPath();
        c.moveTo(x, 168);
        c.lineTo(x, 222);
        c.stroke();
      }
      // Reflection pool
      c.fillStyle = '#38bdf8';
      c.fillRect(24, 222, 296, 28);
      c.restore();

      c.fillStyle = '#0f172a';
      c.font = '700 13px Inter, system-ui, sans-serif';
      c.fillText('Cantilever Glass House · Floorplan & CAD', 26, 272);
      c.fillStyle = '#475569';
      c.font = '400 11px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Natural daylight modeling paired with curved oak interiors and panoramic glazing.',
        26,
        292,
        288,
        15,
        2
      );

      // Right Column: Material Swatches + Blueprint Notes
      const archCards = [
        {
          tag: 'DESIGN · MATERIAL PALETTE',
          title: 'Brushed Aluminum, Oak & Sapphire Glass',
          body: 'Warm Scandinavian wood tones balance anodized steel frames.',
        },
        {
          tag: 'BLUEPRINT · SPATIAL FLOW',
          title: '1450R Ergonomic Sightlines',
          body: 'Screens wrap naturally around human focal distance.',
        },
        {
          tag: 'SKETCH · INTERACTION',
          title: 'Hands-free architectural walkthroughs',
          body: 'Glance at any detail card to inspect lighting & dimensions.',
        },
      ];
      for (let i = 0; i < archCards.length; i++) {
        const ac = archCards[i];
        const cy = 74 + i * 90;
        const active = i === activeCard;
        c.fillStyle = active ? '#e0f2fe' : '#ffffff';
        c.strokeStyle = active ? '#0284c7' : '#cbd5e1';
        c.lineWidth = active ? 2 : 1;
        c.beginPath();
        c.roundRect(340, cy, w - 356, 80, 8);
        c.fill();
        c.stroke();

        c.fillStyle = active ? '#0369a1' : '#64748b';
        c.font = '700 9.5px monospace';
        c.fillText(ac.tag, 352, cy + 18);
        c.fillStyle = '#0f172a';
        c.font = '700 12px Inter, system-ui, sans-serif';
        c.fillText(ac.title, 352, cy + 36, w - 378);
        c.fillStyle = '#475569';
        c.font = '400 10.5px Inter, system-ui, sans-serif';
        drawWrappedText(c, ac.body, 352, cy + 53, w - 378, 14, 2);
      }
    }
  };

  const drawWebShowcaseMode = (
    c: CanvasRenderingContext2D,
    timeSec: number,
    conversation?: MonitorConversationState
  ) => {
    // Rotate cleanly starting on Nature & Environment Photography right at t = 0
    const siteIdx = Math.floor(timeSec / 8.5) % 3;
    const isLight = siteIdx === 2;

    if (isLight) {
      c.fillStyle = '#f8faf8';
      c.fillRect(0, 0, w, h);
    } else {
      drawFrameBase(c, 'NATURE & ENVIRONMENT · GALLERY', timeSec);
    }

    const barY = isLight ? 4 : 38;
    const urls = [
      'https://natureatlas.org/alpine-ecosystems',
      'https://forestwatch.eco/waterfall-sanctuary',
      'https://botanicart.co/environmental-journal',
    ];
    c.fillStyle = isLight ? '#e2e8e0' : 'rgba(13, 33, 54, 0.94)';
    c.beginPath();
    c.roundRect(14, barY, w - 28, 26, 6);
    c.fill();
    c.fillStyle = isLight ? '#14532d' : '#6ee7b7';
    c.font = '700 10.5px monospace';
    c.fillText(urls[siteIdx], 26, barY + 17);

    if (siteIdx === 0) {
      // SITE A: Nature & Environment Hero (Alpine Lake Photo + Waterfall Photo + Conservation Text)
      c.fillStyle = '#071b18';
      c.strokeStyle = 'rgba(52, 211, 153, 0.42)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(16, 72, 344, 268, 10);
      c.fill();
      c.stroke();

      c.save();
      c.beginPath();
      c.roundRect(24, 80, 328, 184, 8);
      c.clip();
      if (NATURE_ALPINE_IMG && NATURE_ALPINE_IMG.complete && NATURE_ALPINE_IMG.naturalWidth > 0) {
        c.drawImage(NATURE_ALPINE_IMG, 24, 80, 328, 184);
      } else {
        const fallbackG = c.createLinearGradient(24, 80, 24, 264);
        fallbackG.addColorStop(0, '#0284c7');
        fallbackG.addColorStop(1, '#065f46');
        c.fillStyle = fallbackG;
        c.fillRect(24, 80, 328, 184);
      }
      c.restore();

      c.fillStyle = '#6ee7b7';
      c.font = '700 9.5px monospace';
      c.fillText('ENVIRONMENT · PROTECTED ALPINE WATERSHED', 26, 282);
      c.fillStyle = '#ffffff';
      c.font = '700 13.5px Inter, system-ui, sans-serif';
      c.fillText('Emerald Mountain Lake & Pine Reserve', 26, 302);
      c.fillStyle = '#cbd5e1';
      c.font = '400 10.5px Inter, system-ui, sans-serif';
      c.fillText('Crystal glacial reflections & old-growth evergreen habitat.', 26, 322);

      // Right Side: Forest Waterfall Photo Card + Nature Article Text
      c.fillStyle = 'rgba(11, 29, 48, 0.92)';
      c.strokeStyle = 'rgba(91, 176, 240, 0.3)';
      c.beginPath();
      c.roundRect(370, 72, w - 386, 148, 8);
      c.fill();
      c.stroke();

      c.save();
      c.beginPath();
      c.roundRect(378, 80, w - 402, 98, 6);
      c.clip();
      if (NATURE_WATERFALL_IMG && NATURE_WATERFALL_IMG.complete && NATURE_WATERFALL_IMG.naturalWidth > 0) {
        c.drawImage(NATURE_WATERFALL_IMG, 378, 80, w - 402, 98);
      } else {
        c.fillStyle = '#15803d';
        c.fillRect(378, 80, w - 402, 98);
      }
      c.restore();

      c.fillStyle = '#ffffff';
      c.font = '700 11.5px Inter, system-ui, sans-serif';
      c.fillText('Moss Canyon Waterfall', 380, 198);
      c.fillStyle = '#94a3b8';
      c.font = '500 9.5px monospace';
      c.fillText('CANOPY STREAM · 100% CLEAN', 380, 212);

      c.fillStyle = 'rgba(11, 29, 48, 0.92)';
      c.beginPath();
      c.roundRect(370, 228, w - 386, 112, 8);
      c.fill();
      c.stroke();
      c.fillStyle = '#34d399';
      c.font = '700 10px monospace';
      c.fillText(
        conversation?.mood === 'happy'
          ? 'READER SMILING · NATURE MODE'
          : 'NATURE FIELD NOTES',
        382,
        248
      );
      c.fillStyle = '#e2effb';
      c.font = '400 11px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Forest watersheds store clean drinking water, support rich biodiversity, and cool the surrounding valley naturally.',
        382,
        268,
        w - 410,
        15,
        4
      );
    } else if (siteIdx === 1) {
      // SITE B: Forest Waterfall Full Showcase + Eco Programming Telemetry
      c.fillStyle = '#071b18';
      c.strokeStyle = 'rgba(52, 211, 153, 0.42)';
      c.beginPath();
      c.roundRect(16, 72, w - 32, 168, 10);
      c.fill();
      c.stroke();

      c.save();
      c.beginPath();
      c.roundRect(24, 80, 276, 152, 8);
      c.clip();
      if (NATURE_WATERFALL_IMG && NATURE_WATERFALL_IMG.complete && NATURE_WATERFALL_IMG.naturalWidth > 0) {
        c.drawImage(NATURE_WATERFALL_IMG, 24, 80, 276, 152);
      } else {
        c.fillStyle = '#15803d';
        c.fillRect(24, 80, 276, 152);
      }
      c.restore();

      c.fillStyle = '#6ee7b7';
      c.font = '700 10px monospace';
      c.fillText('FOREST CONSERVATION JOURNAL', 314, 102);
      c.fillStyle = '#ffffff';
      c.font = '700 15px Inter, system-ui, sans-serif';
      c.fillText('Living Canopy & Stream Sanctuary', 314, 126, w - 336);
      c.fillStyle = '#cbd5e1';
      c.font = '400 11.5px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Sunlight filtering through mossy ferns feeds clear turquoise streams while optical sensors monitor ecosystem health.',
        314,
        148,
        w - 336,
        16,
        4
      );

      c.fillStyle = 'rgba(11, 29, 48, 0.9)';
      c.beginPath();
      c.roundRect(16, 250, 300, 90, 8);
      c.fill();
      c.stroke();
      c.fillStyle = '#34d399';
      c.font = '700 10.5px monospace';
      c.fillText('BIODIVERSITY · AIR QUALITY 99%', 28, 274);
      c.fillStyle = '#e2effb';
      c.font = '400 11px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Lush evergreen cover maintains humid microclimates and natural wildlife corridors.',
        28,
        294,
        276,
        15,
        2
      );

      c.fillStyle = 'rgba(11, 29, 48, 0.9)';
      c.beginPath();
      c.roundRect(326, 250, w - 342, 90, 8);
      c.fill();
      c.stroke();
      c.fillStyle = '#6ec4ff';
      c.font = '700 10.5px monospace';
      c.fillText('ENVIRONMENT SCRIPT · PYTHON', 338, 274);
      c.fillStyle = '#e2effb';
      c.font = '500 10.5px monospace';
      c.fillText('stream_temp = sensor.read_celsius()', 338, 296);
      c.fillText('canopy_lux = optical.lux_index()', 338, 316);
    } else {
      // Botanical Illustration & Editorial Shop Website
      c.fillStyle = '#ffffff';
      c.strokeStyle = '#d1fae5';
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(16, 44, 232, 298, 10);
      c.fill();
      c.stroke();

      // Botanical sunlit artwork
      c.fillStyle = '#ecfdf5';
      c.beginPath();
      c.roundRect(26, 54, 212, 184, 8);
      c.fill();
      c.fillStyle = '#fbbf24';
      c.beginPath();
      c.arc(178, 102, 24, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#15803d';
      c.beginPath();
      c.ellipse(108, 166, 26, 58, -0.32, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#22c55e';
      c.beginPath();
      c.ellipse(148, 152, 22, 52, 0.42, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#064e3b';
      c.font = '700 13px Inter, system-ui, sans-serif';
      c.fillText('Botanic Studio Prints', 28, 262);
      c.fillStyle = '#475569';
      c.font = '400 11px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Hand-drawn botanical prints & minimalist gallery posters.',
        28,
        282,
        204,
        15,
        2
      );

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.roundRect(260, 44, w - 276, 298, 10);
      c.fill();
      c.stroke();
      c.fillStyle = '#15803d';
      c.font = '700 10.5px monospace';
      c.fillText('DESIGN JOURNAL · ILLUSTRATIONS & TEXT', 278, 74);
      c.fillStyle = '#0f172a';
      c.font = '800 16px Inter, system-ui, sans-serif';
      c.fillText('Warm Paper Textures & Organic Forms', 278, 104);
      c.fillStyle = '#334155';
      c.font = '400 12px Inter, system-ui, sans-serif';
      drawWrappedText(
        c,
        'Clean botanical curves paired with soft daylight palettes keep readers relaxed during long multi-monitor browsing sessions.',
        278,
        134,
        w - 310,
        19,
        4
      );

      c.fillStyle = '#ecfdf5';
      c.beginPath();
      c.roundRect(278, 228, w - 310, 92, 8);
      c.fill();
      c.fillStyle = '#065f46';
      c.font = '700 12px Inter, system-ui, sans-serif';
      c.fillText('Collection Highlights', 294, 254);
      c.font = '500 11px Inter, system-ui, sans-serif';
      c.fillText('• Fine-Art Archival Print  ·  300 GSM Cotton', 294, 278);
      c.fillText('• Curated Editorial Photo Essays & Sketches', 294, 298);
    }
  };

  const drawDialogueMode = (
    c: CanvasRenderingContext2D,
    timeSec: number,
    conversation?: MonitorConversationState
  ) => {
    const webTopicIdx = Math.floor((timeSec + 1.6) / 6.8) % 3;
    const topicUrls = [
      'https://techpulse.news/ai-optics',
      'https://voyageplate.com/coastal-journal',
      'https://oceanatlas.org/blue-expedition',
    ];
    const topicTabs = ['TechPulse', 'VoyagePlate', 'OceanAtlas'];

    drawFrameBase(c, 'WEB PORTAL & LIVE CAMERA Q&A', timeSec);

    const mood = conversation?.mood ?? 'curious';
    const speaker = conversation?.speaker ?? 'camera';
    const operatorLine =
      conversation?.operatorLine ??
      'I love this coastal photo and the optical article on the screen!';
    const cameraLine =
      conversation?.cameraLine ??
      'Hello! Which website photo or article catches your eye the most?';

    const moodLabel =
      mood === 'happy'
        ? 'HAPPY · SMILE'
        : mood === 'sad'
          ? 'SAD · CONCERNED'
          : mood === 'curious'
            ? 'CURIOUS · ASKING'
            : 'CALM · READING';
    const moodColor =
      mood === 'happy'
        ? '#34d399'
        : mood === 'sad'
          ? '#f59e0b'
          : mood === 'curious'
            ? '#6ec4ff'
            : '#94a3b8';

    // Top Browser Bar + Mood Badge
    c.fillStyle = 'rgba(9, 24, 40, 0.96)';
    c.fillRect(0, 34, w, 28);
    for (let t = 0; t < topicTabs.length; t++) {
      const tx = 14 + t * 94;
      const sel = t === webTopicIdx;
      c.fillStyle = sel ? '#1d5b8c' : 'rgba(19, 43, 68, 0.85)';
      c.beginPath();
      c.roundRect(tx, 37, 88, 22, 5);
      c.fill();
      c.fillStyle = sel ? '#ffffff' : '#8cc9f8';
      c.font = '700 10px Inter, system-ui, sans-serif';
      c.fillText(topicTabs[t], tx + 10, 51);
    }

    c.fillStyle = 'rgba(13, 33, 54, 0.94)';
    c.beginPath();
    c.roundRect(300, 37, 198, 22, 5);
    c.fill();
    c.fillStyle = '#7dd3fc';
    c.font = '600 9.5px monospace';
    c.fillText(topicUrls[webTopicIdx], 308, 51);

    c.fillStyle = moodColor;
    c.beginPath();
    c.roundRect(w - 134, 37, 120, 22, 5);
    c.fill();
    c.fillStyle = '#07121e';
    c.font = '800 9.5px monospace';
    c.fillText(moodLabel, w - 126, 51);

    // Upper Half: Open Website Article + Photo (y: 68..194)
    c.fillStyle = 'rgba(10, 24, 40, 0.92)';
    c.strokeStyle = 'rgba(91, 176, 240, 0.28)';
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(14, 68, w - 28, 124, 8);
    c.fill();
    c.stroke();

    // Website Photo Thumbnail (x: 22..204, y: 76..184)
    c.save();
    c.beginPath();
    c.roundRect(22, 76, 182, 108, 6);
    c.clip();
    if (webTopicIdx === 0) {
      // TechPulse futuristic cityscape + glowing optical wave photo
      const cg = c.createLinearGradient(22, 76, 204, 184);
      cg.addColorStop(0, '#0f172a');
      cg.addColorStop(0.55, '#1e3a8a');
      cg.addColorStop(1, '#06b6d4');
      c.fillStyle = cg;
      c.fillRect(22, 76, 182, 108);
      c.fillStyle = '#0f172a';
      const bars = [38, 64, 52, 78, 46, 70, 42];
      for (let b = 0; b < bars.length; b++) {
        c.fillRect(28 + b * 24, 184 - bars[b], 18, bars[b]);
      }
      c.strokeStyle = '#67e8f9';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(113, 114, 24 + Math.sin(timeSec * 2) * 2, 0, Math.PI * 2);
      c.stroke();
    } else if (webTopicIdx === 1) {
      // VoyagePlate warm Mediterranean coastal sunset & coffee terrace photo
      const vg = c.createLinearGradient(22, 76, 22, 184);
      vg.addColorStop(0, '#fb923c');
      vg.addColorStop(0.55, '#fde047');
      vg.addColorStop(0.56, '#0284c7');
      vg.addColorStop(1, '#0369a1');
      c.fillStyle = vg;
      c.fillRect(22, 76, 182, 108);
      c.fillStyle = '#fffbeb';
      c.beginPath();
      c.arc(146, 112, 16, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fef3c7';
      c.fillRect(22, 160, 182, 24);
      c.fillStyle = '#78350f';
      c.beginPath();
      c.arc(62, 158, 12, 0, Math.PI);
      c.fill();
    } else {
      // OceanAtlas deep turquoise reef & sunlight rays photo
      const og = c.createLinearGradient(22, 76, 22, 184);
      og.addColorStop(0, '#38bdf8');
      og.addColorStop(0.5, '#0284c7');
      og.addColorStop(1, '#0c4a6e');
      c.fillStyle = og;
      c.fillRect(22, 76, 182, 108);
      c.fillStyle = 'rgba(255,255,255,0.18)';
      c.beginPath();
      c.moveTo(64, 76);
      c.lineTo(98, 76);
      c.lineTo(132, 184);
      c.lineTo(84, 184);
      c.closePath();
      c.fill();
      c.fillStyle = '#f97316';
      c.beginPath();
      c.ellipse(134, 146, 15, 8, -0.2, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();

    // Website Headline & Readable Article Snippet
    const siteTitles = [
      {
        tag: 'TECHNOLOGY · OPTICAL AI & INTERFACES',
        head: 'Smart Cameras That Converse Naturally',
        body: 'Next-generation desktop sensors read subtle gaze cues and engage in calm visual dialogue across multi-screen setups.',
      },
      {
        tag: 'TRAVEL & LIFESTYLE · COASTAL NOTES',
        head: 'Morning Espresso Along the Amalfi Coast',
        body: 'Sunlit terraces, warm stone architecture, and vibrant Mediterranean photography featured in this week’s travel edition.',
      },
      {
        tag: 'SCIENCE & NATURE · MARINE ATLAS',
        head: 'Sunlight & Coral Ecosystems at 20 Meters',
        body: 'Exploring crystal-clear coastal reefs and underwater optical mapping with non-invasive ocean research drones.',
      },
    ][webTopicIdx];

    c.fillStyle = '#7dd3fc';
    c.font = '700 9.5px monospace';
    c.fillText(siteTitles.tag, 216, 92);
    c.fillStyle = '#ffffff';
    c.font = '700 14.5px Inter, system-ui, sans-serif';
    c.fillText(siteTitles.head, 216, 114, w - 242);
    c.fillStyle = '#cbd5e1';
    c.font = '400 11.5px Inter, system-ui, sans-serif';
    drawWrappedText(c, siteTitles.body, 216, 136, w - 242, 16, 3);

    // Lower Half: Side-by-side Live Camera <-> Character Q&A
    const camTalking = speaker === 'camera';
    c.fillStyle = camTalking
      ? 'rgba(15, 118, 110, 0.36)'
      : 'rgba(11, 29, 48, 0.88)';
    c.strokeStyle = camTalking ? '#34d399' : 'rgba(91, 176, 240, 0.25)';
    c.lineWidth = camTalking ? 2.2 : 1;
    c.beginPath();
    c.roundRect(14, 200, 300, 142, 8);
    c.fill();
    c.stroke();

    c.fillStyle = camTalking ? '#34d399' : '#8cc9f8';
    c.font = '700 10px monospace';
    c.fillText(
      camTalking ? 'CAMERA · SPEAKING' : 'CAMERA · LISTENING',
      26,
      220
    );
    if (camTalking) {
      for (let b = 0; b < 5; b++) {
        const bh = 5 + Math.abs(Math.cos(timeSec * 9.2 + b * 0.8)) * 11;
        c.fillStyle = '#34d399';
        c.fillRect(262 + b * 7, 217 - bh * 0.5, 4, bh);
      }
    }
    c.fillStyle = '#ffffff';
    c.font = '600 13px Inter, system-ui, sans-serif';
    drawWrappedText(c, `“${cameraLine}”`, 26, 246, 276, 19, 4);

    const opTalking = speaker === 'operator';
    c.fillStyle = opTalking
      ? 'rgba(29, 91, 140, 0.4)'
      : 'rgba(11, 29, 48, 0.88)';
    c.strokeStyle = opTalking ? '#6ec4ff' : 'rgba(91, 176, 240, 0.25)';
    c.lineWidth = opTalking ? 2.2 : 1;
    c.beginPath();
    c.roundRect(324, 200, w - 338, 142, 8);
    c.fill();
    c.stroke();

    c.fillStyle = '#6ec4ff';
    c.font = '700 10px monospace';
    c.fillText(
      opTalking ? 'CHARACTER · REPLYING' : 'CHARACTER · WATCHING',
      336,
      220
    );
    if (opTalking) {
      for (let b = 0; b < 5; b++) {
        const bh = 5 + Math.abs(Math.sin(timeSec * 9.5 + b * 0.9)) * 11;
        c.fillStyle = '#6ec4ff';
        c.fillRect(w - 64 + b * 7, 217 - bh * 0.5, 4, bh);
      }
    }
    c.fillStyle = '#e2effb';
    c.font = '600 13px Inter, system-ui, sans-serif';
    drawWrappedText(c, `“${operatorLine}”`, 336, 246, w - 362, 19, 4);
  };

  const draw = (
    timeSec: number,
    mode: ResolvedMonitorMode,
    gazeNormU: number,
    gazeNormV: number,
    conversation?: MonitorConversationState
  ) => {
    if (!ctx) return;
    if (mode === 'website') drawWebsiteMode(ctx, timeSec, conversation);
    else if (mode === 'web_showcase')
      drawWebShowcaseMode(ctx, timeSec, conversation);
    else if (mode === 'dialogue') drawDialogueMode(ctx, timeSec, conversation);
    else if (mode === 'code') drawCodeMode(ctx, timeSec);
    else if (mode === 'math') drawMathMode(ctx, timeSec);
    else if (mode === 'eye_scan') {
      drawEyeScanMode(ctx, timeSec, gazeNormU, gazeNormV);
      if (conversation) {
        const moodText =
          conversation.mood === 'happy'
            ? 'HAPPY / SMILE'
            : conversation.mood === 'sad'
              ? 'SAD / CONCERNED'
              : conversation.mood === 'curious'
                ? 'CURIOUS / ASKING'
                : 'CALM / READING';
        ctx.fillStyle = '#8cc9f8';
        ctx.font = '700 10.5px monospace';
        ctx.fillText(
          `EXPR: ${moodText} · ${conversation.speaker === 'camera' ? 'CAM REPLY' : 'OP VOICE'}`,
          336,
          312
        );
      }
    } else if (mode === 'video') drawVideoMode(ctx, timeSec);
    else drawDiagramMode(ctx, timeSec, gazeNormU);
    tex.needsUpdate = true;
  };

  // Initial paint on construction
  draw(0, 'website', 0, 0);

  return {
    texture: tex,
    draw,
    dispose: () => tex.dispose(),
  };
}

export interface HologramSpeechHandle {
  texture: THREE.CanvasTexture;
  draw: (
    timeSec: number,
    speaker: 'camera' | 'operator' | 'reading',
    text: string,
    mood: 'neutral' | 'happy' | 'sad' | 'curious'
  ) => void;
  dispose: () => void;
}

/**
 * Compact translucent 3D holographic speech banner mounted above the WaveloT camera
 * so viewers immediately see when the camera is speaking/answering vs when the character responds.
 */
export function createHologramSpeechDrawer(): HologramSpeechHandle {
  const w = 512;
  const h = 136;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;

  const drawWrapped = (
    c: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ) => {
    const words = text.split(' ');
    let line = '';
    let row = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (c.measureText(test).width > maxWidth && line) {
        c.fillText(line, x, y + row * lineHeight);
        line = words[i];
        row++;
        if (row >= 1) {
          const rest = [line, ...words.slice(i + 1)].join(' ');
          c.fillText(rest, x, y + row * lineHeight, maxWidth);
          return;
        }
      } else {
        line = test;
      }
    }
    if (line) c.fillText(line, x, y + row * lineHeight, maxWidth);
  };

  const draw = (
    timeSec: number,
    speaker: 'camera' | 'operator' | 'reading',
    text: string,
    mood: 'neutral' | 'happy' | 'sad' | 'curious'
  ) => {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const isCam = speaker === 'camera';
    const accent = isCam ? '#34d399' : '#6ec4ff';

    ctx.fillStyle = isCam
      ? 'rgba(6, 36, 34, 0.92)'
      : 'rgba(10, 26, 46, 0.92)';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(6, 6, w - 12, h - 18, 16);
    ctx.fill();
    ctx.stroke();

    // Small downward pointer triangle toward camera lens
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 10, h - 12);
    ctx.lineTo(w * 0.5 + 10, h - 12);
    ctx.lineTo(w * 0.5, h - 2);
    ctx.closePath();
    ctx.fill();

    // Header badge + audio waveform
    ctx.fillStyle = accent;
    ctx.font = '800 13px monospace';
    const header = isCam
      ? 'WAVELO CAMERA · SPEAKING'
      : `CHARACTER (${mood.toUpperCase()}) · REPLYING`;
    ctx.fillText(header, 22, 32);

    for (let b = 0; b < 6; b++) {
      const bh = 5 + Math.abs(Math.sin(timeSec * 10 + b * 0.8)) * 12;
      ctx.fillStyle = accent;
      ctx.fillRect(w - 72 + b * 8, 28 - bh * 0.5, 4.5, bh);
    }

    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px Inter, system-ui, sans-serif';
    drawWrapped(ctx, `“${text}”`, 22, 66, w - 44, 25);

    tex.needsUpdate = true;
  };

  draw(
    0,
    'camera',
    'Hello! Which website layout on the screens catches your eye the most?',
    'curious'
  );

  return {
    texture: tex,
    draw,
    dispose: () => tex.dispose(),
  };
}
