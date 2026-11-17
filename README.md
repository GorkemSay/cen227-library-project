# Library Management System

A clean, modular, four-page digital library web application built with semantic HTML5, modern CSS3, and Vanilla JavaScript (ES6+). Developed as the midterm project (**Project #38**) for the **CEN227 Internet Programming** course.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)

---

## Project Overview

**Library Management System** provides an end-to-end client-side workflow for browsing a library catalog, inspecting detailed bibliographic information, registering library members, borrowing books, and managing loan records and returns.

The project is architected without external frontend frameworks or UI libraries in order to demonstrate core web engineering fundamentals: semantic document structure, responsive layout design, modular ES6 JavaScript architecture, cross-page state transfer via URL query parameters, form validation, and safe client-side persistence using the Browser `LocalStorage` API.

The application consists of four interconnected pages required by the assignment specification:

| Page | File | Role |
|---|---|---|
| **1. Book Catalog** | `index.html` | Displays the dynamic book collection with search, category filtering, sorting, and real-time copy availability. |
| **2. Book Details** | `book.html` | Renders full bibliographic metadata and availability for a selected book via `?id=` URL parameter and links to the borrowing workflow. |
| **3. Membership & Borrowing** | `membership.html` | Provides validated forms for registering new library members and borrowing available books (supporting pre-selection via `?bookId=`). |
| **4. Loan Records** | `loans.html` | Displays all loan transactions in a semantic HTML table with status filtering (`Active`, `Overdue`, `Returned`), date sorting, and one-click book return operations. |

---

## Features & Development Status

> **Current Stage:** Phase 7 Completed (Membership Registration & Validation) — Next: Phase 8 (Borrowing System).  
> Only verified, completed items are marked as done below; remaining modules are actively being implemented step by step.

### Completed
- [x] Requirements analysis, data modeling, and layered architecture design
- [x] Local Git repository initialization and private GitHub repository setup
- [x] Persistent engineering log (`PROJECT_PROGRESS.md`) and base project documentation (`README.md`)
- [x] Semantic HTML5 skeleton and shared navigation across all four pages (`index.html`, `book.html`, `membership.html`, `loans.html`)
- [x] Base CSS styling (`css/style.css`, `css/responsive.css`) and modular ES6 JavaScript entry points
- [x] Centralized data models (`Book`, `Member`, `Loan`), 22-book initial dataset, safe `LocalStorage` persistence layer, and domain business logic (`libraryService.js`)
- [x] Dynamic book catalog with real-time search, category filter, sorting, and live availability (`index.html`)
- [x] Book detail view with URL parameter parsing (`?id=`), graceful invalid-ID error handling, and availability status (`book.html`)
- [x] Member registration form with HTML5/JS validation, duplicate email prevention, and member directory (`membership.html`)

### Planned / In Progress
- [ ] Book borrowing workflow with member verification, stock checks, `?bookId=` pre-selection, and duplicate active loan prevention (`membership.html`)
- [ ] Dynamic book catalog with real-time search, category filter, and sorting
- [ ] Book detail view with URL parameter parsing (`?id=`), graceful invalid-ID error handling, and availability status
- [ ] Member registration form with client-side validation and duplicate email prevention
- [ ] Book borrowing workflow with member verification, stock checks, and duplicate active loan prevention
- [ ] Loan records table with automatic overdue calculation, status filtering, sorting, and return handling
- [ ] Responsive academic UI design (desktop, tablet, and mobile viewports)

---

## Screenshots

*Application screenshots will be captured and added under `assets/screenshots/` once the functional pages and responsive UI styling are completed.*

---

## Project Structure

The codebase follows a **Layered Modular Architecture** that separates markup, styling, data definitions, storage persistence, domain business rules, and page-specific DOM controllers:

```text
cen227-library-project/
│
├── index.html                  # Page 1: Book Catalog
├── book.html                   # Page 2: Book Details (Bibliographic view)
├── membership.html             # Page 3: Membership Registration & Book Borrowing Forms
├── loans.html                  # Page 4: Loan Records Table & Return Management
│
├── css/
│   ├── style.css               # Design tokens (CSS custom properties), base styles, components
│   └── responsive.css          # Tablet and mobile media queries
│
├── js/
│   ├── data/
│   │   ├── books.js            # Initial dataset of 12+ books
│   │   └── seed.js             # Optional initial seed data for first-time initialization
│   │
│   ├── storage.js              # Safe LocalStorage read/write wrapper and error handling
│   ├── libraryService.js       # Central domain logic (availability calculation, borrowing/return rules)
│   ├── utils.js                # Shared helpers (URLSearchParams, date formatting, ID generation)
│   │
│   └── pages/
│       ├── catalog.js          # DOM controller for index.html
│       ├── bookDetail.js       # DOM controller for book.html
│       ├── membership.js       # DOM controller for membership.html
│       └── loans.js            # DOM controller for loans.html
│
├── assets/
│   └── screenshots/            # Application screenshots (added in final phase)
│
├── README.md                   # Project documentation
├── PROJECT_PROGRESS.md         # Persistent development log and architectural record
└── .gitignore                  # Git ignore rules
```

### Why Separate JavaScript Modules?
- **`storage.js` (Persistence Layer):** Isolates `localStorage` access and `JSON.parse` / `JSON.stringify` operations inside safe `try/catch` blocks. Existing user data is never blindly overwritten if a read error occurs.
- **`libraryService.js` (Service / Domain Layer):** Centralizes all library business rules in one place so that pages do not duplicate validation or stock calculations.
- **`js/pages/*.js` (View Controllers):** Each page loads only its own controller module to manage DOM rendering and event listeners.

---

## Getting Started

Because the project uses native JavaScript ES6 Modules (`<script type="module">`), browsers enforce CORS security policies that block module imports over the `file://` protocol. The project must therefore be served via a local HTTP server.

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Git
- Any lightweight local HTTP server (e.g., VS Code **Live Server** extension, or Python 3 built-in HTTP server)

### 1. Clone the Repository
> *Note: While this repository is private, cloning requires an authorized GitHub account.*

```bash
git clone https://github.com/GorkemSay/cen227-library-project.git
cd cen227-library-project
```

### 2. Open the Project
Open the project folder in **VS Code**, **Cursor**, or your preferred code editor.

### 3. Run with a Local HTTP Server

**Option A — Using VS Code / Cursor Live Server:**
1. Install the *Live Server* extension.
2. Right-click `index.html` and select **"Open with Live Server"**.

**OptionB — Using Python 3 (built-in on macOS/Linux):**
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## How It Works

1. **Browse Books (`index.html`):** Users explore the catalog, search by title or author, filter by category, and check real-time copy availability.
2. **View Book Details (`book.html?id=book-001`):** Clicking a book card passes its unique ID in the URL query string. The detail page reads `?id=` via `URLSearchParams` and renders full metadata.
3. **Register as a Member (`membership.html`):** New users submit their full name and email address. After validation and duplicate-email checks, a unique member ID (e.g., `MEM-1001`) is generated and stored in `LocalStorage`.
4. **Borrow a Book (`membership.html?bookId=book-001`):** Clicking "Borrow" on an available book pre-selects that book in the borrowing form. The service layer verifies the member ID, checks available copies, ensures the member does not already have an unreturned copy of the same book, sets a default 14-day due date, and saves the loan record.
5. **Check Loan Records (`loans.html`):** All loans are rendered dynamically in an HTML table with calculated statuses (`Active`, `Overdue`, or `Returned`).
6. **Return a Book (`loans.html`):** Clicking the return action records the `returnedAt` date in `LocalStorage` and immediately restores the book's available copy count across the application.

---

## Data Management

The application manages three relational entities linked by unique IDs:

- **`Book`:** `id`, `title`, `author`, `isbn`, `publisher`, `publicationYear`, `category`, `pageCount`, `language`, `description`, `totalCopies`
- **`Member`:** `id`, `fullName`, `email`, `createdAt`
- **`Loan`:** `id`, `memberId`, `bookId`, `borrowedAt`, `dueDate`, `returnedAt`

### Key Data Integrity Rules
- **Derived Availability:** Available copy count is never stored as a separate mutable number. It is dynamically calculated as `totalCopies` minus the count of active loans (`returnedAt === null`) for that book.
- **Derived Loan Status:** Loan status (`Active`, `Overdue`, `Returned`) is computed from `returnedAt` and `dueDate` relative to the current date, ensuring returned loans never retroactively become overdue.
- **Safe LocalStorage Persistence:** All data persists in the browser's `LocalStorage` under dedicated keys. Initial seed data is loaded **only** when keys do not yet exist, preventing accidental overwriting of user data.

---

## Validation and Testing

 Verification is performed progressively across each development phase:
- **Completed Checks:** Git/GitHub CLI environment verification, private repository provisioning, and directory/documentation structure verification.
- **Upcoming Functional Checks (Phases 4–11):** HTML5 + JS form validation, duplicate member email prevention, invalid URL parameter (`?id=`) handling, stock exhaustion guards, duplicate active loan prevention, return recalculation, corrupted `LocalStorage` resilience, and mobile responsiveness. *(No automated test runner is used; all checks are performed via browser and module verification).*

---

## Limitations

As an academic frontend project focused on core HTML5, CSS3, and Vanilla JavaScript fundamentals, this application has intentional architectural boundaries:

- **No Backend Server or Database:** All state is stored locally in the user's browser via `LocalStorage`.
- **Browser & Origin Scoped Data:** Data saved in one browser or device is not synchronized across other devices, browsers, or incognito sessions.
- **No Authentication / Sensitive Data Storage:** The system uses generated Member IDs for workflow simulation and intentionally avoids passwords, authentication tokens, or sensitive personal data.

---

## Author

**Görkem Say**  
Computer Engineering Student  
GitHub: [https://github.com/GorkemSay](https://github.com/GorkemSay)

---

## Course Information

- **Course:** CEN227 Internet Programming
- **Assignment:** Midterm Project
- **Project Number:** 38
- **Project Theme:** Library Management System
