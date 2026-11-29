/**
 * Central domain service layer for library business rules.
 *
 * Responsibilities:
 * - Derived book availability (totalCopies - active loans)
 * - Derived loan status (Active, Overdue, Returned)
 * - Member registration validation and duplicate email prevention
 * - Borrowing business rules (member verification, availability, no duplicate active loans)
 * - Book return handling with automatic availability recalculation
 */
import {
  ensureStorageInitialized,
  loadBooks,
  loadMembers,
  loadLoans,
  saveMembers,
  saveLoans,
} from "./storage.js";
import {
  getTodayISODate,
  isValidISODate,
  generateUniqueId,
} from "./utils.js";

export const LIBRARY_CONFIG = Object.freeze({
  DEFAULT_LOAN_DAYS: 14,
  MIN_MEMBER_NAME_LENGTH: 3,
  MEMBER_ID_PREFIX: "MEM",
  MEMBER_ID_START: 1001,
  LOAN_ID_PREFIX: "LOAN",
  LOAN_ID_START: 2001,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MEANINGFUL_NAME_PATTERN = /[a-zA-ZçğıöşüÇĞİÖŞÜ]{2,}/;
const REPEATED_CHAR_PATTERN = /^(.)\1+$/;

/**
 * Initializes storage on page load and returns any corruption warnings
 * for the UI layer to render.
 * @returns {{ ok: boolean, warnings: string[], books: Array, members: Array, loans: Array }}
 */
export function initializeLibraryService() {
  return ensureStorageInitialized();
}

/**
 * Computes derived loan status: Returned, Overdue, or Active.
 * Returned loans never retroactively become Overdue.
 * @param {{ returnedAt: string | null, dueDate: string }} loan
 * @param {string} [referenceDate]
 * @returns {"Active" | "Overdue" | "Returned"}
 */
export function getLoanStatus(loan, referenceDate = getTodayISODate()) {
  if (!loan) {
    return "Active";
  }
  if (loan.returnedAt) {
    return "Returned";
  }
  if (loan.dueDate && loan.dueDate < referenceDate) {
    return "Overdue";
  }
  return "Active";
}

function countActiveLoansForBook(bookId, loans) {
  let count = 0;
  for (const loan of loans) {
    if (loan.bookId === bookId && !loan.returnedAt) {
      count += 1;
    }
  }
  return count;
}

function enrichBookWithAvailability(book, loans) {
  const activeLoansCount = countActiveLoansForBook(book.id, loans);
  const availableCopies = Math.max(0, Number(book.totalCopies || 0) - activeLoansCount);
  return {
    ...book,
    activeLoansCount,
    availableCopies,
    isAvailable: availableCopies > 0,
  };
}

/**
 * Returns all books with dynamically calculated availability.
 * @returns {Array}
 */
export function getBooksWithAvailability() {
  const booksResult = loadBooks();
  const loansResult = loadLoans();
  return booksResult.data.map((book) => enrichBookWithAvailability(book, loansResult.data));
}

/**
 * Returns sorted unique book categories for catalog filtering.
 * @returns {string[]}
 */
export function getBookCategories() {
  const booksResult = loadBooks();
  const categories = new Set(
    booksResult.data.map((book) => book.category).filter(Boolean)
  );
  return Array.from(categories).sort((a, b) => a.localeCompare(b, "tr"));
}

/**
 * Finds a single book by ID and attaches live availability.
 * Returns null when ID is missing or not found.
 * @param {string} bookId
 * @returns {object | null}
 */
export function getBookById(bookId) {
  if (!bookId || typeof bookId !== "string") {
    return null;
  }
  const normalizedId = bookId.trim();
  const booksResult = loadBooks();
  const book = booksResult.data.find((item) => item.id === normalizedId);
  if (!book) {
    return null;
  }
  const loansResult = loadLoans();
  return enrichBookWithAvailability(book, loansResult.data);
}

/**
 * Returns all registered members.
 * @returns {Array}
 */
export function getMembers() {
  return loadMembers().data;
}

/**
 * Pure validator for member registration input.
 * @param {{ fullName: string, email: string }} input
 * @returns {{ fullName: string, email: string, fieldErrors: object, isValid: boolean }}
 */
export function validateMemberInput(input) {
  const fullName = String(input?.fullName ?? "").trim().replace(/\s+/g, " ");
  const email = String(input?.email ?? "").trim();
  const fieldErrors = {};

  if (!fullName) {
    fieldErrors.fullName = "Ad soyad alanı zorunludur.";
  } else if (
    fullName.length < LIBRARY_CONFIG.MIN_MEMBER_NAME_LENGTH ||
    !MEANINGFUL_NAME_PATTERN.test(fullName) ||
    REPEATED_CHAR_PATTERN.test(fullName.replace(/\s+/g, ""))
  ) {
    fieldErrors.fullName = `Lütfen en az ${LIBRARY_CONFIG.MIN_MEMBER_NAME_LENGTH} karakterden oluşan geçerli bir ad soyad girin.`;
  }

  if (!email) {
    fieldErrors.email = "E-posta adresi zorunludur.";
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Lütfen geçerli bir e-posta adresi girin (örn. ad@alan.com).";
  }

  return {
    fullName,
    email,
    fieldErrors,
    isValid: Object.keys(fieldErrors).length === 0,
  };
}

/**
 * Validates and registers a new member.
 * Prevents empty/short/meaningless names and duplicate email addresses.
 * @param {{ fullName: string, email: string }} input
 * @returns {{ ok: boolean, member?: object, fieldErrors?: object, error?: string }}
 */
export function registerMember(input) {
  const { fullName, email, fieldErrors, isValid } = validateMemberInput(input);

  if (!isValid) {
    return {
      ok: false,
      fieldErrors,
      error: "Lütfen formdaki eksik veya hatalı alanları düzeltin.",
    };
  }

  const membersResult = loadMembers();
  if (!membersResult.ok) {
    return {
      ok: false,
      fieldErrors: {},
      error: membersResult.error || "Üye verileri okunamadığı için kayıt oluşturulamadı.",
    };
  }

  const normalizedEmail = email.toLowerCase();
  const duplicate = membersResult.data.find(
    (member) => String(member.email ?? "").trim().toLowerCase() === normalizedEmail
  );
  if (duplicate) {
    return {
      ok: false,
      fieldErrors: {
        email: "Bu e-posta adresiyle zaten kayıtlı bir üyelik bulunmaktadır.",
      },
      error: "Aynı e-posta adresi ile ikinci bir üyelik oluşturulamaz.",
    };
  }

  const newMember = {
    id: generateUniqueId(
      LIBRARY_CONFIG.MEMBER_ID_PREFIX,
      membersResult.data,
      LIBRARY_CONFIG.MEMBER_ID_START
    ),
    fullName,
    email,
    createdAt: new Date().toISOString(),
  };

  const saveResult = saveMembers([...membersResult.data, newMember]);
  if (!saveResult.ok) {
    return {
      ok: false,
      fieldErrors: {},
      error: saveResult.error,
    };
  }

  return {
    ok: true,
    member: newMember,
  };
}

/**
 * Pure validator for book borrowing input.
 * @param {{ memberId: string, bookId: string, borrowedAt: string, dueDate: string }} input
 * @returns {{ rawMemberId: string, bookId: string, borrowedAt: string, dueDate: string, fieldErrors: object, isValid: boolean }}
 */
export function validateBorrowInput(input) {
  const rawMemberId = String(input?.memberId ?? "").trim();
  const bookId = String(input?.bookId ?? "").trim();
  const borrowedAt = String(input?.borrowedAt ?? "").trim();
  const dueDate = String(input?.dueDate ?? "").trim();
  const fieldErrors = {};

  if (!rawMemberId) {
    fieldErrors.memberId = "Üye numarası zorunludur.";
  }
  if (!bookId) {
    fieldErrors.bookId = "Lütfen ödünç alınacak kitabı seçin.";
  }
  if (!isValidISODate(borrowedAt)) {
    fieldErrors.borrowedAt = "Geçerli bir ödünç alma tarihi seçin.";
  }
  if (!isValidISODate(dueDate)) {
    fieldErrors.dueDate = "Geçerli bir planlanan iade tarihi seçin.";
  } else if (isValidISODate(borrowedAt) && dueDate < borrowedAt) {
    fieldErrors.dueDate = "Planlanan iade tarihi ödünç alma tarihinden önce olamaz.";
  }

  return {
    rawMemberId,
    bookId,
    borrowedAt,
    dueDate,
    fieldErrors,
    isValid: Object.keys(fieldErrors).length === 0,
  };
}

/**
 * Validates and creates a new book loan record.
 * Enforces member existence, book availability, valid dates, and no duplicate active loan.
 * @param {{ memberId: string, bookId: string, borrowedAt: string, dueDate: string }} input
 * @returns {{ ok: boolean, loan?: object, fieldErrors?: object, error?: string }}
 */
export function borrowBook(input) {
  const { rawMemberId, bookId, borrowedAt, dueDate, fieldErrors, isValid } =
    validateBorrowInput(input);

  if (!isValid) {
    return {
      ok: false,
      fieldErrors,
      error: "Lütfen ödünç alma formundaki hatalı alanları düzeltin.",
    };
  }

  const booksResult = loadBooks();
  const membersResult = loadMembers();
  const loansResult = loadLoans();
  if (!booksResult.ok || !membersResult.ok || !loansResult.ok) {
    return {
      ok: false,
      fieldErrors: {},
      error:
        booksResult.error ||
        membersResult.error ||
        loansResult.error ||
        "Veri okuma hatası nedeniyle işlem gerçekleştirilemedi.",
    };
  }

  const member = membersResult.data.find(
    (item) => String(item.id ?? "").trim().toUpperCase() === rawMemberId.toUpperCase()
  );
  if (!member) {
    return {
      ok: false,
      fieldErrors: {
        memberId: "Bu üye numarasına sahip kayıtlı bir üye bulunamadı.",
      },
      error: "Ödünç işlemi için geçerli ve kayıtlı bir üye numarası gereklidir.",
    };
  }

  const rawBook = booksResult.data.find((item) => item.id === bookId);
  if (!rawBook) {
    return {
      ok: false,
      fieldErrors: {
        bookId: "Seçilen kitap sistemde bulunamadı.",
      },
      error: "Geçersiz kitap seçimi.",
    };
  }

  const book = enrichBookWithAvailability(rawBook, loansResult.data);
  if (!book.isAvailable) {
    return {
      ok: false,
      fieldErrors: {
        bookId: "Bu kitabın şu anda müsait nüshası bulunmamaktadır.",
      },
      error: `"${book.title}" kitabının tüm nüshaları şu anda ödünçtedir.`,
    };
  }

  const hasActiveDuplicate = loansResult.data.some(
    (loan) => loan.memberId === member.id && loan.bookId === book.id && !loan.returnedAt
  );
  if (hasActiveDuplicate) {
    return {
      ok: false,
      fieldErrors: {
        bookId: "Bu üye seçilen kitabı iade etmeden yeniden ödünç alamaz.",
      },
      error: `${member.id} numaralı üyenin "${book.title}" kitabı için zaten aktif bir ödünç kaydı var.`,
    };
  }

  const newLoan = {
    id: generateUniqueId(
      LIBRARY_CONFIG.LOAN_ID_PREFIX,
      loansResult.data,
      LIBRARY_CONFIG.LOAN_ID_START
    ),
    memberId: member.id,
    bookId: book.id,
    borrowedAt,
    dueDate,
    returnedAt: null,
  };

  const saveResult = saveLoans([...loansResult.data, newLoan]);
  if (!saveResult.ok) {
    return {
      ok: false,
      fieldErrors: {},
      error: saveResult.error,
    };
  }

  return {
    ok: true,
    loan: newLoan,
  };
}

/**
 * Returns all loan records joined with book/member details and derived status.
 * Safely handles missing/deleted book or member references.
 * @returns {Array}
 */
export function getLoansWithDetails() {
  const booksResult = loadBooks();
  const membersResult = loadMembers();
  const loansResult = loadLoans();

  const bookMap = new Map(booksResult.data.map((book) => [book.id, book]));
  const memberMap = new Map(membersResult.data.map((member) => [member.id, member]));
  const today = getTodayISODate();

  return loansResult.data.map((loan) => {
    const book = bookMap.get(loan.bookId);
    const member = memberMap.get(loan.memberId);
    return {
      ...loan,
      bookTitle: book ? book.title : `Bilinmeyen Kitap (${loan.bookId})`,
      bookAuthor: book ? book.author : "—",
      memberName: member ? member.fullName : `Bilinmeyen Üye (${loan.memberId})`,
      hasMissingBook: !book,
      hasMissingMember: !member,
      hasMissingReference: !book || !member,
      status: getLoanStatus(loan, today),
    };
  });
}

/**
 * Marks an active or overdue loan as returned and saves it to LocalStorage.
 * Prevents returning an already-returned loan.
 * @param {string} loanId
 * @returns {{ ok: boolean, loan?: object, error?: string }}
 */
export function returnLoan(loanId) {
  const normalizedLoanId = String(loanId ?? "").trim();
  if (!normalizedLoanId) {
    return { ok: false, error: "Geçersiz ödünç kayıt numarası." };
  }

  const loansResult = loadLoans();
  if (!loansResult.ok) {
    return {
      ok: false,
      error: loansResult.error || "Ödünç kayıtları okunamadığı için iade işlemi yapılamadı.",
    };
  }

  const index = loansResult.data.findIndex((loan) => loan.id === normalizedLoanId);
  if (index === -1) {
    return { ok: false, error: "İade edilecek ödünç kaydı bulunamadı." };
  }

  const targetLoan = loansResult.data[index];
  if (targetLoan.returnedAt) {
    return { ok: false, error: "Bu kitap daha önce iade edilmiş." };
  }

  const updatedLoan = {
    ...targetLoan,
    returnedAt: getTodayISODate(),
  };

  const updatedLoans = loansResult.data.map((loan, i) => (i === index ? updatedLoan : loan));
  const saveResult = saveLoans(updatedLoans);
  if (!saveResult.ok) {
    return { ok: false, error: saveResult.error };
  }

  return {
    ok: true,
    loan: updatedLoan,
  };
}
