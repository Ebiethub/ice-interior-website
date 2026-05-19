export function BrowserApiGuards() {
  return (
    <script
      id="browser-api-guards"
      dangerouslySetInnerHTML={{
        __html: `
          (function () {
            if (typeof window === "undefined") return;

            function isInjectedExtensionError(event) {
              var message = String(
                event && (event.message || (event.reason && event.reason.message) || event.reason) || ""
              );
              var filename = String(event && event.filename || "");
              var stack = String(
                event && (event.error && event.error.stack || event.reason && event.reason.stack) || ""
              );
              var source = filename + " " + stack;

              if (message.indexOf("Failed to connect to MetaMask") !== -1) return true;
              if (message.indexOf("Cannot read properties of undefined (reading 'addListener')") !== -1) return true;

              return source.indexOf("chrome-extension://") !== -1;
            }

            function silenceInjectedExtensionError(event) {
              if (!isInjectedExtensionError(event)) return;

              event.preventDefault();
              event.stopImmediatePropagation();
            }

            window.addEventListener("error", silenceInjectedExtensionError, true);
            window.addEventListener("unhandledrejection", silenceInjectedExtensionError, true);

            function createFallbackMediaQueryList(query) {
              var listeners = [];

              return {
                matches: false,
                media: String(query || ""),
                onchange: null,
                addEventListener: function (_type, handler) {
                  if (typeof handler === "function" && listeners.indexOf(handler) === -1) {
                    listeners.push(handler);
                  }
                },
                removeEventListener: function (_type, handler) {
                  listeners = listeners.filter(function (listener) {
                    return listener !== handler;
                  });
                },
                dispatchEvent: function () { return false; },
                addListener: function (handler) {
                  if (typeof handler === "function" && listeners.indexOf(handler) === -1) {
                    listeners.push(handler);
                  }
                },
                removeListener: function (handler) {
                  listeners = listeners.filter(function (listener) {
                    return listener !== handler;
                  });
                }
              };
            }

            function normalizeMediaQueryList(list, query) {
              if (!list) return createFallbackMediaQueryList(query);

              if (typeof list.addEventListener !== "function") {
                list.addEventListener = function () {};
              }

              if (typeof list.removeEventListener !== "function") {
                list.removeEventListener = function () {};
              }

              if (typeof list.dispatchEvent !== "function") {
                list.dispatchEvent = function () { return false; };
              }

              if (typeof list.addListener !== "function") {
                list.addListener = function (handler) {
                  if (typeof handler === "function") {
                    list.addEventListener("change", handler);
                  }
                };
              }

              if (typeof list.removeListener !== "function") {
                list.removeListener = function (handler) {
                  if (typeof handler === "function") {
                    list.removeEventListener("change", handler);
                  }
                };
              }

              return list;
            }

            var nativeMatchMedia =
              typeof window.matchMedia === "function"
                ? window.matchMedia.bind(window)
                : null;

            window.matchMedia = function (query) {
              try {
                return normalizeMediaQueryList(
                  nativeMatchMedia ? nativeMatchMedia(query) : null,
                  query
                );
              } catch (error) {
                return createFallbackMediaQueryList(query);
              }
            };
          })();
        `
      }}
    />
  );
}
