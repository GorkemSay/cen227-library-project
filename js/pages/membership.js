/**
 * Page controller for membership.html (Phase 7: Membership Registration).
 * Handles HTML5 + JavaScript field validation, duplicate email prevention,
 * member ID generation feedback, and registered member directory selection.
 * Phase 8 will extend this controller with the book borrowing workflow.
 */
import {
  initializeLibraryService,
  getMembers,
  registerMember,
} from "../libraryService.js";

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

function setFieldError(inputEl, errorEl, message = "") {
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl) {
    inputEl.classList.toggle("is-invalid", Boolean(message));
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
}

function showFeedback(feedbackEl, type, message) {
  if (!feedbackEl) {
    return;
  }
  feedbackEl.className = `form-feedback ${
    type === "success" ? "feedback-success" : "feedback-error"
  }`;
  feedbackEl.textContent = message;
  feedbackEl.hidden = false;
}

function hideFeedback(feedbackEl) {
  if (!feedbackEl) {
    return;
  }
  feedbackEl.hidden = true;
  feedbackEl.textContent = "";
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
    selectBtn.setAttribute("aria-label", `${member.fullName} (${member.id}) üyesini seç`);
    selectBtn.addEventListener("click", () => {
      if (elements.borrowMemberId) {
        elements.borrowMemberId.value = member.id;
        setFieldError(elements.borrowMemberId, elements.borrowMemberError, "");
        elements.borrowBookSelect?.focus();
      }
    });

    item.append(info, selectBtn);
    return item;
  });

  container.replaceChildren(...cards);
}

function handleMembershipSubmit(event, elements) {
  event.preventDefault();
  hideFeedback(elements.membershipFeedback);

  const nameInput = elements.memberName;
  const emailInput = elements.memberEmail;

  // 1. Check native HTML5 constraints first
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

  // 2. Delegate domain validation, duplicate email prevention, and storage to service layer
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

  // 3. Success: reset registration form, populate borrow member ID, refresh directory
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
    borrowMemberId: document.getElementById("borrow-member-id"),
    borrowMemberError: document.getElementById("borrow-member-error"),
    borrowBookSelect: document.getElementById("borrow-book-select"),
  };

  renderMembersDirectory(elements);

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
});
