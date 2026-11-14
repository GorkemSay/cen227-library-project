/**
 * LocalStorage persistence layer.
 * Phase 4 will implement safe read/write wrappers that preserve corrupted user data
 * without blindly overwriting it.
 */
export const STORAGE_KEYS = {
  BOOKS: "cen227_library_books",
  MEMBERS: "cen227_library_members",
  LOANS: "cen227_library_loans",
};
