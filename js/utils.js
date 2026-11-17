/**
 * Shared pure utility helpers for URL query parameters, local ISO dates,
 * unique ID generation, text normalization, and safe DOM feedback.
 */

/**
 * Reads a single query parameter from the current page URL.
 * @param {string} paramName
 * @returns {string | null}
 */
export function getQueryParam(paramName) {
  const params = new URLSearchParams(window.location.search);
  return params.get(paramName);
}

/**
 * Formats a Date object as local YYYY-MM-DD without UTC timezone shift.
 * @param {Date} date
 * @returns {string}
 */
export function formatDateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Returns today's local date in YYYY-MM-DD format.
 * @returns {string}
 */
export function getTodayISODate() {
  return formatDateToISO(new Date());
}

/**
 * Validates whether a string is a real calendar date in YYYY-MM-DD format.
 * @param {string} value
 * @returns {boolean}
 */
export function isValidISODate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

/**
 * Adds a given number of days to a YYYY-MM-DD date string.
 * @param {string} isoDate
 * @param {number} days
 * @returns {string}
 */
export function addDaysToISODate(isoDate, days) {
  if (!isValidISODate(isoDate)) {
    return "";
  }
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return formatDateToISO(date);
}

/**
 * Formats a YYYY-MM-DD date string for Turkish UI display (e.g., 17.11.2026).
 * @param {string | null} isoDate
 * @returns {string}
 */
export function formatDisplayDate(isoDate) {
  if (!isoDate || !isValidISODate(isoDate)) {
    return "—";
  }
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

/**
 * Normalizes strings for Turkish case-insensitive search and comparison.
 * @param {string} value
 * @returns {string}
 */
export function normalizeTurkishText(value) {
  return String(value ?? "")
    .trim()
    .toLocaleLowerCase("tr-TR");
}

/**
 * Generates a collision-free sequential ID with the given prefix (e.g., MEM-1003).
 * @param {string} prefix
 * @param {Array<{ id: string }>} existingItems
 * @param {number} startNumber
 * @returns {string}
 */
export function generateUniqueId(prefix, existingItems = [], startNumber = 1001) {
  const existingIds = new Set(existingItems.map((item) => item?.id).filter(Boolean));
  const pattern = new RegExp(`^${prefix}-(\\d+)$`);

  let maxNumber = startNumber - 1;
  for (const id of existingIds) {
    const match = pattern.exec(id);
    if (match) {
      const numericPart = Number(match[1]);
      if (numericPart > maxNumber) {
        maxNumber = numericPart;
      }
    }
  }

  let nextNumber = maxNumber + 1;
  let candidate = `${prefix}-${nextNumber}`;
  while (existingIds.has(candidate)) {
    nextNumber += 1;
    candidate = `${prefix}-${nextNumber}`;
  }

  return candidate;
}

/**
 * Displays storage corruption or availability warnings in the shared page banner
 * without modifying or deleting the underlying LocalStorage data.
 * @param {string[]} warnings
 */
export function renderStorageWarnings(warnings = []) {
  const banner = document.getElementById("storage-warning-banner");
  if (!banner) {
    return;
  }

  if (!Array.isArray(warnings) || warnings.length === 0) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }

  banner.textContent = `Veri Güvenliği Uyarısı: ${warnings.join(" ")} Mevcut verilerinizi korumak için otomatik sıfırlama yapılmadı.`;
  banner.hidden = false;
}
