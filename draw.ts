// draw.ts — lays out the front page of "THE WORLD IN ONE PAGE" for
// Friday 27 November 2026 and renders it to a 1024x1024 PNG buffer.
// Layout and all illustrations are drawn from scratch in this session.
import { Canvas, type RGB } from "./canvas.ts";
import { encodePng } from "./png.ts";
import { LEAD, SUPPORTING, BRIEFS } from "./stories.ts";

const W = 1024;
const H = 1024;
const MARGIN = 36;
const CW = W - MARGIN * 2; // 952

const PAPER: RGB = [247, 243, 232];
const INK: RGB = [26, 26, 26];
const RED: RGB = [163, 22, 33];
const GREY: RGB = [110, 105, 95];
const LIGHT: RGB = [226, 219, 202];

const SKY_TOP: RGB = [58, 74, 110];
const SKY_MID: RGB = [214, 132, 74];
const SKY_LOW: RGB = [232, 178, 110];
const SEA: RGB = [38, 68, 96];
const BUILDING: RGB = [30, 32, 44];
const WINDOW: RGB = [240, 200, 90];
const BLAST: RGB = [245, 176, 44];
const BLAST_CORE: RGB = [250, 226, 120];

function rule(c: Canvas, y: number, thick: number, col: RGB): void {
  c.hline(MARGIN, y, CW, thick, col);
}

// ---- small geometric motifs for the supporting stories ----
function motifStorm(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.rect(x, y, w, h, [52, 66, 92]);
  c.rect(x, y + h - 26, w, 26, [38, 52, 74]);
  // cloud
  c.circle(x + 42, y + 30, 20, [228, 228, 228]);
  c.circle(x + 66, y + 24, 24, [240, 240, 240]);
  c.circle(x + 92, y + 32, 18, [210, 210, 210]);
  c.rect(x + 24, y + 30, 86, 16, [228, 228, 228]);
  // rain
  for (let i = 0; i < 7; i++) {
    const rx = x + 22 + i * 14;
    c.line(rx, y + 52, rx - 5, y + 68, [160, 190, 220]);
  }
  // lightning
  c.triangle(x + 96, y + 48, x + 106, y + 48, x + 98, y + 66, [250, 220, 80]);
  c.triangle(x + 100, y + 62, x + 108, y + 62, x + 98, y + 80, [250, 220, 80]);
  // leaning pole
  c.line(x + 16, y + h - 26, x + 22, y + 44, INK);
  c.line(x + 22, y + 44, x + 34, y + 48, INK);
}

function motifFlags(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.rect(x, y, w, h, [232, 226, 210]);
  // US flag
  const fx = x + 12;
  const fy = y + 14;
  for (let i = 0; i < 7; i++) {
    c.rect(fx, fy + i * 6, 58, 6, i % 2 === 0 ? [178, 34, 52] : [240, 240, 240]);
  }
  c.rect(fx, fy, 26, 22, [40, 60, 120]);
  for (let r = 0; r < 3; r++) {
    for (let col = 0; col < 4; col++) {
      c.circle(fx + 4 + col * 6, fy + 4 + r * 7, 1, [255, 255, 255]);
    }
  }
  c.vline(fx + 58, fy, 44, 2, INK);
  // Russian tricolour
  const gx = x + 82;
  c.rect(gx, fy, 58, 14, [255, 255, 255]);
  c.rect(gx, fy + 14, 58, 14, [40, 90, 180]);
  c.rect(gx, fy + 28, 58, 14, [200, 30, 40]);
  c.vline(gx + 58, fy, 44, 2, INK);
  // podium
  c.rect(x + 44, y + h - 22, 64, 22, [90, 60, 40]);
  c.rect(x + 40, y + h - 26, 72, 4, [70, 46, 30]);
  c.circle(x + 76, y + h - 34, 5, INK);
}

function motifTanker(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.rect(x, y, w, h, [186, 214, 228]);
  c.rect(x, y + h - 30, w, 30, SEA);
  // tilted hull
  c.triangle(x + 22, y + 42, x + 128, y + 58, x + 118, y + h - 22, [120, 40, 34]);
  c.triangle(x + 22, y + 42, x + 118, y + h - 22, x + 30, y + h - 18, [120, 40, 34]);
  c.rect(x + 96, y + 34, 26, 18, [60, 60, 60]);
  c.rect(x + 30, y + 40, 84, 6, [240, 240, 240]);
  // waves + slick
  c.line(x + 8, y + h - 20, x + 40, y + h - 14, [220, 235, 245]);
  c.line(x + 90, y + h - 12, x + 140, y + h - 18, [220, 235, 245]);
  c.rect(x + 60, y + h - 8, 60, 5, [30, 30, 40]);
}

function motifMissile(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.rect(x, y, w, h, [24, 28, 44]);
  for (let i = 0; i < 12; i++) {
    const sx = x + ((i * 37) % w);
    const sy = y + ((i * 23) % 26);
    c.set(sx, sy, [255, 255, 255]);
    c.set(sx + 1, sy, [255, 255, 255]);
  }
  // mountains
  c.triangle(x, y + h, x + 40, y + 52, x + 80, y + h, [52, 60, 78]);
  c.triangle(x + 60, y + h, x + 110, y + 44, x + 152, y + h, [66, 76, 96]);
  // missile body
  c.rect(x + 66, y + 12, 12, 44, [220, 220, 220]);
  c.triangle(x + 66, y + 12, x + 78, y + 12, x + 72, y + 2, [200, 40, 40]);
  c.rect(x + 60, y + 48, 6, 10, [200, 40, 40]);
  c.rect(x + 78, y + 48, 6, 10, [200, 40, 40]);
  // flame
  c.triangle(x + 68, y + 58, x + 76, y + 58, x + 72, y + 72, [250, 200, 60]);
  c.triangle(x + 70, y + 58, x + 74, y + 58, x + 72, y + 66, [250, 240, 140]);
}

function motifSpace(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.rect(x, y, w, h, [16, 20, 40]);
  for (let i = 0; i < 14; i++) {
    const sx = x + ((i * 41) % w);
    const sy = y + ((i * 29) % (h - 30));
    c.set(sx, sy, [255, 255, 255]);
  }
  // Earth arc, kept inside the motif box
  c.circle(x + 118, y + h - 20, 18, [52, 110, 180]);
  c.circle(x + 112, y + h - 24, 6, [90, 160, 110]);
  // rocket
  c.rect(x + 30, y + 18, 14, 40, [235, 235, 235]);
  c.triangle(x + 30, y + 18, x + 44, y + 18, x + 37, y + 6, [200, 40, 40]);
  c.rect(x + 24, y + 50, 6, 12, [200, 40, 40]);
  c.rect(x + 44, y + 50, 6, 12, [200, 40, 40]);
  c.triangle(x + 32, y + 62, x + 42, y + 62, x + 37, y + 78, [250, 200, 60]);
  // red flag with stars
  c.rect(x + 96, y + 16, 30, 20, [200, 30, 40]);
  c.circle(x + 102, y + 22, 2, [250, 220, 80]);
  c.circle(x + 110, y + 20, 1, [250, 220, 80]);
  c.circle(x + 112, y + 26, 1, [250, 220, 80]);
}

function motif(kind: number, c: Canvas, x: number, y: number, w: number, h: number): void {
  if (kind === 0) motifStorm(c, x, y, w, h);
  else if (kind === 1) motifFlags(c, x, y, w, h);
  else if (kind === 2) motifTanker(c, x, y, w, h);
  else if (kind === 3) motifMissile(c, x, y, w, h);
  else motifSpace(c, x, y, w, h);
}

// ---- lead illustration: dusk over Kuwait, drone and blast ----
function leadScene(c: Canvas, x: number, y: number, w: number, h: number): void {
  // dusk sky bands
  c.rect(x, y, w, 52, SKY_TOP);
  c.rect(x, y + 52, w, 52, SKY_MID);
  c.rect(x, y + 104, w, h - 104 - 26, SKY_LOW);
  // sea
  c.rect(x, y + h - 26, w, 26, SEA);
  c.line(x, y + h - 26, x + w, y + h - 26, [220, 235, 245]);
  // skyline silhouettes
  const heights = [58, 92, 70, 120, 84, 64, 108, 76, 96, 60];
  let bx = x + 8;
  for (let i = 0; i < heights.length; i++) {
    const bh = heights[i];
    const bw = 52 + ((i * 13) % 30);
    c.rect(bx, y + h - 26 - bh, bw, bh, BUILDING);
    // lit windows
    for (let wy = y + h - 26 - bh + 8; wy < y + h - 34; wy += 14) {
      for (let wx = bx + 8; wx < bx + bw - 8; wx += 14) {
        if ((wx + wy) % 3 === 0) c.rect(wx, wy, 4, 5, WINDOW);
      }
    }
    bx += bw + 10;
    if (bx > x + w - 60) break;
  }
  // blast starburst above the skyline, right of centre
  const ex = x + w - 240;
  const ey = y + 62;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const r1 = 44;
    const r2 = 16;
    const x1 = Math.round(ex + Math.cos(a) * r1);
    const y1 = Math.round(ey + Math.sin(a) * r1);
    const x2 = Math.round(ex + Math.cos(a + Math.PI / 12) * r2);
    const y2 = Math.round(ey + Math.sin(a + Math.PI / 12) * r2);
    const x3 = Math.round(ex + Math.cos(a - Math.PI / 12) * r2);
    const y3 = Math.round(ey + Math.sin(a - Math.PI / 12) * r2);
    c.triangle(ex, ey, x1, y1, x2, y2, BLAST);
    c.triangle(ex, ey, x1, y1, x3, y3, BLAST);
  }
  c.circle(ex, ey, 18, BLAST_CORE);
  // drone silhouette, upper left
  const dx = x + 90;
  const dy = y + 34;
  c.rect(dx - 16, dy - 4, 32, 8, INK);
  c.circle(dx - 20, dy - 8, 7, INK);
  c.circle(dx + 20, dy - 8, 7, INK);
  c.rect(dx - 3, dy + 4, 6, 8, INK);
  c.hline(dx - 30, dy - 12, 20, 2, INK);
  c.hline(dx + 10, dy - 12, 20, 2, INK);
}

export function renderPage(): Buffer {
  const c = new Canvas(W, H);
  c.fill(PAPER);

  // ---- masthead ----
  let y = 26;
  c.textCentred("THE WORLD IN ONE PAGE", W / 2, y, 7, INK);
  y += 49 + 10;
  rule(c, y, 3, INK);
  y += 7;
  c.textCentred("FRIDAY, 27 NOVEMBER 2026", W / 2, y, 2, INK);
  c.text("VOL. I - NO. 331", MARGIN, y, 1, GREY);
  const price = "PRICE: ONE PAGE";
  c.text(price, W - MARGIN - price.length * 6 + 1, y, 1, GREY);
  y += 14 + 6;
  rule(c, y, 1, INK);
  y += 8;

  // ---- lead ----
  c.text("GULF CRISIS", MARGIN, y, 2, RED);
  y += 18;
  c.text("DRONE STRIKE", MARGIN, y, 5, INK);
  y += 38;
  c.text("KILLS TWO IN KUWAIT", MARGIN, y, 5, INK);
  y += 38;
  leadScene(c, MARGIN, y, CW, 160);
  y += 160 + 10;
  y = c.paragraph(LEAD.summary, MARGIN, y, CW, 2, INK, 3);
  y += 2;
  rule(c, y, 2, INK);
  y += 10;

  // ---- supporting stories: motif left, headline + summary right ----
  const motifW = 152;
  const motifH = 78;
  for (let i = 0; i < SUPPORTING.length; i++) {
    const s = SUPPORTING[i];
    motif(i, c, MARGIN, y, motifW, motifH);
    const tx = MARGIN + motifW + 16;
    const tw = W - MARGIN - tx;
    c.text(s.headline, tx, y, 3, INK);
    c.paragraph(s.summary, tx, y + 26, tw, 2, INK, 3);
    y += motifH + 8;
    if (i < SUPPORTING.length - 1) {
      rule(c, y - 6, 1, LIGHT);
    }
  }

  // ---- in brief ----
  rule(c, y, 2, INK);
  y += 7;
  c.text("IN BRIEF", MARGIN, y, 2, INK);
  y += 19;
  const colW = Math.floor((CW - 24) / 2);
  for (let i = 0; i < BRIEFS.length; i++) {
    const col = i < 5 ? 0 : 1;
    const row = i % 5;
    const bx = MARGIN + col * (colW + 24);
    const by = y + row * 10;
    c.text("• " + BRIEFS[i], bx, by, 1, INK);
  }
  y += 5 * 10 + 7;
  rule(c, y, 1, INK);
  y += 6;
  c.textCentred("THE WORLD IN ONE PAGE  -  FRIDAY, 27 NOVEMBER 2026", W / 2, y, 1, GREY);

  return encodePng(W, H, c.data);
}
