export function BrowserApiGuards() {
  return (
    <script
      id="browser-api-guards"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `
        (function () {
          if (typeof window === "undefined") return;

          function isKnownExtensionNoise(message, filename) {
            var text = String(message || "");
            var source = String(filename || "");

            return (
              text.indexOf("Cannot read properties of undefined (reading 'addListener')") !== -1 &&
              (
                source.indexOf("blob:http://localhost") === 0 ||
                source.indexOf("chrome-extension://") === 0 ||
                source.indexOf("moz-extension://") === 0
              )
            );
          }

          window.addEventListener(
            "error",
            function (event) {
              if (isKnownExtensionNoise(event.message, event.filename)) {
                event.preventDefault();
                event.stopImmediatePropagation();
                return false;
              }
            },
            true
          );

          window.addEventListener(
            "unhandledrejection",
            function (event) {
              var reason = event.reason || {};
              if (isKnownExtensionNoise(reason.message || reason, reason.filename || reason.fileName)) {
                event.preventDefault();
                event.stopImmediatePropagation();
                return false;
              }
            },
            true
          );

          function createSafeMediaQueryList(query) {
            return {
                matches: false,
                media: String(query || ""),
                onchange: null,
                addEventListener: function () {},
                removeEventListener: function () {},
                dispatchEvent: function () { return false; },
                addListener: function () {},
                removeListener: function () {}
            };
          }

          function patchMediaQueryList(target) {
            if (!target) return target;

            if (typeof target.addEventListener !== "function") {
              target.addEventListener = function () {};
            }

            if (typeof target.removeEventListener !== "function") {
              target.removeEventListener = function () {};
            }

            if (typeof target.dispatchEvent !== "function") {
              target.dispatchEvent = function () { return false; };
            }

            if (typeof target.addListener !== "function") {
              target.addListener = function (handler) {
                if (typeof handler === "function" && typeof this.addEventListener === "function") {
                  this.addEventListener("change", handler);
                }
              };
            }

            if (typeof target.removeListener !== "function") {
              target.removeListener = function (handler) {
                if (typeof handler === "function" && typeof this.removeEventListener === "function") {
                  this.removeEventListener("change", handler);
                }
              };
            }

            return target;
          }

          var originalMatchMedia = typeof window.matchMedia === "function"
            ? window.matchMedia.bind(window)
            : null;

          window.matchMedia = function (query) {
            try {
              return patchMediaQueryList(
                originalMatchMedia ? originalMatchMedia(query) : createSafeMediaQueryList(query)
              ) || createSafeMediaQueryList(query);
            } catch (error) {
              return createSafeMediaQueryList(query);
            }
          };

          patchMediaQueryList(window.matchMedia("(min-width: 0px)"));
        })();
      `
      }}
    />
  );
}
