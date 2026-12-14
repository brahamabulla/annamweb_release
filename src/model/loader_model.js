(function (global) {
  'use strict';

  /**
   * Model holding web boot loader state, theme preference, and Lottie payload.
   */
  class AnnamLoaderModel {
    constructor(options) {
      const opts = options || {};
      this.jsonUrl = opts.jsonUrl || 'assets/annam_loading.json';
      this.fetchTimeoutMs = opts.fetchTimeoutMs || 4000;
      this.progress = 0.14;
      this.completed = false;
      this.isDark = AnnamLoaderModel.detectDarkMode();
      this.animationData = null;
      this._listeners = new Set();
    }

    /**
     * Reads saved Flutter GetStorage theme mode or falls back to OS dark mode.
     * @returns {boolean}
     */
    static detectDarkMode() {
      try {
        const raw = global.localStorage ? global.localStorage.getItem('GetStorage') : null;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            if (parsed.themeMode === 'dark') return true;
            if (parsed.themeMode === 'light') return false;
            if (parsed.isDarkMode === true) return true;
            if (parsed.isDarkMode === false && parsed.themeMode !== 'system') {
              return false;
            }
          }
        }
      } catch (_) {
        // Ignore storage read/parse errors in private browsing contexts.
      }
      return Boolean(
        global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches
      );
    }

    subscribe(listener) {
      this._listeners.add(listener);
      return () => this._listeners.delete(listener);
    }

    _notify() {
      this._listeners.forEach((fn) => fn(this));
    }

    setProgress(value) {
      const clamped = Math.max(0.05, Math.min(1, value));
      if (clamped <= this.progress && clamped < 1) return;
      this.progress = clamped;
      this._notify();
    }

    advanceTrickle() {
      if (this.completed || this.progress >= 0.88) return;
      const next = this.progress + (0.88 - this.progress) * 0.14;
      this.setProgress(next);
    }

    markComplete() {
      if (this.completed) return;
      this.completed = true;
      this.progress = 1;
      this._notify();
    }

    /**
     * Uses the pre-warmed Lottie JSON promise when available, otherwise fetches
     * the minified Lottie JSON from browser cache with timeout protection.
     * @returns {Promise<Object|null>}
     */
    async loadAnimation() {
      if (global.__annamLottiePromise) {
        try {
          const preloaded = await global.__annamLottiePromise;
          global.__annamLottiePromise = null;
          if (preloaded && Array.isArray(preloaded.layers)) {
            this.animationData = preloaded;
            return preloaded;
          }
        } catch (_) {
          global.__annamLottiePromise = null;
        }
      }

      if (typeof global.fetch !== 'function') return null;

      const controller =
        typeof global.AbortController === 'function' ? new global.AbortController() : null;
      const timerId = controller
        ? global.setTimeout(() => controller.abort(), this.fetchTimeoutMs)
        : null;

      try {
        const response = await global.fetch(this.jsonUrl, {
          cache: 'force-cache',
          signal: controller ? controller.signal : undefined,
        });
        if (!response.ok) return null;
        const data = await response.json();
        if (!data || !Array.isArray(data.layers)) return null;
        this.animationData = data;
        return data;
      } catch (_) {
        return null;
      } finally {
        if (timerId !== null) global.clearTimeout(timerId);
      }
    }
  }

  global.AnnamLoaderModel = AnnamLoaderModel;
})(window);
