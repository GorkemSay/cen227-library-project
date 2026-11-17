/**
 * Page controller for membership.html (Phases 7 & 8).
 * - Phase 7: Membership registration with HTML5 + JS validation, duplicate email
 *   prevention, and interactive registered member directory.
 * - Phase 8: Book borrowing workflow with ?bookId= URL pre-selection, default
 *   14-day loan period, live availability list, and business rule enforcement.
 */
import {
  initializeLibraryService,
  getBooksWithAvailability,
  getBookById,
  getMembers,
  registerMember,
  borrowBook,
} from "../libraryService.js";
import {
  createEl,
  getQueryParam,
  getTodayISODate,
  addDaysToISODate,
  isValidISODate,
} from "../utils.js";

function setFieldError(inputEl, errorEl, message = "") {
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl) {
    inputEl.classList.toggle("is-invalid", Boolean(message));
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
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

function hideFeedback(feedbackEl) {
  if (!feedbackEl) {
    return;
  }
  feedbackEl.hidden = true;
  feedbackEl.replaceChildren();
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
  const defaultDue = addDaysToISODate(today, 14);
  if (borrowDateEl) {
    borrowDateEl.value = today;
  }
  if (dueDateEl) {
    dueDateEl.min = today;
    dueDateEl.value = defaultDue;
  }
}

function handleMembershipSubmit(event, elements) {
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
    setFieldError(nameInput, elements.memberNameError, html5Errors.fullName);
    setFieldError(emailInput, elements.memberEmailError, html5Errors.email);
    showFeedback(
      elements.membershipFeedback,
      "error",
      "Lütfen üyelik formundaki eksik veya geçersiz alanları düzeltin."
    );
    (html5Errors.fullName ? nameInput : emailInput)?.focus();
    return;
  }

  const result = registerMember({
    fullName: nameInput.value,
    email: emailInput.value,
  });

  if (!result.ok) {
    const nameErr = result.fieldErrors?.fullName || "";
    const emailErr = result.fieldErrors?.email || "";
    setFieldError(nameInput, elements.memberNameError, nameErr);
    setFieldError(emailInput, elements.memberEmailError, emailErr);
    showFeedback(
      elements.membershipFeedback,
      "error",
      result.error || "Üyelik oluşturulamadı."
    );
    if (nameErr) {
      nameInput?.focus();
    } else if (emailErr) {
      emailInput?.focus();
    }
    return;
  }

  setFieldError(nameInput, elements.memberNameError, "");
  setFieldError(emailInput, elements.memberEmailError, "");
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

function handleBorrowSubmit(event, elements) {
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
    setFieldError(memberInput, elements.borrowMemberError, clientErrors.memberId);
    setFieldError(bookSelect, elements.borrowBookError, clientErrors.bookId);
    setFieldError(borrowDateInput, elements.borrowDateError, clientErrors.borrowedAt);
    setFieldError(dueDateInput, elements.dueDateError, clientErrors.dueDate);
    showFeedback(
      elements.borrowFeedback,
      "error",
      "Lütfen ödünç alma formundaki eksik veya hatalı alanları düzeltin."
    );
    if (clientErrors.memberId) memberInput?.focus();
    else if (clientErrors.bookId) bookSelect?.focus();
    else if (clientErrors.borrowedAt) borrowDateInput?.focus();
    else if (clientErrors.dueDate) dueDateInput?.focus();
    return;
  }

  const result = borrowBook({
    memberId: memberInput.value,
    bookId: bookSelect.value,
    borrowedAt: borrowDateInput.value,
    dueDate: dueDateInput.value,
  });

  if (!result.ok) {
    const errs = result.fieldErrors || {};
    setFieldError(memberInput, elements.borrowMemberError, errs.memberId || "");
    setFieldError(bookSelect, elements.borrowBookError, errs.bookId || "");
    setFieldError(borrowDateInput, elements.borrowDateError, errs.borrowedAt || "");
    setFieldError(dueDateInput, elements.dueDateError, errs.dueDate || "");
    showFeedback(
      elements.borrowFeedback,
      "error",
      result.error || "Ödünç alma işlemi tamamlanamadı."
    );
    if (errs.memberId) memberInput?.focus();
    else if (errs.bookId) bookSelect?.focus();
    else if (errs.borrowedAt) borrowDateInput?.focus();
    else if (errs.dueDate) dueDateInput?.focus();
    return;
  }

  setFieldError(memberInput, elements.borrowMemberError, "");
  setFieldError(bookSelect, elements.borrowBookError, "");
  setFieldError(borrowDateInput, elements.borrowDateError, "");
  setFieldError(dueDateInput, elements.dueDateError, "");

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

document.addEventListener("DOMContentLoaded", () => {
  initializeLibraryService();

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
    handleMembershipSubmit(event, elements);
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
      elements.dueDate.value = addDaysToISODate(elements.borrowDate.value, 14);
      setFieldError(elements.dueDate, elements.dueDateError, "");
    }
  });

  elements.dueDate?.addEventListener("change", () => {
    setFieldError(elements.dueDate, elements.dueDateError, "");
    hideFeedback(elements.borrowFeedback);
  });

  elements.borrowForm?.addEventListener("submit", (event) => {
    handleBorrowSubmit(event, elements);
  });
});
