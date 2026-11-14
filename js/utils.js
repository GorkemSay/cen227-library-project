/**
 * Shared pure utility helpers (URL query parsing, date formatting, ID generation).
 * Implemented progressively starting in Phase 4.
 */
export function getQueryParam(paramName) {
  const params = new URLSearchParams(window.location.search);
  return params.get(paramName);
}
