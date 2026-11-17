/**
 * Page controller for index.html (Book Catalog).
 * Renders horizontal 3-column book cards with verified local covers, catalog
 * statistics, live search, category filter, sorting, and empty-state feedback.
 */
import {
  initializeLibraryService,
  getBooksWithAvailability,
  getBookCategories,
} from "../libraryService.js";
import {
  createEl,
  createBookCoverFrame,
  createAvailabilityIndicator,
  normalizeTurkishText,
} from "../utils.js";

const state = {
  books: [],
  query: "",
  category: "all",
  sortBy: "title-asc",
};

function renderCatalogStats(container, books) {
  if (!container) {
    return;
  }
  const totalTitles = books.length;
  const totalCopies = books.reduce((sum, book) => sum + Number(book.totalCopies || 0), 0);
  const availableCopies = books.reduce((sum, book) => sum + Number(book.availableCopies || 0), 0);

  const items = [
    { label: "Eser", value: String(totalTitles) },
    { label: "Müsait Nüsha", value: `${availableCopies} / ${totalCopies}` },
  ];

  const pills = items.map((item) => {
    const pill = createEl("div", "stat-pill");
    pill.append(
      createEl("span", "stat-pill-value", item.value),
      createEl("span", "stat-pill-label", item.label)
    );
    return pill;
  });

  container.replaceChildren(...pills);
}

function populateCategoryFilter(selectEl, categories) {
  if (!selectEl) {
    return;
  }
  const defaultOption = createEl("option", "", "Tüm Kategoriler");
  defaultOption.value = "all";

  const categoryOptions = categories.map((category) => {
    const option = createEl("option", "", category);
    option.value = category;
    return option;
  });

  selectEl.replaceChildren(defaultOption, ...categoryOptions);
}

function filterAndSortBooks(books, { query, category, sortBy }) {
  const normalizedQuery = normalizeTurkishText(query);

  const filtered = books.filter((book) => {
    const matchesCategory = category === "all" || book.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [book.title, book.author, book.isbn, book.category]
      .map(normalizeTurkishText)
      .join(" ");
    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sortBy) {
      case "title-desc":
        return b.title.localeCompare(a.title, "tr");
      case "author-asc":
        return a.author.localeCompare(b.author, "tr");
      case "year-desc":
        return Number(b.publicationYear || 0) - Number(a.publicationYear || 0);
      case "available-desc":
        return b.availableCopies - a.availableCopies || a.title.localeCompare(b.title, "tr");
      case "title-asc":
      default:
        return a.title.localeCompare(b.title, "tr");
    }
  });

  return sorted;
}

function createBookCard(book, index) {
  const article = createEl("article", "book-card");
  const detailUrl = `book.html?id=${encodeURIComponent(book.id)}`;

  const mainArea = createEl("div", "book-card-main");
  const coverFrame = createBookCoverFrame(book, {
    frameClass: "book-cover-frame",
    lazy: index >= 6,
    highPriority: index === 0,
  });

  const body = createEl("div", "book-card-body");
  const categoryEl = createEl("span", "book-card-category", book.category);

  const titleHeading = createEl("h3", "book-card-title");
  const titleLink = createEl("a", "book-card-title-link", book.title);
  titleLink.href = detailUrl;
  titleHeading.appendChild(titleLink);

  const authorText = createEl("p", "book-card-author", book.author);
  const metaText = createEl(
    "p",
    "book-card-meta",
    `${book.publisher} · ${book.pageCount} sayfa · ${book.language}`
  );

  const statusRow = createEl("div", "book-card-status-row");
  statusRow.appendChild(createAvailabilityIndicator(book, false));

  body.append(categoryEl, titleHeading, authorText, metaText, statusRow);
  mainArea.append(coverFrame, body);

  const footer = createEl("div", "book-card-footer");
  const actionLink = createEl("a", "book-card-action");
  actionLink.href = detailUrl;
  actionLink.setAttribute("aria-label", `Künyeyi incele — ${book.title}`);

  const actionLabel = createEl("span", "", "Künyeyi incele");
  const actionArrow = createEl("span", "", "→");
  actionArrow.setAttribute("aria-hidden", "true");
  actionLink.append(actionLabel, actionArrow);
  footer.appendChild(actionLink);

  article.append(mainArea, footer);
  return article;
}

function renderCatalog(elements) {
  const visibleBooks = filterAndSortBooks(state.books, state);

  if (visibleBooks.length === 0) {
    elements.bookGrid.replaceChildren();
    elements.emptyState.hidden = false;
  } else {
    elements.emptyState.hidden = true;
    const cards = visibleBooks.map((book, index) => createBookCard(book, index));
    elements.bookGrid.replaceChildren(...cards);
  }

  const hasFilters = Boolean(state.query.trim()) || state.category !== "all";
  elements.resultsSummary.textContent = hasFilters
    ? `${state.books.length} kitaptan ${visibleBooks.length} tanesi gösteriliyor.`
    : `Toplam ${state.books.length} kitap listeleniyor.`;
}

document.addEventListener("DOMContentLoaded", () => {
  initializeLibraryService();
  state.books = getBooksWithAvailability();

  const elements = {
    statsBar: document.getElementById("catalog-stats"),
    searchInput: document.getElementById("search-input"),
    categoryFilter: document.getElementById("category-filter"),
    sortSelect: document.getElementById("sort-select"),
    resetBtn: document.getElementById("reset-filters-btn"),
    resultsSummary: document.getElementById("results-summary"),
    bookGrid: document.getElementById("book-grid"),
    emptyState: document.getElementById("catalog-empty-state"),
  };

  renderCatalogStats(elements.statsBar, state.books);
  populateCategoryFilter(elements.categoryFilter, getBookCategories());
  renderCatalog(elements);

  elements.searchInput?.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderCatalog(elements);
  });

  elements.categoryFilter?.addEventListener("change", (event) => {
    state.category = event.target.value;
    renderCatalog(elements);
  });

  elements.sortSelect?.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderCatalog(elements);
  });

  elements.resetBtn?.addEventListener("click", () => {
    state.query = "";
    state.category = "all";
    state.sortBy = "title-asc";

    if (elements.searchInput) elements.searchInput.value = "";
    if (elements.categoryFilter) elements.categoryFilter.value = "all";
    if (elements.sortSelect) elements.sortSelect.value = "title-asc";

    renderCatalog(elements);
  });
});
