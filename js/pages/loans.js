/**
 * Page controller for loans.html (Phase 9).
 * Renders the loan records table with real-time derived statuses (Active, Overdue,
 * Returned), summary counters, status filtering, date sorting, and one-click returns.
 */
import {
  initializeLibraryService,
  getLoansWithDetails,
  getBooksWithAvailability,
  returnLoan,
} from "../libraryService.js";
import { createEl, formatDisplayDate } from "../utils.js";

const state = {
  statusFilter: "all",
  sortBy: "borrowed-desc",
};

const rowCache = new Map();

const STATUS_META = {
  Active: { label: "Aktif", badgeClass: "badge-warning" },
  Overdue: { label: "Gecikmiş", badgeClass: "badge-danger" },
  Returned: { label: "İade Edildi", badgeClass: "badge-success" },
};

function getStatusMeta(status) {
  return STATUS_META[status] || STATUS_META.Active;
}

function showFeedback(feedbackEl, type, message, actionLink = null) {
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

function renderLoansSummary(container, loans) {
  if (!container) {
    return;
  }

  const totalCount = loans.length;
  let activeCount = 0;
  let overdueCount = 0;
  let returnedCount = 0;

  for (const loan of loans) {
    if (loan.status === "Active") {
      activeCount += 1;
    } else if (loan.status === "Overdue") {
      overdueCount += 1;
    } else if (loan.status === "Returned") {
      returnedCount += 1;
    }
  }

  const stats = [
    { label: "Toplam", value: String(totalCount) },
    { label: "Aktif", value: String(activeCount) },
    { label: "Gecikmiş", value: String(overdueCount) },
    { label: "İade Edildi", value: String(returnedCount) },
  ];

  const pills = stats.map((item) => {
    const pill = createEl("div", "stat-pill");
    pill.append(
      createEl("span", "stat-pill-value", item.value),
      createEl("span", "stat-pill-label", item.label)
    );
    return pill;
  });

  container.replaceChildren(...pills);
}

function compareLoanIdsDesc(a, b) {
  return String(b.id).localeCompare(String(a.id), undefined, { numeric: true });
}

function compareLoanIdsAsc(a, b) {
  return String(a.id).localeCompare(String(b.id), undefined, { numeric: true });
}

function filterAndSortLoans(loans, { statusFilter, sortBy }) {
  const filtered = loans.filter(
    (loan) => statusFilter === "all" || loan.status === statusFilter
  );

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sortBy) {
      case "borrowed-asc":
        return (
          String(a.borrowedAt || "").localeCompare(String(b.borrowedAt || "")) ||
          compareLoanIdsAsc(a, b)
        );
      case "due-asc":
        return (
          String(a.dueDate || "").localeCompare(String(b.dueDate || "")) ||
          compareLoanIdsAsc(a, b)
        );
      case "due-desc":
        return (
          String(b.dueDate || "").localeCompare(String(a.dueDate || "")) ||
          compareLoanIdsDesc(a, b)
        );
      case "borrowed-desc":
      default:
        return (
          String(b.borrowedAt || "").localeCompare(String(a.borrowedAt || "")) ||
          compareLoanIdsDesc(a, b)
        );
    }
  });

  return sorted;
}

function buildLoanSignature(loan, hasValidBook) {
  return [
    loan.id,
    loan.status,
    loan.returnedAt || "",
    loan.borrowedAt || "",
    loan.dueDate || "",
    loan.memberId || "",
    loan.memberName || "",
    loan.bookId || "",
    loan.bookTitle || "",
    hasValidBook ? "1" : "0",
  ].join("|");
}

function createLoanRow(loan, hasValidBook, onReturnClick) {
  const tr = createEl("tr");
  tr.dataset.loanId = loan.id;

  // Column 1: Kayıt Numarası (semantic row header for accessibility & stacked mobile card title)
  const idHeader = createEl("th");
  idHeader.scope = "row";
  idHeader.className = "loan-id-cell";
  idHeader.appendChild(createEl("span", "table-id-code", loan.id));

  // Column 2: Üye Numarası (+ member name subtext)
  const memberCell = createEl("td", "loan-member-cell");
  const memberStack = createEl("div", "table-cell-stack");
  memberStack.append(
    createEl("span", "table-id-code", loan.memberId),
    createEl("span", "table-subtext", loan.memberName)
  );
  memberCell.appendChild(memberStack);

  // Column 3: Kitap Adı (linked when book exists, muted text if deleted/missing)
  const bookCell = createEl("td", "loan-book-cell");
  const bookStack = createEl("div", "table-cell-stack");
  if (hasValidBook) {
    const bookLink = createEl("a", "table-book-link", loan.bookTitle);
    bookLink.href = `book.html?id=${encodeURIComponent(loan.bookId)}`;
    bookStack.appendChild(bookLink);
  } else {
    bookStack.appendChild(createEl("span", "table-book-missing", loan.bookTitle));
  }
  if (loan.bookAuthor && loan.bookAuthor !== "—") {
    bookStack.appendChild(createEl("span", "table-subtext", loan.bookAuthor));
  }
  bookCell.appendChild(bookStack);

  // Column 4: Ödünç Tarihi
  const borrowDateCell = createEl("td", "loan-date-cell", formatDisplayDate(loan.borrowedAt));

  // Column 5: Son İade Tarihi
  const dueDateCell = createEl("td", "loan-date-cell", formatDisplayDate(loan.dueDate));

  // Column 6: Durum (dot + semantic text badge, optional return date subtext)
  const statusCell = createEl("td", "loan-status-cell");
  const statusStack = createEl("div", "table-cell-stack");
  const statusMeta = getStatusMeta(loan.status);
  const badge = createEl("span", `badge ${statusMeta.badgeClass}`);
  const dot = createEl("span", "status-dot");
  dot.setAttribute("aria-hidden", "true");
  badge.append(dot, createEl("span", "", statusMeta.label));
  statusStack.appendChild(badge);
  if (loan.status === "Returned" && loan.returnedAt) {
    statusStack.appendChild(
      createEl("span", "table-subtext", `İade: ${formatDisplayDate(loan.returnedAt)}`)
    );
  }
  statusCell.appendChild(statusStack);

  // Column 7: İşlemler
  const actionCell = createEl("td", "loan-actions-cell");
  if (loan.status === "Returned") {
    actionCell.appendChild(createEl("span", "loan-returned-label", "İade tamamlandı"));
  } else {
    const returnBtn = createEl("button", "btn btn-primary btn-sm loan-return-btn", "İade Al");
    returnBtn.type = "button";
    returnBtn.setAttribute("aria-label", `İade Al — ${loan.bookTitle} (${loan.id})`);
    returnBtn.addEventListener("click", () => onReturnClick(loan.id));
    actionCell.appendChild(returnBtn);
  }

  tr.append(
    idHeader,
    memberCell,
    bookCell,
    borrowDateCell,
    dueDateCell,
    statusCell,
    actionCell
  );
  return tr;
}

function reorderRows(tbody, orderedRows) {
  const orderedSet = new Set(orderedRows);
  for (const child of Array.from(tbody.children || [])) {
    if (!orderedSet.has(child) && typeof child.remove === "function") {
      child.remove();
    }
  }

  const canUseMoveBefore =
    typeof Element !== "undefined" &&
    Object.hasOwn(Element.prototype, "moveBefore") &&
    typeof tbody.moveBefore === "function";

  const move = canUseMoveBefore
    ? (node) => {
        if (node.parentNode === tbody) {
          tbody.moveBefore(node, null);
        } else {
          tbody.append(node);
        }
      }
    : (node) => tbody.append(node);

  for (const row of orderedRows) {
    move(row);
  }
}

function updateEmptyStateMessage(emptyStateEl, hasAnyLoans) {
  if (!emptyStateEl) {
    return;
  }
  const heading = emptyStateEl.querySelector("h3");
  const desc = emptyStateEl.querySelector("p");

  if (!heading || !desc) {
    return;
  }

  if (hasAnyLoans) {
    heading.textContent = "Seçilen filtreye uygun kayıt yok";
    desc.textContent =
      "Farklı bir kayıt durumu seçerek diğer ödünç işlemlerini görüntüleyebilirsiniz.";
  } else {
    heading.textContent = "Henüz ödünç kaydı yok";
    desc.textContent = "Ödünç aldığınız kitaplar burada listelenir.";
  }
}

function handleReturnLoan(loanId, elements) {
  const result = returnLoan(loanId);
  if (!result.ok) {
    showFeedback(
      elements.feedback,
      "error",
      result.error || "İade işlemi tamamlanamadı."
    );
    return;
  }

  renderLoansView(elements, false);

  showFeedback(
    elements.feedback,
    "success",
    `${loanId} numaralı ödünç kaydı iade alındı. Kitabın müsait nüsha sayısı güncellendi.`,
    { label: "Kataloğu İncele →", href: "index.html" }
  );

  if (elements.feedback) {
    elements.feedback.tabIndex = -1;
    elements.feedback.focus?.();
  }
}

function renderLoansView(elements, announceChange = false) {
  const allLoans = getLoansWithDetails();
  renderLoansSummary(elements.summaryBar, allLoans);

  const visibleLoans = filterAndSortLoans(allLoans, state);

  if (visibleLoans.length === 0) {
    if (elements.tableBody) {
      elements.tableBody.replaceChildren();
    }
    updateEmptyStateMessage(elements.emptyState, allLoans.length > 0);
    if (elements.emptyState) {
      elements.emptyState.hidden = false;
    }
  } else {
    if (elements.emptyState) {
      elements.emptyState.hidden = true;
    }
    const existingBookIds = new Set(getBooksWithAvailability().map((book) => book.id));
    const orderedRows = visibleLoans.map((loan) => {
      const hasValidBook = existingBookIds.has(loan.bookId);
      const signature = buildLoanSignature(loan, hasValidBook);
      const cached = rowCache.get(loan.id);

      if (cached && cached.signature === signature) {
        return cached.tr;
      }

      const tr = createLoanRow(loan, hasValidBook, (targetLoanId) =>
        handleReturnLoan(targetLoanId, elements)
      );
      rowCache.set(loan.id, { signature, tr });
      return tr;
    });

    if (elements.tableBody) {
      reorderRows(elements.tableBody, orderedRows);
    }
  }

  if (announceChange && elements.resultsStatus) {
    elements.resultsStatus.textContent =
      visibleLoans.length > 0
        ? `${visibleLoans.length} ödünç kaydı listeleniyor.`
        : "Seçilen filtreye uygun ödünç kaydı bulunamadı.";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initializeLibraryService();
  rowCache.clear();

  const elements = {
    summaryBar: document.getElementById("loans-summary"),
    statusFilter: document.getElementById("loan-status-filter"),
    sortSelect: document.getElementById("loan-sort-select"),
    resultsStatus: document.getElementById("loans-results-status"),
    feedback: document.getElementById("loans-feedback"),
    tableBody: document.getElementById("loans-table-body"),
    emptyState: document.getElementById("loans-empty-state"),
  };

  state.statusFilter = elements.statusFilter?.value || "all";
  state.sortBy = elements.sortSelect?.value || "borrowed-desc";

  renderLoansView(elements, false);

  elements.statusFilter?.addEventListener("change", (event) => {
    state.statusFilter = event.target.value;
    renderLoansView(elements, true);
  });

  elements.sortSelect?.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderLoansView(elements, true);
  });
});
