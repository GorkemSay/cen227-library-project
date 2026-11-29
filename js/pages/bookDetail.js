/**
 * Page controller for book.html (Book Details).
 * Reads the ?id= URL query parameter, displays full bibliographic details
 * with the verified book cover, handles missing/invalid IDs gracefully without
 * exposing technical URL details, and routes available books to membership.html?bookId=...
 */
import { initializeLibraryService, getBookById } from "../libraryService.js";
import {
  createEl,
  createBookCoverFrame,
  createAvailabilityIndicator,
  renderStorageWarnings,
} from "../ui/components.js";
import { getQueryParam } from "../utils.js";

function createMetaRow(label, value) {
  const item = createEl("div", "book-meta-item");
  item.append(
    createEl("dt", "book-meta-label", label),
    createEl("dd", "book-meta-value", String(value))
  );
  return item;
}

function showBookError(elements, bookId) {
  elements.container.hidden = true;
  elements.container.replaceChildren();
  elements.errorState.hidden = false;

  if (!bookId || !bookId.trim()) {
    elements.errorTitle.textContent = "Henüz bir kitap seçilmedi";
    elements.errorMessage.textContent =
      "Kitap künyesini görüntülemek için katalogdan bir kitap seçin.";
  } else {
    elements.errorTitle.textContent = "Kitap bulunamadı";
    elements.errorMessage.textContent =
      "Seçilen kitap kütüphane koleksiyonunda bulunamadı. Lütfen katalogdan geçerli bir kitap seçin.";
  }
}

function renderBookDetail(elements, book) {
  elements.errorState.hidden = true;
  elements.container.hidden = false;
  document.title = `${book.title} | Kütüphane Yönetim Sistemi`;

  const layout = createEl("div", "book-detail-layout");

  const coverFrame = createBookCoverFrame(book, {
    frameClass: "book-cover-frame book-detail-cover-frame",
    lazy: false,
    highPriority: true,
  });

  const info = createEl("div", "book-detail-info");

  const badges = createEl("div", "book-detail-badges");
  badges.append(
    createEl("span", "badge badge-neutral", book.category),
    createAvailabilityIndicator(book, true)
  );

  const titleEl = createEl("h2", "book-detail-title", book.title);
  const authorEl = createEl("p", "book-detail-author", `Yazar: ${book.author}`);
  const descEl = createEl("p", "book-detail-description", book.description);

  const metaList = createEl("dl", "book-meta-list");
  metaList.append(
    createMetaRow("Kitap Adı", book.title),
    createMetaRow("Yazar", book.author),
    createMetaRow("ISBN", book.isbn),
    createMetaRow("Yayınevi", book.publisher),
    createMetaRow("Yayın Yılı", book.publicationYear),
    createMetaRow("Kategori", book.category),
    createMetaRow("Sayfa Sayısı", `${book.pageCount} sayfa`),
    createMetaRow("Dil", book.language),
    createMetaRow("Toplam Nüsha", `${book.totalCopies} adet`),
    createMetaRow("Müsait Nüsha", `${book.availableCopies} adet`)
  );

  const actions = createEl("div", "book-detail-actions");
  if (book.isAvailable) {
    const borrowLink = createEl("a", "btn btn-primary", "Ödünç Al");
    borrowLink.href = `membership.html?bookId=${encodeURIComponent(book.id)}`;
    actions.appendChild(borrowLink);
  } else {
    const disabledBtn = createEl("button", "btn btn-disabled", "Ödünç Alınamaz (Stok Yok)");
    disabledBtn.type = "button";
    disabledBtn.disabled = true;
    disabledBtn.setAttribute("aria-disabled", "true");
    actions.appendChild(disabledBtn);
  }

  const backBtn = createEl("a", "btn btn-secondary", "Kataloğa dön");
  backBtn.href = "index.html";
  actions.appendChild(backBtn);

  info.append(badges, titleEl, authorEl, descEl, metaList);

  if (!book.isAvailable) {
    info.appendChild(
      createEl(
        "p",
        "availability-note",
        "Bu kitabın tüm nüshaları şu anda ödünçtedir. Kitap iade edildiğinde tekrar ödünç alınabilir."
      )
    );
  }

  info.appendChild(actions);
  layout.append(coverFrame, info);
  elements.container.replaceChildren(layout);
}

document.addEventListener("DOMContentLoaded", () => {
  const initState = initializeLibraryService();
  renderStorageWarnings(initState.warnings);

  const elements = {
    container: document.getElementById("book-detail-container"),
    errorState: document.getElementById("book-error-state"),
    errorTitle: document.getElementById("book-error-title"),
    errorMessage: document.getElementById("book-error-message"),
  };

  const bookId = getQueryParam("id");
  const book = getBookById(bookId);

  if (!book) {
    showBookError(elements, bookId);
    return;
  }

  renderBookDetail(elements, book);
});
