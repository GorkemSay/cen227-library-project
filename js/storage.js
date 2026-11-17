/**
 * LocalStorage persistence layer.
 *
 * Security & Integrity Rule:
 * - Initial seed data is written ONLY when a key does not exist yet (raw === null).
 * - If existing LocalStorage data is corrupted (invalid JSON or non-array payload),
 *   this module NEVER deletes or overwrites it. Instead, it returns an explicit
 *   error result so the UI can warn the user without risking data loss.
 */
import { INITIAL_BOOKS } from "./data/books.js";
import { INITIAL_MEMBERS, createInitialLoans } from "./data/seed.js";

export const STORAGE_KEYS = {
  BOOKS: "cen227_library_books",
  MEMBERS: "cen227_library_members",
  LOANS: "cen227_library_loans",
};

function isStorageAvailable() {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
}

/**
 * Safely reads an array collection from LocalStorage.
 * Seeds default data only on true first-time initialization (when key is absent).
 * @param {string} key
 * @param {() => Array} getDefaultItems
 * @param {string} label
 * @returns {{ ok: boolean, data: Array, corrupted: boolean, initialized: boolean, error: string | null }}
 */
function readOrInitializeCollection(key, getDefaultItems, label) {
  if (!isStorageAvailable()) {
    return {
      ok: false,
      data: [],
      corrupted: false,
      initialized: false,
      error: `${label} verilerine erişilemiyor: Tarayıcı LocalStorage desteği kapalı veya engellenmiş.`,
    };
  }

  let rawValue = null;
  try {
    rawValue = window.localStorage.getItem(key);
  } catch {
    return {
      ok: false,
      data: [],
      corrupted: false,
      initialized: false,
      error: `${label} verisi LocalStorage üzerinden okunamadı.`,
    };
  }

  // First-time initialization only when key does not exist in LocalStorage
  if (rawValue === null) {
    const initialData = getDefaultItems();
    try {
      window.localStorage.setItem(key, JSON.stringify(initialData));
      return {
        ok: true,
        data: initialData,
        corrupted: false,
        initialized: true,
        error: null,
      };
    } catch {
      return {
        ok: false,
        data: initialData,
        corrupted: false,
        initialized: false,
        error: `${label} başlangıç verileri LocalStorage'a kaydedilemedi (depolama kotası veya izin hatası).`,
      };
    }
  }

  // Existing data present: parse strictly and NEVER overwrite on corruption
  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return {
        ok: false,
        data: [],
        corrupted: true,
        initialized: false,
        error: `"${key}" (${label}) anahtarındaki veri beklenen liste formatında değil (bozuk veri).`,
      };
    }

    return {
      ok: true,
      data: parsed,
      corrupted: false,
      initialized: false,
      error: null,
    };
  } catch {
    return {
      ok: false,
      data: [],
      corrupted: true,
      initialized: false,
      error: `"${key}" (${label}) anahtarındaki JSON verisi okunamıyor veya bozulmuş.`,
    };
  }
}

/**
 * Safely writes an array collection to LocalStorage.
 * Refuses to overwrite a key that currently holds corrupted data.
 * @param {string} key
 * @param {Array} items
 * @param {string} label
 * @returns {{ ok: boolean, error: string | null }}
 */
function writeCollection(key, items, label) {
  if (!isStorageAvailable()) {
    return {
      ok: false,
      error: `${label} kaydedilemedi: LocalStorage kullanılamıyor.`,
    };
  }

  if (!Array.isArray(items)) {
    return {
      ok: false,
      error: `${label} kaydedilemedi: Geçersiz veri yapısı.`,
    };
  }

  try {
    const existingRaw = window.localStorage.getItem(key);
    if (existingRaw !== null) {
      const existingParsed = JSON.parse(existingRaw);
      if (!Array.isArray(existingParsed)) {
        return {
          ok: false,
          error: `"${key}" (${label}) anahtarında bozuk veri bulunduğu için yazma işlemi güvenlik amacıyla durduruldu.`,
        };
      }
    }
  } catch {
    return {
      ok: false,
      error: `"${key}" (${label}) anahtarında okunamayan veri bulunduğu için yazma işlemi güvenlik amacıyla durduruldu.`,
    };
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: `${label} verisi LocalStorage'a yazılamadı (depolama alanı dolu veya erişim engelli).`,
    };
  }
}

export function loadBooks() {
  const result = readOrInitializeCollection(
    STORAGE_KEYS.BOOKS,
    () => INITIAL_BOOKS.map((book) => ({ ...book })),
    "Kitaplar"
  );

  // Non-destructively append newly added catalog books to existing valid caches
  // without resetting or overwriting existing user data or corrupted keys.
  if (!result.ok || result.initialized) {
    return result;
  }

  const existingIds = new Set(result.data.map((book) => book?.id));
  const missingBooks = INITIAL_BOOKS.filter((book) => !existingIds.has(book.id)).map((book) => ({
    ...book,
  }));

  if (missingBooks.length > 0) {
    const merged = [...result.data, ...missingBooks];
    const writeResult = writeCollection(STORAGE_KEYS.BOOKS, merged, "Kitaplar");
    if (writeResult.ok) {
      return { ...result, data: merged };
    }
  }

  return result;
}

export function loadMembers() {
  return readOrInitializeCollection(
    STORAGE_KEYS.MEMBERS,
    () => INITIAL_MEMBERS.map((member) => ({ ...member })),
    "Üyeler"
  );
}

export function loadLoans() {
  return readOrInitializeCollection(
    STORAGE_KEYS.LOANS,
    () => createInitialLoans(),
    "Ödünç Kayıtları"
  );
}

export function saveMembers(members) {
  return writeCollection(STORAGE_KEYS.MEMBERS, members, "Üyeler");
}

export function saveLoans(loans) {
  return writeCollection(STORAGE_KEYS.LOANS, loans, "Ödünç Kayıtları");
}

/**
 * Loads all collections and aggregates any storage integrity warnings.
 * @returns {{ ok: boolean, warnings: string[], books: Array, members: Array, loans: Array }}
 */
export function ensureStorageInitialized() {
  const booksResult = loadBooks();
  const membersResult = loadMembers();
  const loansResult = loadLoans();

  const warnings = [booksResult.error, membersResult.error, loansResult.error].filter(Boolean);

  return {
    ok: warnings.length === 0,
    warnings,
    books: booksResult.data,
    members: membersResult.data,
    loans: loansResult.data,
  };
}
