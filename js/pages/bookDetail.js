/**
 * Page controller for book.html (Book Details).
 * Phase 6 will read the ?id= parameter and render book metadata and availability.
 */
import { initializeLibraryService } from "../libraryService.js";

document.addEventListener("DOMContentLoaded", () => {
  initializeLibraryService();
});
