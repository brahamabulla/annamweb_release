(function (global) {
  'use strict';

  const DEG2RAD = Math.PI / 180;
  const TWO_PI = Math.PI * 2;
  const HALF_PI = Math.PI / 2;

  function sampleBezier(t, p1, p2) {
    const inv = 1 - t;
    return 3 * inv * inv * t * p1 + 3 * inv * t * t * p2 + t * t * t;
  }

  function sampleBezierDerivative(t, p1, p2) {
    const inv = 1 - t;
    return 3 * inv * inv * p1 + 6 * inv * t * (p2 - p1) + 3 * t * t * (1 - p2);
  }

  function solveCubicBezier(x, x1, y1, x2, y2) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    if (x1 === y1 && x2 === y2) return x;

    let u = x;
    for (let i = 0; i < 5; i++) {
      const err = sampleBezier(u, x1, x2) - x;
      if (Math.abs(err) < 1e-5) break;
      const slope = sampleBezierDerivative(u, x1, x2);
      if (Math.abs(slope) < 1e-6) break;
      u -= err / slope;
    }

    if (u < 0 || u > 1) {
      let lo = 0;
      let hi = 1;
      u = x;
      for (let i = 0; i < 8; i++) {
        const cur = sampleBezier(u, x1, x2);
        if (Math.abs(cur - x) < 1e-4) break;
        if (x > cur) lo = u;
        else hi = u;
        u = 0.5 * (lo + hi);
      }
    }

    return sampleBezier(u, y1, y2);
  }

  function evalProp(prop, frame) {
    if (!prop) return null;
    if (prop.a !== 1 || !Array.isArray(prop.k)) {
      return prop.k;
    }

    const keys = prop.k;
    const len = keys.length;
    if (len === 0) return null;
    if (frame <= keys[0].t) return keys[0].s;
    if (frame >= keys[len - 1].t) {
      const last = keys[len - 1];
      return last.s !== undefined ? last.s : last.e;
    }

    let idx = 0;
    for (let i = 0; i < len - 1; i++) {
      if (frame < keys[i + 1].t) {
        idx = i;
        break;
      }
    }

    const k0 = keys[idx];
    const k1 = keys[idx + 1];
    const start = k0.s;
    const end = k0.e !== undefined ? k0.e : k1.s;
    if (start === undefined || end === undefined) return start !== undefined ? start : end;

    const span = k1.t - k0.t;
    const rawT = span > 0 ? Math.max(0, Math.min(1, (frame - k0.t) / span)) : 0;
    const isArray = Array.isArray(start);

    if (isArray) {
      const out = new Array(start.length);
      for (let j = 0; j < start.length; j++) {
        const eased =
          k0.i && k0.o
            ? solveCubicBezier(
                rawT,
                Array.isArray(k0.o.x) ? k0.o.x[j] ?? k0.o.x[0] : k0.o.x,
                Array.isArray(k0.o.y) ? k0.o.y[j] ?? k0.o.y[0] : k0.o.y,
                Array.isArray(k0.i.x) ? k0.i.x[j] ?? k0.i.x[0] : k0.i.x,
                Array.isArray(k0.i.y) ? k0.i.y[j] ?? k0.i.y[0] : k0.i.y
              )
            : rawT;
        out[j] = start[j] + (end[j] - start[j]) * eased;
      }
      return out;
    }

    const eased =
      k0.i && k0.o
        ? solveCubicBezier(
            rawT,
            Array.isArray(k0.o.x) ? k0.o.x[0] : k0.o.x,
            Array.isArray(k0.o.y) ? k0.o.y[0] : k0.o.y,
            Array.isArray(k0.i.x) ? k0.i.x[0] : k0.i.x,
            Array.isArray(k0.i.y) ? k0.i.y[0] : k0.i.y
          )
        : rawT;
    return start + (end - start) * eased;
  }

  function scalarOf(prop, frame, fallback) {
    const val = evalProp(prop, frame);
    if (val === null || val === undefined) return fallback;
    return Array.isArray(val) ? val[0] : val;
  }

  function toRgba(colorArr, opacityPct, adjustDarkText) {
    if (!Array.isArray(colorArr)) return 'rgba(79,138,75,1)';
    let r = Math.round((colorArr[0] || 0) * 255);
    let g = Math.round((colorArr[1] || 0) * 255);
    let b = Math.round((colorArr[2] || 0) * 255);
    const a = (colorArr[3] !== undefined ? colorArr[3] : 1) * (opacityPct / 100);

    if (adjustDarkText) {
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (lum < 0.22) {
        r = 241;
        g = 245;
        b = 249;
      }
    }
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
  }

  function buildBezierPath(shapeData, path) {
    const v = shapeData.v;
    const i = shapeData.i;
    const o = shapeData.o;
    if (!Array.isArray(v) || v.length === 0) return;

    path.moveTo(v[0][0], v[0][1]);
    const count = shapeData.c ? v.length : v.length - 1;
    for (let idx = 0; idx < count; idx++) {
      const next = (idx + 1) % v.length;
      const cp1x = v[idx][0] + o[idx][0];
      const cp1y = v[idx][1] + o[idx][1];
      const cp2x = v[next][0] + i[next][0];
      const cp2y = v[next][1] + i[next][1];
      path.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, v[next][0], v[next][1]);
    }
    if (shapeData.c) path.closePath();
  }

  function buildStarPath(item) {
    const path = new Path2D();
    const pts = Math.max(3, Math.round(scalarOf({ k: item.pt ? item.pt.k : 5 }, 0, 5)));
    const center = (item.p && item.p.k) || [0, 0];
    const outerR = scalarOf(item.or, 0, 40);
    const innerR = scalarOf(item.ir, 0, 18);
    const rot = (scalarOf(item.r, 0, 0) - 90) * DEG2RAD;
    const step = Math.PI / pts;
    const total = pts * 2;

    for (let k = 0; k < total; k++) {
      const radius = k % 2 === 0 ? outerR : innerR;
      const angle = rot + k * step;
      const x = center[0] + Math.cos(angle) * radius;
      const y = center[1] + Math.sin(angle) * radius;
      if (k === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
    }
    path.closePath();
    return path;
  }

  function buildCombinedGroupPath(shapeItems) {
    const path = new Path2D();
    for (let i = 0; i < shapeItems.length; i++) {
      const it = shapeItems[i];
      if (it.ty === 'sh' && it.ks && it.ks.k) {
        buildBezierPath(it.ks.k, path);
      } else if (it.ty === 'sr') {
        path.addPath(buildStarPath(it));
      } else if (it.ty === 'el') {
        const s = (it.s && it.s.k) || [0, 0];
        const p = (it.p && it.p.k) || [0, 0];
        path.ellipse(p[0], p[1], s[0] / 2, s[1] / 2, 0, 0, TWO_PI);
      }
    }
    return path;
  }

  function isPropAnimated(prop) {
    return Boolean(prop && prop.a === 1);
  }

  function isLayerStatic(layer, groups) {
    const ks = layer.ks || {};
    if (
      isPropAnimated(ks.o) ||
      isPropAnimated(ks.r) ||
      isPropAnimated(ks.p) ||
      isPropAnimated(ks.a) ||
      isPropAnimated(ks.s)
    ) {
      return false;
    }
    for (let g = 0; g < groups.length; g++) {
      const grp = groups[g];
      if (grp.trim) return false;
      const tr = grp.tr;
      if (
        tr &&
        (isPropAnimated(tr.p) ||
          isPropAnimated(tr.a) ||
          isPropAnimated(tr.s) ||
          isPropAnimated(tr.r) ||
          isPropAnimated(tr.o))
      ) {
        return false;
      }
    }
    return true;
  }

  /**
   * Zero-dependency 60fps HTML5 canvas renderer tailored for annam_loading.json.
   */
  class AnnamLoaderView {
    constructor() {
      this.barEl = document.getElementById('matcha-boot-loader');
      this.overlayEl = document.getElementById('annam-loader-overlay');
      this.canvasEl = document.getElementById('annam-lottie-canvas');
      this.ctx = this.canvasEl
        ? this.canvasEl.getContext('2d', { alpha: true, desynchronized: true }) ||
          this.canvasEl.getContext('2d')
        : null;
      this.width = 400;
      this.height = 440;
      this._compiledLayers = [];
      this._hasPaintedLottie = false;
      this._dismissed = false;
    }

    updateProgress(progress) {
      if (!this.barEl) return;
      this.barEl.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    prepare(animationData, isDark) {
      if (!animationData || !this.canvasEl || !this.ctx) return false;
      this.width = animationData.w || 400;
      this.height = animationData.h || 440;
      this.resize();

      const layers = (animationData.layers || []).slice().reverse();
      this._compiledLayers = layers.map((layer) => {
        const compiledGroups = [];
        const shapes = layer.shapes || [];
        for (let g = 0; g < shapes.length; g++) {
          const group = shapes[g];
          if (group.ty !== 'gr' || !Array.isArray(group.it)) continue;

          let fill = null;
          let stroke = null;
          let trim = null;
          let tr = null;
          let trimmedEllipse = null;
          const staticShapes = [];

          for (let j = 0; j < group.it.length; j++) {
            const it = group.it[j];
            if (it.ty === 'fl') fill = it;
            else if (it.ty === 'st') stroke = it;
            else if (it.ty === 'tm') trim = it;
            else if (it.ty === 'tr') tr = it;
            else staticShapes.push(it);
          }

          if (trim && staticShapes.length === 1 && staticShapes[0].ty === 'el') {
            trimmedEllipse = staticShapes[0];
          }

          compiledGroups.push({
            fill: fill
              ? {
                  color: toRgba(fill.c && fill.c.k, (fill.o && fill.o.k) ?? 100, false),
                  rule: fill.r === 2 ? 'evenodd' : 'nonzero',
                }
              : null,
            stroke: stroke
              ? {
                  color: toRgba(
                    stroke.c && stroke.c.k,
                    (stroke.o && stroke.o.k) ?? 100,
                    Boolean(isDark)
                  ),
                  width: scalarOf(stroke.w, 0, 2),
                  cap: stroke.lc === 2 ? 'round' : stroke.lc === 3 ? 'square' : 'butt',
                  join: stroke.lj === 2 ? 'round' : stroke.lj === 3 ? 'bevel' : 'miter',
                  miterLimit: stroke.ml || 4,
                }
              : null,
            trim: trim,
            tr: tr,
            trimmedEllipse: trimmedEllipse,
            cachedPath: trimmedEllipse ? null : buildCombinedGroupPath(staticShapes),
          });
        }
        const isStatic = isLayerStatic(layer, compiledGroups);
        return {
          raw: layer,
          groups: compiledGroups,
          isStatic: isStatic,
          staticCanvas: null,
        };
      });

      this._rebuildStaticCaches();
      return true;
    }

    resize() {
      if (!this.canvasEl) return;
      const rect = this.canvasEl.getBoundingClientRect();
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round((rect.width || 200) * dpr));
      const targetH = Math.max(1, Math.round((rect.height || 220) * dpr));
      if (this.canvasEl.width !== targetW || this.canvasEl.height !== targetH) {
        this.canvasEl.width = targetW;
        this.canvasEl.height = targetH;
        if (this._compiledLayers.length > 0) {
          this._rebuildStaticCaches();
        }
      }
    }

    _rebuildStaticCaches() {
      if (!this.canvasEl) return;
      const cw = this.canvasEl.width;
      const ch = this.canvasEl.height;
      if (cw === 0 || ch === 0) return;

      for (let i = 0; i < this._compiledLayers.length; i++) {
        const entry = this._compiledLayers[i];
        if (!entry.isStatic) continue;
        const offscreen = entry.staticCanvas || document.createElement('canvas');
        offscreen.width = cw;
        offscreen.height = ch;
        const octx = offscreen.getContext('2d');
        if (!octx) continue;
        octx.setTransform(cw / this.width, 0, 0, ch / this.height, 0, 0);
        this._drawLayer(octx, entry, entry.raw.ip || 0);
        entry.staticCanvas = offscreen;
      }
    }

    _drawLayer(ctx, entry, frame) {
      const raw = entry.raw;
      const ks = raw.ks || {};
      const opacity = scalarOf(ks.o, frame, 100) / 100;
      if (opacity <= 0.001) return;

      const pos = evalProp(ks.p, frame) || [0, 0];
      const anchor = evalProp(ks.a, frame) || [0, 0];
      const scale = evalProp(ks.s, frame) || [100, 100];
      const rot = scalarOf(ks.r, frame, 0);

      ctx.save();
      ctx.globalAlpha *= opacity;
      ctx.translate(pos[0], pos[1]);
      if (rot) ctx.rotate(rot * DEG2RAD);
      if (scale[0] !== 100 || scale[1] !== 100) {
        ctx.scale(scale[0] / 100, scale[1] / 100);
      }
      if (anchor[0] || anchor[1]) ctx.translate(-anchor[0], -anchor[1]);

      for (let g = 0; g < entry.groups.length; g++) {
        const grp = entry.groups[g];
        ctx.save();
        if (grp.tr) {
          const tp = evalProp(grp.tr.p, frame) || [0, 0];
          const ta = evalProp(grp.tr.a, frame) || [0, 0];
          const ts = evalProp(grp.tr.s, frame) || [100, 100];
          const trRot = scalarOf(grp.tr.r, frame, 0);
          const trOp = scalarOf(grp.tr.o, frame, 100) / 100;
          ctx.globalAlpha *= trOp;
          if (tp[0] || tp[1]) ctx.translate(tp[0], tp[1]);
          if (trRot) ctx.rotate(trRot * DEG2RAD);
          if (ts[0] !== 100 || ts[1] !== 100) ctx.scale(ts[0] / 100, ts[1] / 100);
          if (ta[0] || ta[1]) ctx.translate(-ta[0], -ta[1]);
        }

        if (grp.trimmedEllipse && grp.trim) {
          const es = (grp.trimmedEllipse.s && grp.trimmedEllipse.s.k) || [0, 0];
          const ep = (grp.trimmedEllipse.p && grp.trimmedEllipse.p.k) || [0, 0];
          const sPct = scalarOf(grp.trim.s, frame, 0);
          const ePct = scalarOf(grp.trim.e, frame, 100);
          const offDeg = scalarOf(grp.trim.o, frame, 0);
          const startRad = -HALF_PI + (sPct / 100) * TWO_PI + offDeg * DEG2RAD;
          const endRad = -HALF_PI + (ePct / 100) * TWO_PI + offDeg * DEG2RAD;

          if (Math.abs(endRad - startRad) > 0.001 && grp.stroke) {
            ctx.beginPath();
            ctx.ellipse(
              ep[0],
              ep[1],
              es[0] / 2,
              es[1] / 2,
              0,
              startRad,
              endRad,
              endRad < startRad
            );
            ctx.strokeStyle = grp.stroke.color;
            ctx.lineWidth = grp.stroke.width;
            ctx.lineCap = grp.stroke.cap;
            ctx.lineJoin = grp.stroke.join;
            ctx.miterLimit = grp.stroke.miterLimit;
            ctx.stroke();
          }
        } else if (grp.cachedPath) {
          if (grp.fill) {
            ctx.fillStyle = grp.fill.color;
            ctx.fill(grp.cachedPath, grp.fill.rule);
          }
          if (grp.stroke) {
            ctx.strokeStyle = grp.stroke.color;
            ctx.lineWidth = grp.stroke.width;
            ctx.lineCap = grp.stroke.cap;
            ctx.lineJoin = grp.stroke.join;
            ctx.miterLimit = grp.stroke.miterLimit;
            ctx.stroke(grp.cachedPath);
          }
        }
        ctx.restore();
      }
      ctx.restore();
    }

    renderFrame(frame) {
      if (!this.ctx || !this.canvasEl || this._compiledLayers.length === 0) return;
      const ctx = this.ctx;
      const cw = this.canvasEl.width;
      const ch = this.canvasEl.height;
      if (cw === 0 || ch === 0) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const sx = cw / this.width;
      const sy = ch / this.height;

      for (let i = 0; i < this._compiledLayers.length; i++) {
        const entry = this._compiledLayers[i];
        const raw = entry.raw;
        if (raw.ip !== undefined && frame < raw.ip) continue;
        if (raw.op !== undefined && frame > raw.op) continue;

        if (entry.staticCanvas) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.drawImage(entry.staticCanvas, 0, 0);
        } else {
          ctx.setTransform(sx, 0, 0, sy, 0, 0);
          this._drawLayer(ctx, entry, frame);
        }
      }

      if (!this._hasPaintedLottie && this.overlayEl) {
        this._hasPaintedLottie = true;
        this.overlayEl.classList.add('has-lottie');
      }
    }

    /**
     * Immediately unlocks pointer events and fades out the loader without delay.
     * @param {Function} [onDone]
     */
    dismiss(onDone) {
      if (this._dismissed) return;
      this._dismissed = true;
      this.updateProgress(1);

      if (this.overlayEl) this.overlayEl.classList.add('is-hidden');
      if (this.barEl) this.barEl.classList.add('is-hidden');

      const cleanup = () => {
        if (this.canvasEl) {
          this.canvasEl.width = 0;
          this.canvasEl.height = 0;
        }
        for (let i = 0; i < this._compiledLayers.length; i++) {
          const sc = this._compiledLayers[i].staticCanvas;
          if (sc) {
            sc.width = 0;
            sc.height = 0;
            this._compiledLayers[i].staticCanvas = null;
          }
        }
        this._compiledLayers = [];
        if (this.overlayEl && this.overlayEl.parentNode) {
          this.overlayEl.parentNode.removeChild(this.overlayEl);
        }
        if (this.barEl && this.barEl.parentNode) {
          this.barEl.parentNode.removeChild(this.barEl);
        }
        if (typeof onDone === 'function') onDone();
      };

      global.setTimeout(cleanup, 200);
    }
  }

  global.AnnamLoaderView = AnnamLoaderView;
})(window);
