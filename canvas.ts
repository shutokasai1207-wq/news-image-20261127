// canvas.ts — a tiny RGB pixel buffer with drawing primitives and text.
// All drawing is done by hand in this session; no external libraries.
import { glyphFor, normalise, GLYPH_W, GLYPH_H, GLYPH_ADVANCE } from "./font.ts";

export type RGB = [number, number, number];

export class Canvas {
  readonly w: number;
  readonly h: number;
  readonly data: Uint8Array; // RGB, row-major

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.data = new Uint8Array(w * h * 3);
  }

  fill(c: RGB): void {
    for (let i = 0; i < this.w * this.h; i++) {
      this.data[i * 3] = c[0];
      this.data[i * 3 + 1] = c[1];
      this.data[i * 3 + 2] = c[2];
    }
  }

  set(x: number, y: number, c: RGB): void {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 3;
    this.data[i] = c[0];
    this.data[i + 1] = c[1];
    this.data[i + 2] = c[2];
  }

  rect(x: number, y: number, w: number, h: number, c: RGB): void {
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.w, Math.ceil(x + w));
    const y1 = Math.min(this.h, Math.ceil(y + h));
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) {
        const i = (yy * this.w + xx) * 3;
        this.data[i] = c[0];
        this.data[i + 1] = c[1];
        this.data[i + 2] = c[2];
      }
    }
  }

  // Horizontal or vertical line of given thickness.
  hline(x: number, y: number, len: number, thick: number, c: RGB): void {
    this.rect(x, y, len, thick, c);
  }
  vline(x: number, y: number, len: number, thick: number, c: RGB): void {
    this.rect(x, y, thick, len, c);
  }

  // Bresenham line.
  line(x0: number, y0: number, x1: number, y1: number, c: RGB): void {
    let dx = Math.abs(x1 - x0);
    let dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    let x = x0;
    let y = y0;
    for (;;) {
      this.set(x, y, c);
      if (x === x1 && y === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y += sy;
      }
    }
  }

  circle(cx: number, cy: number, r: number, c: RGB): void {
    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        if (x * x + y * y <= r * r) this.set(cx + x, cy + y, c);
      }
    }
  }

  // Filled triangle.
  triangle(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, c: RGB): void {
    const minX = Math.max(0, Math.min(x0, x1, x2));
    const maxX = Math.min(this.w - 1, Math.max(x0, x1, x2));
    const minY = Math.max(0, Math.min(y0, y1, y2));
    const maxY = Math.min(this.h - 1, Math.max(y0, y1, y2));
    const d = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);
    if (d === 0) return;
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const a = ((x1 - x) * (y2 - y) - (y1 - y) * (x2 - x)) / d;
        const b = ((x2 - x) * (y0 - y) - (y2 - y) * (x0 - x)) / d;
        const cc = 1 - a - b;
        if (a >= 0 && b >= 0 && cc >= 0) this.set(x, y, c);
      }
    }
  }

  // Draw one glyph at (x, y), scaled by integer `scale`.
  glyph(ch: string, x: number, y: number, scale: number, c: RGB): void {
    const rows = glyphFor(ch);
    for (let r = 0; r < GLYPH_H; r++) {
      const row = rows[r];
      for (let col = 0; col < GLYPH_W; col++) {
        if (row[col] === "1") {
          this.rect(x + col * scale, y + r * scale, scale, scale, c);
        }
      }
    }
  }

  // Draw text left-aligned at (x, y). Returns the pixel width drawn.
  text(s: string, x: number, y: number, scale: number, c: RGB): number {
    const t = normalise(s);
    let cx = x;
    for (const ch of t) {
      this.glyph(ch, cx, y, scale, c);
      cx += GLYPH_ADVANCE * scale;
    }
    return cx - x - scale;
  }

  // Draw text centred on cx.
  textCentred(s: string, cx: number, y: number, scale: number, c: RGB): void {
    const t = normalise(s);
    const w = t.length * GLYPH_ADVANCE * scale - scale;
    this.text(t, Math.round(cx - w / 2), y, scale, c);
  }

  // Word-wrap `s` into lines that fit `maxW` px at the given scale.
  // Returns the lines; a single over-long word is hard-split.
  wrap(s: string, maxW: number, scale: number): string[] {
    const t = normalise(s);
    const charW = GLYPH_ADVANCE * scale;
    const maxChars = Math.max(1, Math.floor((maxW + scale) / charW));
    const words = t.split(" ");
    const lines: string[] = [];
    let cur = "";
    for (const w of words) {
      if (w.length > maxChars) {
        if (cur) {
          lines.push(cur);
          cur = "";
        }
        for (let i = 0; i < w.length; i += maxChars) {
          lines.push(w.slice(i, i + maxChars));
        }
        continue;
      }
      const next = cur ? cur + " " + w : w;
      if (next.length <= maxChars) {
        cur = next;
      } else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  // Draw wrapped text; returns the y just below the last line.
  paragraph(s: string, x: number, y: number, maxW: number, scale: number, c: RGB, lineGap = 3): number {
    const lines = this.wrap(s, maxW, scale);
    let yy = y;
    for (const ln of lines) {
      this.text(ln, x, yy, scale, c);
      yy += GLYPH_H * scale + lineGap;
    }
    return yy;
  }
}
