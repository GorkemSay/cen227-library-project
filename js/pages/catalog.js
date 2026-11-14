/**
 * Page controller for index.html (Book Catalog).
 * Phase 5 will implement dynamic catalog rendering, search, filtering, and sorting.
 */
import { initializeLibraryService } from "../libraryService.js";

document.addEventListener("DOMContentLoaded", () => {
  initializeLibraryService();
});
