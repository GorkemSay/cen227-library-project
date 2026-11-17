/**
 * Fictional demo members and sample loan records used ONLY during first-time
 * initialization (when LocalStorage keys do not exist yet).
 * Each demo entry includes `isDemo: true` to distinguish it from user transactions.
 */

function formatOffsetDate(dayOffset) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const INITIAL_MEMBERS = [
  {
    id: "MEM-1001",
    fullName: "Elif Demir (Demo Üye)",
    email: "elif.demir@demo.library.local",
    createdAt: "2026-10-15T10:00:00.000Z",
    isDemo: true,
  },
  {
    id: "MEM-1002",
    fullName: "Caner Kaya (Demo Üye)",
    email: "caner.kaya@demo.library.local",
    createdAt: "2026-10-18T14:30:00.000Z",
    isDemo: true,
  },
];

/**
 * Generates 3 representative demo loans (1 Active, 1 Overdue, 1 Returned)
 * relative to the current date on first initialization.
 */
export function createInitialLoans() {
  return [
    {
      id: "LOAN-2001",
      memberId: "MEM-1001",
      bookId: "book-001",
      borrowedAt: formatOffsetDate(-3),
      dueDate: formatOffsetDate(11),
      returnedAt: null,
      isDemo: true,
    },
    {
      id: "LOAN-2002",
      memberId: "MEM-1002",
      bookId: "book-005",
      borrowedAt: formatOffsetDate(-20),
      dueDate: formatOffsetDate(-6),
      returnedAt: null,
      isDemo: true,
    },
    {
      id: "LOAN-2003",
      memberId: "MEM-1001",
      bookId: "book-002",
      borrowedAt: formatOffsetDate(-25),
      dueDate: formatOffsetDate(-11),
      returnedAt: formatOffsetDate(-12),
      isDemo: true,
    },
  ];
}
