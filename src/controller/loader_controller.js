(function (global) {
  'use strict';

  /**
   * Controller coordinating AnnamLoaderModel, AnnamLoaderView, and Flutter boot events.
   */
  class AnnamLoaderController {
    constructor(model, view) {
      this.model = model || new global.AnnamLoaderModel();
      this.view = view || new global.AnnamLoaderView();
      this._rafId = null;
      this._trickleId = null;
      this._safetyId = null;
      this._observer = null;
      this._startTime = 0;
      this._elapsedBeforePause = 0;
      this._unsubscribeModel = null;

      this._onFirstFrame = this.complete.bind(this);
      this._onVisibilityChange = this._handleVisibilityChange.bind(this);
      this._onResize = this._handleResize.bind(this);
    }

    start() {
      if (!this.view.overlayEl && !this.view.barEl) return;

      global.__annamLoader = {
        setProgress: (p) => this.model.setProgress(p),
        complete: () => this.complete(),
      };

      this._unsubscribeModel = this.model.subscribe((m) => {
        this.view.updateProgress(m.progress);
      });
      this.view.updateProgress(this.model.progress);

      this._trickleId = global.setInterval(() => {
        this.model.advanceTrickle();
      }, 150);

      global.addEventListener('flutter-first-frame', this._onFirstFrame, { once: true });
      global.addEventListener('resize', this._onResize, { passive: true });
      document.addEventListener('visibilitychange', this._onVisibilityChange);

      this._observeFlutterMount();

      // Safety guard prevents locking the screen if flutter-first-frame fails to emit.
      this._safetyId = global.setTimeout(this._onFirstFrame, 15000);

      this.model.loadAnimation().then((data) => {
        if (this.model.completed || !data) return;
        if (this.view.prepare(data, this.model.isDark)) {
          this.model.setProgress(Math.max(this.model.progress, 0.36));
          this._startLoop(data);
        }
      });
    }

    _observeFlutterMount() {
      if (typeof global.MutationObserver !== 'function' || !document.body) return;
      this._observer = new global.MutationObserver(() => {
        if (
          document.querySelector('flutter-view') ||
          document.querySelector('flt-glass-pane')
        ) {
          this.model.setProgress(Math.max(this.model.progress, 0.78));
          if (this._observer) {
            this._observer.disconnect();
            this._observer = null;
          }
        }
      });
      this._observer.observe(document.body, { childList: true, subtree: true });
    }

    _startLoop(data) {
      if (this._rafId !== null || this.model.completed) return;
      const fr = data.fr || 60;
      const ip = data.ip || 0;
      const op = data.op || 120;
      const span = Math.max(1, op - ip);

      this.view.renderFrame(ip);
      if (document.hidden) return;

      this._startTime = global.performance.now() - this._elapsedBeforePause;
      const tick = (now) => {
        if (this.model.completed || document.hidden) {
          this._rafId = null;
          return;
        }
        const elapsed = Math.max(0, now - this._startTime);
        this._elapsedBeforePause = elapsed;
        const frame = (((elapsed / 1000) * fr) % span) + ip;
        this.view.renderFrame(frame);
        this._rafId = global.requestAnimationFrame(tick);
      };
      this._rafId = global.requestAnimationFrame(tick);
    }

    _handleVisibilityChange() {
      if (this.model.completed || !this.model.animationData) return;
      if (document.hidden) {
        if (this._rafId !== null) {
          global.cancelAnimationFrame(this._rafId);
          this._rafId = null;
        }
      } else {
        this._startLoop(this.model.animationData);
      }
    }

    _handleResize() {
      if (this.model.completed || !this.model.animationData) return;
      this.view.resize();
    }

    complete() {
      if (this.model.completed) return;
      this.model.markComplete();

      if (this._rafId !== null) {
        global.cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      if (this._trickleId !== null) {
        global.clearInterval(this._trickleId);
        this._trickleId = null;
      }
      if (this._safetyId !== null) {
        global.clearTimeout(this._safetyId);
        this._safetyId = null;
      }
      if (this._observer) {
        this._observer.disconnect();
        this._observer = null;
      }
      if (this._unsubscribeModel) {
        this._unsubscribeModel();
        this._unsubscribeModel = null;
      }

      global.removeEventListener('flutter-first-frame', this._onFirstFrame);
      global.removeEventListener('resize', this._onResize);
      document.removeEventListener('visibilitychange', this._onVisibilityChange);

      try {
        delete global.__annamLoader;
        delete global.__annamLottiePromise;
      } catch (_) {
        global.__annamLoader = undefined;
        global.__annamLottiePromise = undefined;
      }

      this.view.dismiss();
    }
  }

  global.AnnamLoaderController = AnnamLoaderController;

  const boot = () => new AnnamLoaderController().start();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})(window);
