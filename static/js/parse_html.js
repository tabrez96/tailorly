// htmx parses every response with Document.parseHTMLUnsafe(html, {}). Some
// Chromium builds (seen in 143) have the method but throw "Overload resolution
// failed" for that call, which stops every swap. Fall back to DOMParser, the
// same parser htmx uses when the method is missing.
(() => {
  const native = Document.parseHTMLUnsafe;
  if (typeof native !== "function") return;
  Document.parseHTMLUnsafe = function (html, options) {
    try {
      return native.call(this, html, options);
    } catch (err) {
      if (!(err instanceof TypeError)) throw err;
      return new DOMParser().parseFromString(String(html), "text/html");
    }
  };
})();
