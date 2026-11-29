/**
 * Shared DOM & UI component helpers used across all pages.
 * Keeps presentation/DOM rendering cleanly separated from pure utilities (js/utils.js).
 */
import { getBookCoverMeta } from "../data/books.js";

/**
 * Creates a DOM element with optional className and textContent.
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [textContent]
 * @returns {HTMLElement}
 */
export function createEl(tag, className = "", textContent = "") {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (textContent !== "") {
    el.textContent = textContent;
  }
  return el;
}

/**
 * Creates a neutral warm fallback placeholder showing book title and author.
 * @param {object} book
 * @returns {HTMLElement}
 */
export function createBookCoverFallback(book) {
  const fallback = createEl("div", "book-cover-fallback");
  fallback.append(
    createEl("span", "book-cover-fallback-title", book?.title || "Başlıksız Kitap"),
    createEl("span", "book-cover-fallback-author", book?.author || "Bilinmeyen Yazar")
  );
  return fallback;
}

/**
 * Renders a framed real book cover image with safe one-shot error fallback.
 * @param {object} book
 * @param {{ frameClass?: string, lazy?: boolean, highPriority?: boolean }} [options]
 * @returns {HTMLElement}
 */
export function createBookCoverFrame(book, options = {}) {
  const { frameClass = "book-cover-frame", lazy = false, highPriority = false } = options;
  const frame = createEl("div", frameClass);
  const coverMeta = getBookCoverMeta(book);

  if (!coverMeta) {
    frame.appendChild(createBookCoverFallback(book));
    return frame;
  }

  const img = document.createElement("img");
  img.className = "book-cover-img";
  img.src = coverMeta.src;
  img.alt = coverMeta.alt;
  img.width = coverMeta.width;
  img.height = coverMeta.height;
  img.decoding = "async";

  if (lazy) {
    img.loading = "lazy";
  } else if (highPriority) {
    img.setAttribute("fetchpriority", "high");
  }

  // One-shot error listener prevents infinite reload loops on broken assets
  img.addEventListener(
    "error",
    () => {
      frame.replaceChildren(createBookCoverFallback(book));
    },
    { once: true }
  );

  frame.appendChild(img);
  return frame;
}

/**
 * Renders an accessible availability indicator combining a low-saturation dot and text.
 * @param {object} book
 * @param {boolean} [verbose]
 * @returns {HTMLElement}
 */
export function createAvailabilityIndicator(book, verbose = false) {
  const isAvailable = Boolean(book?.isAvailable);
  const status = createEl(
    "span",
    `availability-status ${isAvailable ? "is-available" : "is-unavailable"}`
  );
  const dot = createEl("span", "availability-dot");
  dot.setAttribute("aria-hidden", "true");

  const label = verbose
    ? isAvailable
      ? `Müsait (${book.availableCopies}/${book.totalCopies} Nüsha)`
      : `Müsait Değil (0/${book.totalCopies} Nüsha)`
    : isAvailable
      ? `Müsait (${book.availableCopies}/${book.totalCopies})`
      : `Tükendi (0/${book.totalCopies})`;

  status.append(dot, createEl("span", "", label));
  return status;
}

/**
 * Renders summary statistic pills inside a .stats-bar container.
 * @param {HTMLElement | null} container
 * @param {Array<{ label: string, value: string }>} items
 */
export function renderStatPills(container, items = []) {
  if (!container) {
    return;
  }
  const pills = items.map((item) => {
    const pill = createEl("div", "stat-pill");
    pill.append(
      createEl("span", "stat-pill-value", String(item.value)),
      createEl("span", "stat-pill-label", item.label)
    );
    return pill;
  });
  container.replaceChildren(...pills);
}

/**
 * Displays a success or error feedback banner with an optional action link.
 * @param {HTMLElement | null} feedbackEl
 * @param {"success" | "error"} type
 * @param {string} message
 * @param {{ label: string, href: string } | null} [actionLink]
 */
export function showFeedback(feedbackEl, type, message, actionLink = null) {
  if (!feedbackEl) {
    return;
  }
  feedbackEl.className = `form-feedback ${
    type === "success" ? "feedback-success" : "feedback-error"
  }`;

  const nodes = [document.createTextNode(message)];
  if (actionLink) {
    const linkEl = createEl("a", "feedback-link", actionLink.label);
    linkEl.href = actionLink.href;
    nodes.push(document.createTextNode(" "), linkEl);
  }

  feedbackEl.replaceChildren(...nodes);
  feedbackEl.hidden = false;
}

/**
 * Hides and clears a feedback banner.
 * @param {HTMLElement | null} feedbackEl
 */
export function hideFeedback(feedbackEl) {
  if (!feedbackEl) {
    return;
  }
  feedbackEl.hidden = true;
  feedbackEl.replaceChildren();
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
