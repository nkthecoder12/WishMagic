// gtag consumes an Arguments object for each command, not a plain event array.
// https://developers.google.com/tag-platform/gtagjs/reference
export function tag() {
  window.dataLayer ??= [];
  window.dataLayer.push(arguments);
}
