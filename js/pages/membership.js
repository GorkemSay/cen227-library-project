/**
 * Page controller for membership.html (Phases 7 & 8).
 * - Phase 7: Membership registration with HTML5 + JS validation, duplicate email
 *   prevention, and interactive registered member directory.
 * - Phase 8: Book borrowing workflow with ?bookId= URL pre-selection, default
 *   loan period (from LIBRARY_CONFIG), live availability list, and rule enforcement.
 */
import {
  LIBRARY_CONFIG,
  initializeLibraryService,
  getBooksWithAvailability,
  getBookById,
  getMembers,
  registerMember,
  borrowBook,
} from "../libraryService.js";
import {
  createEl,
  showFeedback,
  hideFeedback,
  renderStorageWarnings,
} from "../ui/components.js";
import {
  getQueryParam,
  getTodayISODate,
  addDaysToISODate,
  isValidISODate,
} from "../utils.js";

// --- Form Field Helpers ---

function setFieldError(inputEl, errorEl, message = "") {
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl) {
    inputEl.classList.toggle("is-invalid", Boolean(message));
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
}

function applyFieldErrors(fieldBindings, errors = {}) {
  for (const { key, input, error } of fieldBindings) {
    setFieldError(input, error, errors[key] || "");
  }
}

function focusFirstError(fieldBindings, errors = {}) {
  for (const { key, input } of fieldBindings) {
    if (errors[key]) {
      input?.focus();
      return;
    }
  }
}

function getHtml5ConstraintError(inputEl, fieldLabel) {
  if (!inputEl || !inputEl.validity) {
    return "";
  }
  if (inputEl.validity.valueMissing) {
    return `${fieldLabel} alanı zorunludur.`;
  }
  if (inputEl.validity.tooShort) {
    return `${fieldLabel} en az ${inputEl.minLength} karakter olmalıdır.`;
  }
  if (inputEl.validity.typeMismatch && inputEl.type === "email") {
    return "Lütfen geçerli bir e-posta adresi girin (örn. ad@alan.com).";
  }
  return "";
}

// --- Membership Registration & Directory ---

function renderMembersDirectory(elements) {
  const container = elements.membersList;
  if (!container) {
    return;
  }

  const members = getMembers();
  if (members.length === 0) {
    container.replaceChildren(
      createEl("p", "directory-empty", "Henüz kayıtlı kütüphane üyesi bulunmuyor.")
    );
    return;
  }

  const cards = members.map((member) => {
    const item = createEl("div", "member-item");

    const info = createEl("div", "member-item-info");
    const nameRow = createEl("div", "member-item-header");
    nameRow.append(createEl("span", "member-id-badge", member.id));
    nameRow.append(createEl("strong", "member-item-name", member.fullName));

    const emailEl = createEl("span", "member-item-email", member.email);
    info.append(nameRow, emailEl);

    const selectBtn = createEl("button", "btn btn-secondary btn-sm", "Seç");
    selectBtn.type = "button";
    selectBtn.setAttribute("aria-label", `Seç — ${member.fullName} (${member.id})`);
    selectBtn.addEventListener("click", () => {
      if (elements.borrowMemberId) {
        elements.borrowMemberId.value = member.id;
        setFieldError(elements.borrowMemberId, elements.borrowMemberError, "");
        hideFeedback(elements.borrowFeedback);
        elements.borrowBookSelect?.focus();
      }
    });

    item.append(info, selectBtn);
    return item;
  });

  container.replaceChildren(...cards);
}

function handleMembershipSubmit(event, elements, fieldBindings) {
  event.preventDefault();
  hideFeedback(elements.membershipFeedback);

  const nameInput = elements.memberName;
  const emailInput = elements.memberEmail;

  const html5Errors = {
    fullName: !nameInput.value.trim()
      ? "Ad soyad alanı zorunludur."
      : getHtml5ConstraintError(nameInput, "Ad soyad"),
    email: !emailInput.value.trim()
      ? "E-posta adresi zorunludur."
      : getHtml5ConstraintError(emailInput, "E-posta adresi"),
  };

  if (html5Errors.fullName || html5Errors.email) {
    applyFieldErrors(fieldBindings, html5Errors);
    showFeedback(
      elements.membershipFeedback,
      "error",
      "Lütfen üyelik formundaki eksik veya geçersiz alanları düzeltin."
    );
    focusFirstError(fieldBindings, html5Errors);
    return;
  }

  const result = registerMember({
    fullName: nameInput.value,
    email: emailInput.value,
  });

  if (!result.ok) {
    const serverErrors = result.fieldErrors || {};
    applyFieldErrors(fieldBindings, serverErrors);
    showFeedback(
      elements.membershipFeedback,
      "error",
      result.error || "Üyelik oluşturulamadı."
    );
    focusFirstError(fieldBindings, serverErrors);
    return;
  }

  applyFieldErrors(fieldBindings, {});
  elements.membershipForm.reset();

  if (elements.borrowMemberId) {
    elements.borrowMemberId.value = result.member.id;
    setFieldError(elements.borrowMemberId, elements.borrowMemberError, "");
  }

  renderMembersDirectory(elements);
  showFeedback(
    elements.membershipFeedback,
    "success",
    `Üyelik başarıyla oluşturuldu! Üye numaranız: ${result.member.id}. Ödünç alma formuna otomatik aktarıldı.`
  );
}

// --- Book Borrowing Workflow ---

function populateBorrowBookSelect(selectEl, preselectedBookId = "") {
  if (!selectEl) {
    return;
  }

  const books = getBooksWithAvailability();
  const defaultOption = createEl("option", "", "-- Bir kitap seçin --");
  defaultOption.value = "";

  const bookOptions = books.map((book) => {
    const label = book.isAvailable
      ? `${book.title} — (${book.availableCopies}/${book.totalCopies} Müsait)`
      : `${book.title} — (Müsait Değil: 0/${book.totalCopies})`;
    const option = createEl("option", "", label);
    option.value = book.id;
    if (!book.isAvailable) {
      option.disabled = true;
    }
    return option;
  });

  selectEl.replaceChildren(defaultOption, ...bookOptions);

  if (preselectedBookId) {
    const targetBook = books.find((item) => item.id === preselectedBookId);
    if (targetBook && targetBook.isAvailable) {
      selectEl.value = targetBook.id;
    }
  }
}

function applyPreselectedBookFromUrl(elements) {
  const bookIdParam = getQueryParam("bookId");
  populateBorrowBookSelect(elements.borrowBookSelect, bookIdParam || "");

  if (!bookIdParam) {
    return;
  }

  const targetBook = getBookById(bookIdParam);
  if (!targetBook) {
    showFeedback(
      elements.borrowFeedback,
      "error",
      "Ödünç alınmak istenen kitap koleksiyonda bulunamadı. Lütfen listeden geçerli bir kitap seçin."
    );
    return;
  }

  if (!targetBook.isAvailable) {
    showFeedback(
      elements.borrowFeedback,
      "error",
      `"${targetBook.title}" kitabının şu anda müsait nüshası bulunmadığı için seçilemedi.`
    );
  }
}

function setDefaultBorrowDates(borrowDateEl, dueDateEl) {
  const today = getTodayISODate();
  const defaultDue = addDaysToISODate(today, LIBRARY_CONFIG.DEFAULT_LOAN_DAYS);
  if (borrowDateEl) {
    borrowDateEl.value = today;
  }
  if (dueDateEl) {
    dueDateEl.min = today;
    dueDateEl.value = defaultDue;
  }
}

function handleBorrowSubmit(event, elements, fieldBindings) {
  event.preventDefault();
  hideFeedback(elements.borrowFeedback);

  const memberInput = elements.borrowMemberId;
  const bookSelect = elements.borrowBookSelect;
  const borrowDateInput = elements.borrowDate;
  const dueDateInput = elements.dueDate;

  const clientErrors = {
    memberId: !memberInput.value.trim() ? "Üye numarası zorunludur." : "",
    bookId: !bookSelect.value ? "Lütfen ödünç alınacak kitabı seçin." : "",
    borrowedAt: !isValidISODate(borrowDateInput.value)
      ? "Geçerli bir ödünç alma tarihi seçin."
      : "",
    dueDate: !isValidISODate(dueDateInput.value)
      ? "Geçerli bir planlanan iade tarihi seçin."
      : isValidISODate(borrowDateInput.value) && dueDateInput.value < borrowDateInput.value
        ? "Planlanan iade tarihi ödünç alma tarihinden önce olamaz."
        : "",
  };

  if (Object.values(clientErrors).some(Boolean)) {
    applyFieldErrors(fieldBindings, clientErrors);
    showFeedback(
      elements.borrowFeedback,
      "error",
      "Lütfen ödünç alma formundaki eksik veya hatalı alanları düzeltin."
    );
    focusFirstError(fieldBindings, clientErrors);
    return;
  }

  const result = borrowBook({
    memberId: memberInput.value,
    bookId: bookSelect.value,
    borrowedAt: borrowDateInput.value,
    dueDate: dueDateInput.value,
  });

  if (!result.ok) {
    const serverErrors = result.fieldErrors || {};
    applyFieldErrors(fieldBindings, serverErrors);
    showFeedback(
      elements.borrowFeedback,
      "error",
      result.error || "Ödünç alma işlemi tamamlanamadı."
    );
    focusFirstError(fieldBindings, serverErrors);
    return;
  }

  applyFieldErrors(fieldBindings, {});
  elements.borrowForm.reset();
  setDefaultBorrowDates(borrowDateInput, dueDateInput);
  populateBorrowBookSelect(bookSelect);

  showFeedback(
    elements.borrowFeedback,
    "success",
    `Ödünç alma işlemi tamamlandı! Kayıt Numarası: ${result.loan.id}.`,
    { label: "Ödünç Kayıtlarını Görüntüle →", href: "loans.html" }
  );
}

// --- Page Initialization ---

document.addEventListener("DOMContentLoaded", () => {
  const initState = initializeLibraryService();
  renderStorageWarnings(initState.warnings);

  const elements = {
    membershipForm: document.getElementById("membership-form"),
    memberName: document.getElementById("member-name"),
    memberNameError: document.getElementById("member-name-error"),
    memberEmail: document.getElementById("member-email"),
    memberEmailError: document.getElementById("member-email-error"),
    membershipFeedback: document.getElementById("membership-feedback"),
    membersList: document.getElementById("members-list-container"),

    borrowForm: document.getElementById("borrow-form"),
    borrowMemberId: document.getElementById("borrow-member-id"),
    borrowMemberError: document.getElementById("borrow-member-error"),
    borrowBookSelect: document.getElementById("borrow-book-select"),
    borrowBookError: document.getElementById("borrow-book-error"),
    borrowDate: document.getElementById("borrow-date"),
    borrowDateError: document.getElementById("borrow-date-error"),
    dueDate: document.getElementById("due-date"),
    dueDateError: document.getElementById("due-date-error"),
    borrowFeedback: document.getElementById("borrow-feedback"),
  };

  const membershipBindings = [
    { key: "fullName", input: elements.memberName, error: elements.memberNameError },
    { key: "email", input: elements.memberEmail, error: elements.memberEmailError },
  ];

  const borrowBindings = [
    { key: "memberId", input: elements.borrowMemberId, error: elements.borrowMemberError },
    { key: "bookId", input: elements.borrowBookSelect, error: elements.borrowBookError },
    { key: "borrowedAt", input: elements.borrowDate, error: elements.borrowDateError },
    { key: "dueDate", input: elements.dueDate, error: elements.dueDateError },
  ];

  renderMembersDirectory(elements);
  setDefaultBorrowDates(elements.borrowDate, elements.dueDate);
  applyPreselectedBookFromUrl(elements);

  elements.memberName?.addEventListener("input", () => {
    setFieldError(elements.memberName, elements.memberNameError, "");
    hideFeedback(elements.membershipFeedback);
  });

  elements.memberEmail?.addEventListener("input", () => {
    setFieldError(elements.memberEmail, elements.memberEmailError, "");
    hideFeedback(elements.membershipFeedback);
  });

  elements.membershipForm?.addEventListener("submit", (event) => {
    handleMembershipSubmit(event, elements, membershipBindings);
  });

  elements.borrowMemberId?.addEventListener("input", () => {
    setFieldError(elements.borrowMemberId, elements.borrowMemberError, "");
    hideFeedback(elements.borrowFeedback);
  });

  elements.borrowBookSelect?.addEventListener("change", () => {
    setFieldError(elements.borrowBookSelect, elements.borrowBookError, "");
    hideFeedback(elements.borrowFeedback);
  });

  elements.borrowDate?.addEventListener("change", () => {
    setFieldError(elements.borrowDate, elements.borrowDateError, "");
    hideFeedback(elements.borrowFeedback);
    if (isValidISODate(elements.borrowDate.value) && elements.dueDate) {
      elements.dueDate.min = elements.borrowDate.value;
      elements.dueDate.value = addDaysToISODate(
        elements.borrowDate.value,
        LIBRARY_CONFIG.DEFAULT_LOAN_DAYS
      );
      setFieldError(elements.dueDate, elements.dueDateError, "");
    }
  });

  elements.dueDate?.addEventListener("change", () => {
    setFieldError(elements.dueDate, elements.dueDateError, "");
    hideFeedback(elements.borrowFeedback);
  });

  elements.borrowForm?.addEventListener("submit", (event) => {
    handleBorrowSubmit(event, elements, borrowBindings);
  });
});
