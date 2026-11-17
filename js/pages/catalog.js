/**
 * Page controller for index.html (Book Catalog).
 * Renders dynamic book cards, catalog statistics, live search, category filter,
 * sorting, and empty-state feedback using safe DOM manipulation.
 */
import {
  initializeLibraryService,
  getBooksWithAvailability,
  getBookCategories,
} from "../libraryService.js";
import { normalizeTurkishText } from "../utils.js";

const state = {
  books: [],
  query: "",
  category: "all",
  sortBy: "title-asc",
};

function createEl(tag, className, textContent = "") {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (textContent !== "") {
    el.textContent = textContent;
  }
  return el;
}

function getBookInitials(title) {
  const words = String(title ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) {
    return "KT";
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toLocaleUpperCase("tr-TR");
  }
  return (words[0][0] + words[1][0]).toLocaleUpperCase("tr-TR");
}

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

function createBookCard(book) {
  const article = createEl("article", "book-card");

  // CSS-based book cover placeholder (no fragile external cover APIs)
  const cover = createEl("div", "book-cover");
  cover.setAttribute("aria-hidden", "true");
  cover.append(
    createEl("span", "book-cover-category", book.category),
    createEl("span", "book-cover-monogram", getBookInitials(book.title)),
    createEl("span", "book-cover-year", String(book.publicationYear))
  );

  const body = createEl("div", "book-card-body");

  const badgesRow = createEl("div", "book-card-badges");
  const categoryBadge = createEl("span", "badge badge-neutral", book.category);
  const availabilityText = book.isAvailable
    ? `Müsait (${book.availableCopies}/${book.totalCopies})`
    : `Tükendi (0/${book.totalCopies})`;
  const availabilityBadge = createEl(
    "span",
    `badge ${book.isAvailable ? "badge-success" : "badge-danger"}`,
    availabilityText
  );
  badgesRow.append(categoryBadge, availabilityBadge);

  const titleHeading = createEl("h3", "book-card-title");
  const titleLink = createEl("a", "book-card-title-link", book.title);
  titleLink.href = `book.html?id=${encodeURIComponent(book.id)}`;
  titleHeading.appendChild(titleLink);

  const authorText = createEl("p", "book-card-author", book.author);
  const metaText = createEl(
    "p",
    "book-card-meta",
    `${book.publisher} · ${book.pageCount} sayfa · ${book.language}`
  );

  body.append(badgesRow, titleHeading, authorText, metaText);

  const footer = createEl("div", "book-card-footer");
  const detailBtn = createEl("a", "btn btn-primary btn-block", "Künyeyi İncele");
  detailBtn.href = `book.html?id=${encodeURIComponent(book.id)}`;
  footer.appendChild(detailBtn);

  article.append(cover, body, footer);
  return article;
}

function renderCatalog(elements) {
  const visibleBooks = filterAndSortBooks(state.books, state);

  if (visibleBooks.length === 0) {
    elements.bookGrid.replaceChildren();
    elements.emptyState.hidden = false;
  } else {
    elements.emptyState.hidden = true;
    const cards = visibleBooks.map(createBookCard);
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
