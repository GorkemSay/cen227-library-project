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

> **Current Stage:** Completed — All 4 pages, Warm Stone & Burgundy Glass UI, Real Chrome Verification, and Final Screenshots delivered.  
> Every item listed under Completed has been implemented and verified.

### Completed
- [x] Requirements analysis, data modeling, and layered architecture design
- [x] Local Git repository initialization and private GitHub repository setup
- [x] Persistent engineering log (`PROJECT_PROGRESS.md`) and project documentation (`README.md`)
- [x] Semantic HTML5 skeleton and shared navigation across all four pages (`index.html`, `book.html`, `membership.html`, `loans.html`)
- [x] Warm stone & burgundy glass design system (`css/style.css`, `css/responsive.css`) with color-adapted Ephesus Library of Celsus ASCII architectural background (`assets/backgrounds/ephesus-ascii-bg.jpg`) and verified local book covers under `assets/covers/`
- [x] Centralized data models (`Book`, `Member`, `Loan`), 22-book initial dataset, safe `LocalStorage` persistence layer, and domain business logic (`libraryService.js`)
- [x] Dynamic book catalog with real-time search, category filter, sorting, and live availability (`index.html`)
- [x] Book detail view with URL parameter parsing (`?id=`), graceful invalid-ID error handling, and availability status (`book.html`)
- [x] Member registration form with HTML5/JS validation, duplicate email prevention, and member directory (`membership.html`)
- [x] Book borrowing workflow with member verification, stock checks, `?bookId=` pre-selection, default 14-day due date, and duplicate active loan prevention (`membership.html`)
- [x] Loan records table with automatic overdue calculation, status filtering, date sorting, one-click book return handling, and container-query responsive card layout (`loans.html`)
- [x] Real browser multi-viewport verification (`1440×900`, `1280×800`, `768×1024`, `390×844`) and final documentation screenshots

---

## Screenshots

### Desktop (`1440×900`)

| Book Catalog (`index.html`) | Book Details (`book.html`) |
|---|---|
| ![Book Catalog Desktop](assets/screenshots/catalog-desktop.png) | ![Book Details Desktop](assets/screenshots/book-detail-desktop.png) |

| Membership & Borrowing (`membership.html`) | Loan Records (`loans.html`) |
|---|---|
| ![Membership and Borrowing Desktop](assets/screenshots/membership-borrow-desktop.png) | ![Loan Records Desktop](assets/screenshots/loans-desktop.png) |

### Mobile View (`max-width: 640px` / `@container < 720px`)

| Mobile Catalog (`index.html`) | Mobile Loan Cards (`loans.html`) |
|---|---|
| ![Mobile Catalog](assets/screenshots/catalog-mobile.png) | ![Mobile Loan Records](assets/screenshots/loans-mobile.png) |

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
│   │   ├── books.js            # Initial dataset of 22 curated books with cover metadata
│   │   └── seed.js             # Optional initial seed data for first-time initialization
│   │
│   ├── storage.js              # Safe LocalStorage read/write wrapper and error handling
│   ├── libraryService.js       # Central domain logic, config constants, and pure validators
│   ├── utils.js                # Pure helpers (URLSearchParams, dates, Turkish normalization, IDs)
│   │
│   ├── ui/
│   │   └── components.js       # Shared DOM UI helpers (covers, indicators, feedback, warnings)
│   │
│   └── pages/
│       ├── catalog.js          # DOM controller for index.html
│       ├── bookDetail.js       # DOM controller for book.html
│       ├── membership.js       # DOM controller for membership.html
│       └── loans.js            # DOM controller for loans.html
│
├── assets/
│   ├── backgrounds/
│   │   ├── ephesus-ascii-original.jpg  # Preserved original Ephesus Library of Celsus ASCII artwork
│   │   ├── ephesus-ascii-bg.jpg        # Active color-adapted ASCII architectural backdrop
│   │   └── library-bg.jpg              # Legacy blurred library backdrop
│   ├── covers/
│   │   └── book-001.jpg .. book-022.jpg  # Verified real book cover images
│   └── screenshots/            # Desktop & mobile verification screenshots
│
├── README.md                   # Project documentation
├── PROJECT_PROGRESS.md         # Persistent development log and architectural record
└── .gitignore                  # Git ignore rules
```

### Why Separate JavaScript Modules?
- **`storage.js` (Persistence Layer):** Isolates `localStorage` access and `JSON.parse` / `JSON.stringify` operations inside safe `try/catch` blocks. Existing user data is never blindly overwritten if a read error occurs.
- **`libraryService.js` (Service / Domain Layer):** Centralizes `LIBRARY_CONFIG` constants, pure input validators, and all library business rules without touching the DOM.
- **`utils.js` (Pure Utilities):** Provides side-effect-free URL, date, Turkish normalization, and unique ID helpers.
- **`js/ui/components.js` (Shared UI Components):** Houses reusable DOM builders (book covers, availability indicators, stat pills, feedback banners, storage warnings) so pages stay concise and consistent.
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

Verification was conducted progressively across two complementary layers:
- **Real Browser & Multi-Viewport Audits (on `http://localhost:8123`):**
  - Verified all four pages across wide desktop (`1440×900`), standard laptop (`1280×800`), tablet (`768×1024`), and mobile (`390×844`) viewports with **0 console errors/warnings**, **0 horizontal overflow**, and **100% HTTP `200`** same-origin asset responses (including `ephesus-ascii-bg.jpg` and all 22 local book cover images).
  - Verified live catalog search (`"Wallerstein"` → 2), category filtering (`"Tarih"` → 6), sorting/reset, URL parameter navigation (`book.html?id=book-015` → `membership.html?bookId=book-015`), non-technical invalid/empty ID handling (`book.html`, `book-999`), empty client-side form validation alerts/focus, and `loans.html` filtering/sorting/responsive card layout.
- **JavaScriptCore (`jsc -m`) Module & Mock-DOM Suites:**
  - Verified `LocalStorage` corruption protection, 22-book dataset uniqueness & `getBookCoverMeta` fallback, member registration & duplicate email prevention, `borrowBook()` business rule guards, and `returnLoan()` recalculation + row DOM node reuse across all page controllers (`index`, `book`, `membership`, `loans`).

---

## Limitations

As an academic frontend project focused on core HTML5, CSS3, and Vanilla JavaScript fundamentals, this application has intentional architectural boundaries:

- **No Backend Server or Database:** All state is stored locally in the user's browser via `LocalStorage`.
- **Browser & Origin Scoped Data:** Data saved in one browser or device is not synchronized across other devices, browsers, or incognito sessions.
- **No Authentication / Sensitive Data Storage:** The system uses generated Member IDs for workflow simulation and intentionally avoids passwords, authentication tokens, or sensitive personal data.

---

## Author

**Görkem Say**  
Student ID: 2026555809  
Computer Engineering Student  
GitHub: [https://github.com/GorkemSay](https://github.com/GorkemSay)

---

## Course Information

- **Course:** CEN227 Internet Programming
- **Assignment:** Midterm Project
- **Project Number:** 38
- **Project Theme:** Library Management System
