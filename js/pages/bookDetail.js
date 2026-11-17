/**
 * Page controller for book.html (Book Details).
 * Reads the ?id= URL query parameter, displays full bibliographic details
 * and live availability, handles missing/invalid IDs gracefully, and routes
 * available books to membership.html?bookId=...
 */
import { initializeLibraryService, getBookById } from "../libraryService.js";
import { getQueryParam } from "../utils.js";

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
  if (words.length === 0) return "KT";
  if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase("tr-TR");
  return (words[0][0] + words[1][0]).toLocaleUpperCase("tr-TR");
}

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
    elements.errorTitle.textContent = "Kitap Seçilmedi";
    elements.errorMessage.textContent =
      "Kitap künyesini görüntülemek için katalogdan bir kitap seçin (URL üzerinde ?id=... parametresi gereklidir).";
  } else {
    elements.errorTitle.textContent = "Kitap Bulunamadı";
    elements.errorMessage.textContent =
      `"${bookId.trim()}" kimliğine sahip bir kitap kütüphane koleksiyonunda bulunamadı.`;
  }
}

function renderBookDetail(elements, book) {
  elements.errorState.hidden = true;
  elements.container.hidden = false;
  document.title = `${book.title} | Kütüphane Yönetim Sistemi`;

  const layout = createEl("div", "book-detail-layout");

  // Left visual cover block
  const cover = createEl("div", "book-detail-cover");
  cover.setAttribute("aria-hidden", "true");
  cover.append(
    createEl("span", "book-cover-category", book.category),
    createEl("span", "book-cover-monogram", getBookInitials(book.title)),
    createEl("span", "book-cover-year", `${book.publicationYear} · ${book.language}`)
  );

  // Right bibliographic content block
  const info = createEl("div", "book-detail-info");

  const badges = createEl("div", "book-detail-badges");
  badges.append(
    createEl("span", "badge badge-neutral", book.category),
    createEl(
      "span",
      `badge ${book.isAvailable ? "badge-success" : "badge-danger"}`,
      book.isAvailable
        ? `Müsait (${book.availableCopies}/${book.totalCopies} Nüsha)`
        : `Müsait Değil (0/${book.totalCopies} Nüsha)`
    )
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
    const borrowLink = createEl("a", "btn btn-accent", "Ödünç Al");
    borrowLink.href = `membership.html?bookId=${encodeURIComponent(book.id)}`;
    actions.appendChild(borrowLink);
  } else {
    const disabledBtn = createEl("button", "btn btn-disabled", "Ödünç Alınamaz (Stok Yok)");
    disabledBtn.type = "button";
    disabledBtn.disabled = true;
    disabledBtn.setAttribute("aria-disabled", "true");
    actions.appendChild(disabledBtn);
  }

  const backBtn = createEl("a", "btn btn-secondary", "Kataloğa Dön");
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
  layout.append(cover, info);
  elements.container.replaceChildren(layout);
}

document.addEventListener("DOMContentLoaded", () => {
  initializeLibraryService();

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
