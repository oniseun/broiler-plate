/**
 * Defers ResizeObserver callbacks to the next frame so Chrome does not throw
 * "ResizeObserver loop completed with undelivered notifications" when layout
 * updates inside an observation (common with Bootstrap, toasts, dev overlay).
 *
 * Import this module before React mounts (see index.tsx).
 */
const Original = window.ResizeObserver;

if (Original) {
  window.ResizeObserver = class extends Original {
    constructor(callback: ResizeObserverCallback) {
      super((entries, observer) => {
        window.requestAnimationFrame(() => {
          callback(entries, observer);
        });
      });
    }
  };
}

export {};
