# PROJECT PROGRESS — Library Management System

Bu dosya **CEN227 Internet Programming** vize projesi (**Proje #38: Library Management System**) için kalıcı çalışma hafızası, mimari karar kaydı ve oturumlar arası ilerleme günlüğüdür.

---

## 1. Project Overview

| Alan                        | Bilgi                                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Proje Adı**               | Library Management System                                                                                     |
| **Ders**                    | CEN227 Internet Programming (Midterm Project)                                                                 |
| **Proje Numarası / Teması** | #38 — Kütüphane (Library)                                                                                     |
| **Öğrenci**                 | Görkem Say (`GorkemSay`)                                                                                      |
| **Kullanılan Teknolojiler** | HTML5, CSS3, Vanilla JavaScript (ES6 Modules), LocalStorage API, URL Query Parameters, Git, GitHub CLI (`gh`) |
| **GitHub Repository**       | `https://github.com/GorkemSay/cen227-library-project`                                                         |
| **Repository Görünürlüğü**  | Private (`main` branch)                                                                                       |

---

## 2. Current Status

- **Aktif Geliştirme Aşaması:** Code Readability & SOLID Refactor — Tüm 3 Adım Tamamlandı (Sunuma Hazır)
- **Son Tamamlanan Görev:** SOLID & Okunabilirlik Refaktörü — Adım 3: `catalog.js` (`BOOK_SORTERS`) ve `loans.js` (`LOAN_SORTERS`) strateji haritalarına geçirildi, `membership.js` içine `LIBRARY_CONFIG.DEFAULT_LOAN_DAYS`, `applyFieldErrors()` / `focusFirstError()` yardımcıları ve net bölüm başlıkları eklendi, `css/style.css` içindeki kullanılmayan `--color-surface-glass` kaldırıldı ve `README.md` dosya ağacı güncellendi.
- **Bir Sonraki Görev:** **Proje Teslim & Canlı Sunum:** Tüm işlevler, Efes ASCII tasarımı, SOLID iyileştirmeleri ve dokümantasyon tamamlanmıştır.
- **Genel Proje Durumu:** Tüm 4 sayfa, 5 `jsc -m` test paketi, statik kontroller ve canlı tarayıcı regresyon doğrulaması başarıyla geçti.

---

## 3. Completed Tasks

### [1] Phase 1 — Requirements Analysis & Architecture Planning

- **Tamamlanan İşlemler:**
  - Resmî CEN227 ödev gereksinimleri ile projeyi güçlendiren ek mühendislik özellikleri ayrıştırıldı.
  - Dört zorunlu sayfanın (`index.html`, `book.html`, `membership.html`, `loans.html`) sorumlulukları ve veri akışı tanımlandı.
  - `Book`, `Member` ve `Loan` veri modelleri ile türetilmiş stok/durum kuralları tasarlandı.
  - Katmanlı dosya mimarisi ve 12 fazlık adım adım geliştirme planı onaylandı.
- **Oluşturulan / Değiştirilen Dosyalar:** Yok (Planlama aşaması).
- **Test Durumu:** Mimari plan kullanıcı tarafından incelendi ve onaylandı.
- **Git Commit Bilgisi:** Yok.

### [2] Phase 2 — Step 2.1: Git & GitHub CLI Environment Verification

- **Tamamlanan İşlemler:**
  - `git` (`v2.56.0`) ve `gh` (`v2.103.2`) kurulumları doğrulandı.
  - `gh auth status` ile aktif hesabın `GorkemSay` olduğu ve `repo` yetkisinin bulunduğu teyit edildi.
  - `GorkemSay/cen227-library-project` adında mevcut bir repository olmadığı doğrulandı.
- **Oluşturulan / Değiştirilen Dosyalar:** Yok.
- **Test Durumu:** Terminal doğrulama komutları başarıyla çalıştırıldı (`exit code 0`).
- **Git Commit Bilgisi:** Yok.

### [3] Phase 2 — Step 2.2: Local Git Setup, `.gitignore` & Private GitHub Repository Creation

- **Tamamlanan İşlemler:**
  - Yerel çalışma dizininde `git init -b main` ile Git deposu başlatıldı.
  - macOS sistem dosyaları (`.DS_Store`), IDE ayarları (`.vscode/`, `.idea/`) ve geçici dosyalar için `.gitignore` oluşturuldu.
  - GitHub CLI ile `GorkemSay/cen227-library-project` private repository'si oluşturuldu ve yerel depoya `origin` olarak bağlandı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `.gitignore` (Oluşturuldu)
- **Test Durumu:** `gh repo view`, `git remote -v` ve `git status` ile private görünürlük ve remote bağlantısı doğrulandı.
- **Git Commit Bilgisi:** Henüz commit atılmadı (Phase 3 sonunda ilk iskelet ile birlikte commitlenecek).

### [4] Phase 3 — Step 3.1: Initial `PROJECT_PROGRESS.md` and `README.md` Creation

- **Tamamlanan İşlemler:**
  - Kalıcı proje hafızası olarak `PROJECT_PROGRESS.md` oluşturuldu.
  - Projenin mevcut durumunu, mimarisini ve kurulum adımlarını dürüst ve profesyonel biçimde açıklayan İngilizce `README.md` başlangıç sürümü hazırlandı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `PROJECT_PROGRESS.md` (Oluşturuldu)
  - `README.md` (Oluşturuldu)
- **Test Durumu:** Dosya içerikleri ve Markdown yapısı doğrulandı.
- **Git Commit Bilgisi:** Henüz commit atılmadı.

### [5] Phase 3 — Step 3.2: Semantic HTML5 Skeletons & Shared Navigation

- **Tamamlanan İşlemler:**
  - Dört zorunlu sayfa (`index.html`, `book.html`, `membership.html`, `loans.html`) semantik HTML5 etiketleriyle (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) oluşturuldu.
  - Sayfalar arası ortak navigasyon (`aria-current="page"` ile aktif sayfa gösterimi) tanımlandı.
  - Katalog arama/filtre alanları, kitap detay kapsayıcısı, üyelik ve ödünç formları ile ödünç tablosu (`<table>`) iskeletleri hazırlandı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `index.html` (Oluşturuldu)
  - `book.html` (Oluşturuldu)
  - `membership.html` (Oluşturuldu)
  - `loans.html` (Oluşturuldu)
  - `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Dört HTML dosyasının yapısı, erişilebilirlik öznitelikleri (`label-for`, `aria-*`, `scope="col"`) ve navigasyon bağlantıları doğrulandı.
- **Git Commit Bilgisi:** `db17b04` (`Initial project setup and HTML page skeletons`) — `origin/main` üzerine push'landı.

### [6] Phase 3 — Step 3.3: Base CSS Design System & ES6 Module Skeletons

- **Tamamlanan İşlemler:**
  - CSS Custom Properties (koyu lacivert `#1b2a4a`, krem `#f8f7f4`, koyu teal `#0f766e`) ile sade, akademik temel tasarım sistemi (`css/style.css`) ve tablet/mobil medya sorguları (`css/responsive.css`) oluşturuldu.
  - Veri, yardımcı araçlar, storage, service katmanı ve 4 sayfa kontrolcüsü için 9 adet ES6 modül iskeleti oluşturuldu.
  - HTML sayfalarındaki tüm CSS ve JS dosya referanslarının geçerli olduğu doğrulandı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `css/style.css` (Oluşturuldu)
  - `css/responsive.css` (Oluşturuldu)
  - `js/data/books.js`, `js/data/seed.js` (Oluşturuldu)
  - `js/utils.js`, `js/storage.js`, `js/libraryService.js` (Oluşturuldu)
  - `js/pages/catalog.js`, `js/pages/bookDetail.js`, `js/pages/membership.js`, `js/pages/loans.js` (Oluşturuldu)
  - `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** HTML dosyalarındaki tüm `href` ve `src` referanslarının disk üzerindeki dosyalarla birebir eşleştiği Python kontrol scripti ile doğrulandı.
- **Git Commit Bilgisi:** `5c0545a` (`Add base CSS layout and ES6 module skeletons`) — `origin/main` üzerine push'landı.

### [7] Phase 4 — Step 4.1: Initial Catalog & Fictional Seed Datasets

- **Tamamlanan İşlemler:**
  - `js/data/books.js` içinde 6 farklı kategoriden (`Yazılım Mühendisliği`, `Bilgisayar Bilimleri`, `Web Geliştirme`, `Türk Edebiyatı`, `Dünya Klasikleri`, `Bilim ve Tarih`, `Felsefe`) toplam 14 kitaplık veri seti tanımlandı (`availableCopies` alanı tutulmadan yalnızca `totalCopies` ile).
  - `js/data/seed.js` içinde kurgusal olduğu `isDemo: true` ile işaretlenmiş 2 demo üye ve 3 demo ödünç kaydı (1 Aktif, 1 Gecikmiş, 1 İade Edilmiş) oluşturuldu. `book-005` (`totalCopies: 1`) için gecikmiş aktif ödünç verilerek tükenmiş stok senaryosu hazırlandı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/data/books.js` (Güncellendi)
  - `js/data/seed.js` (Güncellendi)
  - `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Python doğrulama scriptleri ile 14 benzersiz kitap ID'si, 14 benzersiz ISBN, `availableCopies` alanının bulunmaması ve `seed.js` foreign key (`memberId`, `bookId`) bütünlüğü doğrulandı.
- **Git Commit Bilgisi:** `f2db939` (`Add initial book catalog and demo seed datasets`) — `origin/main` üzerine push'landı.

### [8] Phase 4 — Step 4.2: Utilities & Safe LocalStorage Persistence Layer

- **Tamamlanan İşlemler:**
  - `js/utils.js` içine tarih yardımcıları (`getTodayISODate`, `isValidISODate`, `addDaysToISODate`, `formatDisplayDate`), URL okuma (`getQueryParam`), Türkçe metin normalizasyonu (`normalizeTurkishText`), çakışmasız sıralı ID üreticisi (`generateUniqueId`) ve uyarı banner'ı göstericisi (`renderStorageWarnings`) eklendi.
  - `js/storage.js` içine yalnızca anahtar (`raw === null`) yokken ilk kurulum seed verisini yazan, bozuk JSON veya dizi dışı veri tespit ettiğinde ise **mevcut kullanıcı verisini kesinlikle silmeyen / üzerine yazmayan** korumalı okuma/yazma fonksiyonları yazıldı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/utils.js` (Güncellendi)
  - `js/storage.js` (Güncellendi)
  - `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock `window.localStorage` ve `URLSearchParams` ile çalıştırılan birim testlerinde tarih hesaplama, ilk kurulum seed yükleme, kullanıcı verisinin yeniden yüklemede korunması ve bozuk JSON / hatalı tip durumunda verinin silinmeden korunması senaryolarının tamamı geçti (`ALL_STEP_4_2_TESTS_PASSED`).
- **Git Commit Bilgisi:** `a58ddd1` (`Implement utilities and safe LocalStorage storage layer`) — `origin/main` üzerine push'landı.

### [9] Phase 4 — Step 4.3: Central Library Domain Service Layer

- **Tamamlanan İşlemler:**
  - `js/libraryService.js` içinde `initializeLibraryService`, türetilmiş stok (`getBooksWithAvailability`, `getBookById`), kategori listeleme (`getBookCategories`), üye kayıt/doğrulama (`registerMember`), ödünç alma kuralları (`borrowBook`), birleştirilmiş kayıt okuma (`getLoansWithDetails`), durum hesaplama (`getLoanStatus`) ve kitap iade (`returnLoan`) fonksiyonları geliştirildi.
  - Eksik/silinmiş referanslar için güvenli yedek gösterim (`hasMissingReference`) ve çift iade / tekrarlı aktif ödünç / tekrarlı e-posta engelleri eklendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/libraryService.js` (Güncellendi)
  - `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde çalıştırılan birim testlerinde tüm iş kuralları (müsaitlik düşüş/artışı, geçersiz ID, üye doğrulama, tekrarlı e-posta/ödünç engeli, çift iade engeli, gecikmiş/iade durumları, kopuk referans toleransı) doğrulandı (`ALL_STEP_4_3_TESTS_PASSED`).
- **Git Commit Bilgisi:** `bba8078` (`Implement library domain service layer`) — `origin/main` üzerine push'landı.

### [10] Phase 5 — Book Catalog (`index.html`)

- **Tamamlanan İşlemler:**
  - `js/pages/catalog.js` ile 14 kitap için dinamik kart oluşturma (`createElement`/`textContent`), CSS tabanlı kapak yer tutucuları, müsaitlik rozetleri, katalog özet istatistikleri, canlı arama, kategori filtresi, 5 seçenekli sıralama, filtre sıfırlama ve boş durum (`#catalog-empty-state`) yönetimi eklendi.
  - Her kitap kartından `book.html?id=...` şeklinde detay sayfası bağlantıları oluşturuldu.
  - `css/style.css` içine `.book-card`, `.book-cover`, `.badge-*` ve `.stat-pill` stilleri eklendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/pages/catalog.js` (Güncellendi)
  - `css/style.css` (Güncellendi)
  - `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock DOM ortamıyla 14 kitap render'ı, `book.html?id=...` link üretimi, canlı arama, kategori filtresi, sıralama, boş durum gösterimi ve sıfırlama doğrulandı (`ALL_STEP_5_CATALOG_TESTS_PASSED`).
- **Git Commit Bilgisi:** `Build dynamic catalog page with search, filtering, and sorting` commit'i ile kaydedildi ve `origin/main` üzerine push'landı.

### [11] Phase 6 — Book Details (`book.html`)

- **Tamamlanan İşlemler:**
  - `js/pages/bookDetail.js` içinde URL `?id=` parametresi okunarak seçilen kitabın 10 bibliyografik alanı (`<dl>`), açıklaması, CSS kapak yer tutucusu ve canlı müsaitlik durumu dinamik olarak render edildi.
  - Eksik veya geçersiz `?id=` parametresi geldiğinde uygulamanın çökmeden açıklayıcı hata durumunu (`#book-error-state`) göstermesi sağlandı.
  - Kitap müsaitse `membership.html?bookId=...` yönlendirmesi; müsait değilse pasif buton ve bilgilendirme notu eklendi.
  - `css/style.css` ve `css/responsive.css` içine iki sütunlu kitap künyesi yerleşimi ve mobil kırılım eklendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/pages/bookDetail.js` (Güncellendi)
  - `css/style.css`, `css/responsive.css` (Güncellendi)
  - `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock DOM ile boş ID, geçersiz ID (`book-999`), müsait kitap (`book-001` → `membership.html?bookId=book-001`) ve stoksuz kitap (`book-005` → pasif buton) senaryolarının tamamı geçti (`ALL_STEP_6_BOOK_DETAIL_TESTS_PASSED`).
- **Git Commit Bilgisi:** `Implement book detail page and URL navigation` commit'i ile kaydedildi ve `origin/main` üzerine push'landı.

### [12] Phase 7 — Membership Registration (`membership.html` Bölüm 1)

- **Tamamlanan İşlemler:**
  - `js/pages/membership.js` içinde HTML5 kısıt (`validity`) + JS alan doğrulama, alan altı hata mesajları (`.field-error`, `.is-invalid`, `aria-invalid`), tekrarlı e-posta engeli ve yeni üye kaydı (`registerMember`) akışı geliştirildi.
  - Kayıt başarılı olduğunda üretilen üye numarasının (`MEM-xxxx`) doğrudan `#borrow-member-id` alanına aktarılması ve kayıtlı üyeler rehberinden tek tıkla üye seçilebilmesi sağlandı.
  - `css/style.css` içine form geri bildirim (`.feedback-success`, `.feedback-error`), hatalı input vurgusu ve kayıtlı üye kartı stilleri eklendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/pages/membership.js` (Güncellendi)
  - `css/style.css` (Güncellendi)
  - `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock DOM ile boş form, tekrarlı e-posta, geçerli kayıt (`MEM-1003` üretimi ve `#borrow-member-id` aktarımı) ile rehberden üye seçimi senaryoları doğrulandı (`ALL_STEP_7_MEMBERSHIP_TESTS_PASSED`).
- **Git Commit Bilgisi:** `Add membership registration form and validation` commit'i ile kaydedildi ve `origin/main` üzerine push'landı.

### [13] UI Redesign — Step 1: Verified Real Book Covers & Atmospheric Background Assets

- **Tamamlanan İşlemler:**
  - 14 kitabın her biri için ISBN ve baskı/dil/yayınevi bilgisiyle eşleşen gerçek kapak görselleri bulundu, görsel olarak tek tek doğrulandı ve optimize boyutlarla (15–59 KB, 300–439px) `assets/covers/book-001.jpg` – `book-014.jpg` olarak yerel projeye kaydedildi:
    - `book-001`..`book-008`, `book-010`..`book-012`: Open Library Covers API (ISBN eşleşmesiyle doğrulandı).
    - `book-009` (_Tutunamayanlar_): İletişim Yayınları resmî kitap kapak görseli (`iletisim.com.tr` — Open Library'de iç sayfa taraması çıkması nedeniyle yayınevi kaynağına geçildi).
    - `book-013` (_Sapiens_): Kolektif Kitap baskısının gerçek ISBN'i (`978-6055029357`) düzeltilip Open Library üzerinden doğrulandı.
    - `book-014` (_Sofie'nin Dünyası_): Pan Yayıncılık baskısının gerçek ISBN'i (`978-9758434572`) düzeltilip Türkçe Wikipedia (`tr.wikipedia.org`, Sabir Yücesoy çevirili Pan baskısı) üzerinden doğrulandı.
  - `js/data/books.js` içine `coverImage`, `coverWidth`, `coverHeight` alanları ve mevcut LocalStorage verilerini sıfırlamadan `book.id` üzerinden kapak çözen `getBookCoverMeta(book)` yardımcısı eklendi.
  - `assets/backgrounds/library-bg.jpg` (1280×720, önceden bulanıklaştırılmış sıcak kütüphane rafı atmosferi, 136 KB) oluşturuldu.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `assets/covers/book-001.jpg` .. `book-014.jpg` (Oluşturuldu)
  - `assets/backgrounds/library-bg.jpg` (Oluşturuldu)
  - `js/data/books.js`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tüm 14 kapak görseli `read_file` ile görsel olarak doğrulandı; disk varlığı ve `getBookCoverMeta` eski-LocalStorage geri dönüş testi + önceki servis/katalog testleri geçti.
- **Git Commit Bilgisi:** `72325ce` (`Add verified book cover assets and blurred background`) — `origin/main` üzerine push'landı.

### [14] UI Redesign — Step 1b: 8 New History & Sociology Books with Verified Covers

- **Tamamlanan İşlemler:**
  - Kullanıcının eklediği 8 eser (`book-015`..`book-022`: _Haçlı Seferleri Tarihi_, _Bildiğimiz Dünyanın Sonu_, _Tarihsel Kapitalizm ve Kapitalist Uygarlık_, _İmparatorluk Çağı_, _Sermaye Çağı_, _Devrim Çağı_, _İslam'ın Serüveni (3 Cilt Takım)_, _Roma İmparatorluğu'nun Gerileyiş ve Çöküş Tarihi (4 Cilt)_) Türkçe baskı künyeleriyle `js/data/books.js` koleksiyonuna eklendi (`Tarih` ve `Sosyoloji` kategorileriyle toplam 22 kitap).
  - Her eserin Türkçe baskı kapağı kaynağından doğrulanıp optimize edilerek `assets/covers/book-015.jpg` – `book-022.jpg` olarak kaydedildi:
    - `book-015` (_Haçlı Seferleri Tarihi_): Selenge Yayınları resmî kitap sayfası (`selenge.com.tr`).
    - `book-016`, `book-017` (Wallerstein — Metis Yayınları) & `book-018`, `book-019`, `book-020` (Hobsbawm — Dost Kitabevi): Open Library Covers API (ISBN eşleşmesiyle doğrulandı).
    - `book-021` (_İslam'ın Serüveni_, Phoenix Yayınevi): Resmî dağıtımcı sayfası (`siyasalkitap.com`, 6. baskı 1. kitap görseli).
    - `book-022` (_Roma İmparatorluğu'nun Gerileyiş ve Çöküş Tarihi_, Liberus Yayınları 4 Cilt Set): Resmî yayınevi set sayfası (`liberus.com.tr`).
  - `js/storage.js` içindeki `loadBooks()` fonksiyonu, mevcut valid LocalStorage önbelleğini sıfırlamadan ve bozuk veriye dokunmadan yalnızca yeni eklenen kitap ID'lerini güvenli biçimde sona ekleyecek şekilde güncellendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `assets/covers/book-015.jpg` .. `book-022.jpg` (Oluşturuldu)
  - `js/data/books.js`, `js/storage.js`, `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** Tüm 8 kapak görseli `read_file` ile görsel olarak doğrulandı; 22 benzersiz ID/ISBN/kapak kontrolü, eski-14-kitaplı LocalStorage ekleme testi, bozuk veri koruma testi (`ALL_22_BOOKS_TESTS_PASSED`) ve üyelik testleri (`ALL_STEP_7_MEMBERSHIP_TESTS_PASSED`) geçti.
- **Git Commit Bilgisi:** `8718352` (`Add 8 history and sociology books with verified covers`) — `origin/main` üzerine push'landı.

### [15] UI Redesign — Step 2: Burgundy & Warm Stone Glass Design System & Shared HTML Layout

- **Tamamlanan İşlemler:**
  - Dört HTML sayfasında (`index.html`, `book.html`, `membership.html`, `loans.html`) Google Fonts üzerinden Türkçe destekli (`latin-ext` + `latin`) `Instrument Serif` ve `Inter` fontları bağlandı; skip-link erişilebilirlik bağlantısı eklendi; üst menüden `KYS` monogramı ve alt başlık kaldırılarak yalnızca bordo serif `Kütüphane Yönetim Sistemi` başlığı bırakıldı; `membership.html` içindeki `Bölüm 1`/`Bölüm 2` rozetleri kaldırıldı.
  - `css/style.css` ve `css/responsive.css` dosyaları `#702D38` kırık koyu bordo ana vurgu, sıcak taş/bej zemin (`#EFE7DC`), önceden bulanıklaştırılmış kütüphane arka plan katmanı (`assets/backgrounds/library-bg.jpg`), `@supports (backdrop-filter: blur(10px))` kontrollü cam yüzeyler + opak fallback, yüksek opaklıklı form/tablo alanları, ayrı anlamsal durum renkleri (yeşil/turuncu/kırmızı), `:focus-visible` odak halkaları ve 3→2→1 sütun duyarlı kırılımlarla yeniden düzenlendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `index.html`, `book.html`, `membership.html`, `loans.html` (Güncellendi)
  - `css/style.css`, `css/responsive.css` (Güncellendi)
  - `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** 4 HTML dosyasındaki gereksiz rozet/başlıkların kaldırıldığı ve tüm varlık yollarının geçerli olduğu Python kontrolüyle; mevcut işlevlerin kırılmadığı ise `ALL_22_BOOKS_TESTS_PASSED`, `ALL_STEP_7_MEMBERSHIP_TESTS_PASSED` ve `ALL_STEP_6_BOOK_DETAIL_TESTS_PASSED` ile doğrulandı.
- **Git Commit Bilgisi:** `5edd765` (`Apply burgundy warm-stone glass design system and shared layout`) — `origin/main` üzerine push'landı.

### [16] UI Redesign — Step 3: Real Book Covers in Catalog & Book Detail Pages

- **Tamamlanan İşlemler:**
  - `js/utils.js` içine ortak `createEl`, `createBookCoverFallback`, `createBookCoverFrame` (doğal boyutlu `width`/`height`, ekran dışı `loading="lazy"`, ilk kart/detay kapağında `fetchpriority="high"`, döngüye girmeyen tek-seferlik `{ once: true }` hata yakalayıcısı) ve `createAvailabilityIndicator` (düşük doygunluklu durum noktası + metin) yardımcıları eklendi.
  - `js/pages/catalog.js` yatay kapak-solda / bilgi-sağda 3 sütunlu kart düzenine ve ekran okuyucu için disambigüe edilmiş `Künyeyi incele — <Kitap Adı>` bağlantılarına güncellendi.
  - `js/pages/bookDetail.js` gerçek kapaklı künye görünümüne geçirildi ve kitap seçilmemiş / bulunamayan durum mesajlarından `?id=` teknik uygulama ayrıntıları kaldırıldı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/utils.js`, `js/pages/catalog.js`, `js/pages/bookDetail.js`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock DOM ile 22 kitabın gerçek kapak render'ı, `fetchpriority` / `loading="lazy"` öznitelikleri, görsel hata durumunda nötr yer tutucuya düşüş, `"wallerstein"` araması (2 kitap), `"Tarih"` filtresi (6 kitap) ve `bookDetail.js` boş/geçersiz/müsait/stoksuz senaryoları doğrulandı (`ALL_REDESIGN_STEP_3_TESTS_PASSED`).
- **Git Commit Bilgisi:** `0295689` (`Update catalog and book detail pages with real book covers`) — `origin/main` üzerine push'landı.

### [17] UI Redesign — Step 4 / Phase 8: Book Borrowing Workflow (`membership.html` Bölüm 2)

- **Tamamlanan İşlemler:**
  - `js/pages/membership.js` içine kitap seçicisini canlı müsaitlik sayılarıyla dolduran (`book-005` gibi stoksuz kitapları `disabled` işaretleyen), URL `?bookId=` parametresiyle gelen kitabı otomatik seçen ve bugünün tarihi + 14 gün son iade tarihini ayarlayan ödünç alma akışı eklendi.
  - Alan bazlı doğrulama, geçersiz üye engeli, tarih sırası kontrolü, tekrarlı aktif ödünç engeli, başarı sonrası `loans.html` bağlantılı geri bildirim ve kitap seçicisinde anlık stok düşüşü sağlandı; ortak `createEl` yardımcısı `js/utils.js`'ten kullanıldı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/pages/membership.js`, `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock DOM ile `?bookId=book-015` ön seçimi, üye kaydı (`MEM-1003`), geçersiz üye/tarih reddi, başarılı ödünç (`LOAN-2004`) sonrası stok `2/2 → 1/2` düşüşü, aynı kitabın ikinci kez alınmasının engellenmesi ve stoksuz/geçersiz URL kitap uyarısı doğrulandı (`ALL_STEP_4_BORROWING_TESTS_PASSED`).
- **Git Commit Bilgisi:** `3934bbc` (`Implement book borrowing workflow and URL preselection`) — `origin/main` üzerine push'landı.

### [18] UI Redesign — Step 5 / Phase 9: Loan Records Table & Returns (`loans.html`)

- **Tamamlanan İşlemler:**
  - `js/pages/loans.js` içinde `getLoansWithDetails()`, `getBooksWithAvailability()` ve `returnLoan()` çağrılarını kullanan dinamik ödünç tablosu denetleyicisi oluşturuldu (`Toplam`, `Aktif`, `Gecikmiş`, `İade Edildi` özet sayaçları; durum filtresi; `borrowed-desc`/`borrowed-asc`/`due-asc`/`due-desc` sıralaması; tek tıkla `İade Al` işlemi ve iade sonrası odak/erişilebilir geri bildirim).
  - Sıralama ve filtreleme işlemlerinde mevcut `<tr>` DOM düğümleri korunarak `moveBefore` / `append` ile yeniden sıralandı; `loans.html` üzerinde `tbody` yerine ayrı görsel-gizli `#loans-results-status` canlı duyuru bölgesi ve klavye ile kaydırılabilir `tabindex="0" role="region"` tablo kapsayıcısı tanımlandı.
  - `css/style.css` içinde yapışkan (sticky) tablo başlıkları, nokta+metin durum rozetleri ve 720px altı konteyner genişlikleri için `@container loans-table (width < 720px)` dikey kart dönüşümü uygulandı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `loans.html`, `css/style.css`, `js/pages/loans.js`, `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
- **Test Durumu:** JavaScriptCore (`jsc -m`) üzerinde mock DOM ile 3 tohum kaydının (`Aktif`, `Gecikmiş`, `İade Edildi`) sıralanması ve DOM düğümü yeniden kullanımı, durum filtresi, `LOAN-2002` iade sonrası `book-005` stoğunun `0 → 1` artışı, eksik kitap/üye referansı ve boş tablo/boş filtre durumları doğrulandı (`ALL_STEP_5_LOANS_TESTS_PASSED`), ayrıca CSS/HTML yapı kontrolü (`HTML_CSS_STRUCTURE_OK`) ve Step 3–4 regresyon testleri geçti.
- **Git Commit Bilgisi:** `aa4305f` (`Implement loan records table, filtering, sorting, and book returns`) — `origin/main` üzerine push'landı.

### [19] UI Redesign — Step 6 / Phase 10–11: Real Browser E2E Verification, Visual Polish & Screenshots

- **Tamamlanan İşlemler:**
  - Gerçek Google Chrome tarayıcısında (`chrome_devtools` MCP) masaüstü (`1440×900`), tablet (`768×1024`) ve mobil (`390×844` hedeflenen, pencere minimum genişliği `500×844`) görünümlerde 4 sayfanın tamamı görsel ve etkileşimli olarak incelendi:
    - Katalog araması (`"Wallerstein"` → 2 sonuç), kategori filtresi (`"Tarih"` → 6 sonuç), sıralama, sıfırlama; `book.html?id=book-015` ve geçersiz/boş parametre sayfaları (`book.html`, `book.html?id=book-999`, `membership.html?bookId=book-999`); `membership.html?bookId=book-015` ön seçimi ve boş form doğrulama hataları; `loans.html` durum/tarih filtrelemesi ve `@container` mobil kart düzeni doğrulandı.
  - Görsel inceleme ve tarayıcı ağ günlükleriyle yakalanan üç iyileştirme uygulandı:
    - `css/style.css`: `.data-table thead th` üzerinde `white-space: nowrap` kuralını ezen `text-wrap: balance` kaldırıldı; `.badge`, `.loan-status-cell .table-subtext` için `white-space: nowrap` ve masaüstü `.loan-member-cell` için `min-inline-size: 168px` eklendi (mobilde `min-inline-size: 0`).
    - `css/responsive.css`: 640px altı mobil ekranlarda `.stats-bar` 2 sütunlu ızgaraya geçirildi.
    - Tüm HTML sayfalarına (`index.html`, `book.html`, `membership.html`, `loans.html`) satır içi bordo kitap simgeli `<link rel="icon">` SVG favicon eklenerek hard-reload sırasındaki `/favicon.ico` 404 konsol hatası sıfırlandı.
  - Doğrulanmış 6 final ekran görüntüsü `assets/screenshots/` klasörüne eklendi (`catalog-desktop.png`, `book-detail-desktop.png`, `membership-borrow-desktop.png`, `loans-desktop.png`, `catalog-mobile.png`, `loans-mobile.png`).
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `index.html`, `book.html`, `membership.html`, `loans.html`, `css/style.css`, `css/responsive.css`, `PROJECT_PROGRESS.md`, `README.md` (Güncellendi)
  - `assets/screenshots/*.png` (6 ekran görüntüsü eklendi)
- **Test Durumu:** Chrome DevTools üzerinde tüm sayfalarda `0` konsol hatası/uyarısı ve tamamı `[200]`/`[304]` ağ yanıtları (40/40 katalog varlığı ve tüm 22 kitap kapağı dahil) doğrulandı; `evaluate_script` kullanıcı izni zaman aşımına takıldığı için kalıcı `localStorage` verilerini bozmamak amacıyla tarayıcı içi yeni üye/ödünç yazma akışı başlatılmadan bırakıldı ve tüm yazma/ödünç/iade kuralları JavaScriptCore (`jsc -m`) mock-DOM testleriyle (`ALL_STEP_5_LOANS_TESTS_PASSED`, `ALL_STEP_4_BORROWING_TESTS_PASSED`, `ALL_REDESIGN_STEP_3_TESTS_PASSED`) son düzenlemeler sonrasında da doğrulandı.
- **Git Commit Bilgisi:** `0f0e6b8` (`Complete browser verification, visual polish, and add final screenshots`) — `origin/main` üzerine push'landı.

### [20] UI Redesign — Header Brand & Serif Typography Refinement (`Lora` 600)

- **Tamamlanan İşlemler:**
  - `Instrument Serif` (yalnızca `400` ağırlıkta sunulan ve sıkışık yapılı font) kullanımında üst soldaki `"Kütüphane Yönetim Sistemi"` metnindeki `Y` ve `ö` harflerinin iç içe görünmesi ve metnin ince kalması nedeniyle dört HTML sayfasında (`index.html`, `book.html`, `membership.html`, `loans.html`) Google Fonts `Lora` (`500;600;700`, `latin-ext` destekli) bağlandı.
  - `css/style.css` içinde `--font-serif` token'ı `"Lora", Georgia, "Times New Roman", serif` olarak güncellendi; `.brand-title` için `clamp(1.2rem, 1.06rem + 0.48vw, 1.38rem)`, `font-weight: 600` ve `letter-spacing: 0.012em` uygulanarak kalınlık ve `Yö` aralığı düzeltildi, tüm sayfa ve kart serif başlıkları `font-weight: 600` ile dengelendi.
  - `assets/screenshots/catalog-desktop.png` ve `assets/screenshots/catalog-mobile.png` güncel `Lora` görünümüyle yenilendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `index.html`, `book.html`, `membership.html`, `loans.html`, `css/style.css`, `assets/screenshots/catalog-desktop.png`, `assets/screenshots/catalog-mobile.png`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Chrome DevTools üzerinde masaüstü (`1440×900`) ve mobil (`390×844` hedeflenen) görünümler `ignoreCache: true` ile doğrulandı (`0` konsol hatası, `Lora` `.woff2` ve `40/40` katalog varlığı `[200]`); HTML/CSS/README yapı kontrolü (`FINAL_STRUCTURE_AND_README_OK 6`) geçti.
- **Git Commit Bilgisi:** `b5cafc6` (`Refine header brand and serif typography with Lora 600`) — `origin/main` üzerine push'landı.

### [21] Ephesus ASCII Background Redesign — Step 1: Shared Background & Catalogue Balance

- **Tamamlanan İşlemler:**
  - Kullanıcının sağladığı Efes Celsus Kütüphanesi ASCII görseli özgün hâliyle `assets/backgrounds/ephesus-ascii-original.jpg` olarak saklandı; Swift `CoreImage` (`CIColorControls` + hafif `#efe7dc` parşömen tonlaması, sıfır bulanıklık) ile ASCII karakter dokusunu koruyan, sarı/turuncu yoğunluğu azaltılmış `assets/backgrounds/ephesus-ascii-bg.jpg` türevi üretildi.
  - `css/style.css` içinde `body::before` katmanı yönlü sıcak fildişi örtü (`90deg`, solda `%44` → sağda `%14`) ve `right center / cover` yerleşimiyle güncellendi; `--container-max` `1140px` yapıldı; başlık/filtre (`%86`), kitap kartları (`%91`), yoğun içerik panelleri (`%94`) ve form kontrolleri (`%96`) için kademeli cam yüzey değişkenleri tanımlandı.
  - `css/responsive.css` içinde tablet/mobil kırılımlarında (`1080px`, `820px`, `640px`) cephenin görünür kalması için `body::before` odak noktası ve `<= 640px` için daha yüksek panel opaklıkları (`%93–%96`) eklendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `assets/backgrounds/ephesus-ascii-original.jpg`, `assets/backgrounds/ephesus-ascii-bg.jpg` (Oluşturuldu)
  - `css/style.css`, `css/responsive.css`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tarayıcı alt ajanı ile `http://localhost:8123/index.html` dört ekran boyutunda (`1440×900`, `1280×800`, `768×1024`, `390×844`) incelendi (`0` konsol hatası, `31/31` aynı-köken `[200]` yanıtı, `0` yatay taşma, arama/filtre/sıralama/sıfırlama doğrulandı); ayrıca 5 `jsc -m` test paketi (`ALL_22_BOOKS`, `ALL_FINAL_SERVICE`, `ALL_REDESIGN_STEP_3`, `ALL_STEP_4_BORROWING`, `ALL_STEP_5_LOANS`) ve statik CSS/varlık kontrolü (`STEP1_STATIC_AUDIT_PASSED`) geçti.
- **Git Commit Bilgisi:** `be63ed2` (`Apply Ephesus ASCII background and tiered glass surfaces for Step 1`) — `origin/main` üzerine push'landı.

### [22] Ephesus ASCII Background Redesign — Step 2: Cross-Page Verification & Dense Surface Polish

- **Tamamlanan İşlemler:**
  - `css/style.css` içinde `.data-table tbody tr` arka plan opaklığı `rgba(255, 253, 250, 0.74)` değerinden `rgba(255, 253, 250, 0.90)` değerine (`:hover` `0.98`) yükseltilerek Efes ASCII dokusu üzerinde yoğun tablo satırlarının sakin ve yüksek kontrastlı okunması sağlandı.
  - `book.html` (`?id=book-015`, boş durum, geçersiz `book-999`), `membership.html` (`?bookId=book-015`, boş form doğrulama uyarıları ve odak yönetimi) ve `loans.html` (özet sayaçları, durum filtresi, tarih sıralaması ve `@container` mobil kart dönüşümü) tarayıcıda dört ekran boyutunda (`1440×900`, `1280×800`, `768×1024`, `390×844`) incelendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `css/style.css`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tüm 3 sayfada ve 4 ekran boyutunda `0` konsol hatası/uyarısı, `0` yatay taşma ve `100%` `[200]` aynı-köken ağ yanıtı doğrulandı; tüm 5 `jsc -m` test paketi (`ALL_22_BOOKS`, `ALL_FINAL_SERVICE`, `ALL_REDESIGN_STEP_3`, `ALL_STEP_4_BORROWING`, `ALL_STEP_5_LOANS`) ve statik CSS kontrolü (`STEP2_STATIC_AUDIT_PASSED`) geçti.
- **Git Commit Bilgisi:** `5587e1e` (`Polish dense surfaces and verify all pages with Ephesus ASCII background`) — `origin/main` üzerine push'landı.

### [23] Ephesus ASCII Background Redesign — Step 3: Final Screenshots & Documentation

- **Tamamlanan İşlemler:**
  - `assets/screenshots/` altındaki 6 ekran görüntüsü (`catalog-desktop.png`, `catalog-mobile.png`, `book-detail-desktop.png`, `membership-borrow-desktop.png`, `loans-desktop.png`, `loans-mobile.png`) yeni Efes Celsus Kütüphanesi ASCII arka planlı son tarayıcı çıktılarıyla yenilendi.
  - `README.md` dosya ağacına `ephesus-ascii-original.jpg` ve `ephesus-ascii-bg.jpg` eklendi; tamamlanan özellikler ve 4 ekran boyutlu (`1440×900`, `1280×800`, `768×1024`, `390×844`) doğrulama özeti güncellendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `assets/screenshots/*.png` (6 ekran görüntüsü güncellendi)
  - `README.md`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tüm 5 `jsc -m` test paketi (`ALL_22_BOOKS`, `ALL_FINAL_SERVICE`, `ALL_REDESIGN_STEP_3`, `ALL_STEP_4_BORROWING`, `ALL_STEP_5_LOANS`) ve statik HTML/CSS/varlık/README ekran görüntüsü kontrolü (`STEP3_FINAL_AUDIT_PASSED 6`) geçti.
- **Git Commit Bilgisi:** `78ed677` (`Refresh documentation and screenshots for Ephesus ASCII design`) — `origin/main` üzerine push'landı.

### [24] Code Readability & SOLID Refactor — Step 1: Shared UI Components & Pure Utils

- **Tamamlanan İşlemler:**
  - `js/ui/components.js` oluşturularak tüm ortak DOM/UI yardımcıları (`createEl`, `createBookCoverFallback`, `createBookCoverFrame`, `createAvailabilityIndicator`, `renderStatPills`, `showFeedback`, `hideFeedback`, `renderStorageWarnings`) tek merkezde toplandı.
  - `js/utils.js` içinden DOM ve `books.js` bağımlılıkları kaldırılarak dosya yalnızca saf yardımcı fonksiyonlara (URL, tarih, Türkçe normalizasyon, ID üretimi) indirildi.
  - `js/data/seed.js` içindeki yerel tarih biçimlendirme tekrarı kaldırılıp `utils.js` kullanıldı; `catalog.js`, `bookDetail.js`, `membership.js` ve `loans.js` içindeki `showFeedback`, `hideFeedback` ve `stat-pill` tekrarları `js/ui/components.js` ile birleştirildi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/ui/components.js` (Oluşturuldu)
  - `js/utils.js`, `js/data/seed.js`, `js/libraryService.js`, `js/pages/catalog.js`, `js/pages/bookDetail.js`, `js/pages/membership.js`, `js/pages/loans.js`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tüm 5 `jsc -m` test paketi (`ALL_22_BOOKS_TESTS_PASSED`, `ALL_FINAL_SERVICE_TESTS_PASSED`, `ALL_REDESIGN_STEP_3_TESTS_PASSED`, `ALL_STEP_4_BORROWING_TESTS_PASSED`, `ALL_STEP_5_LOANS_TESTS_PASSED`) geçti.
- **Git Commit Bilgisi:** `8e18605` (`Extract shared UI components module and simplify utils and seed`) — `origin/main` üzerine push'landı.

### [25] Code Readability & SOLID Refactor — Step 2: Service Config, Pure Validators & Layer Separation

- **Tamamlanan İşlemler:**
  - `js/libraryService.js` en üstüne `LIBRARY_CONFIG` (`DEFAULT_LOAN_DAYS: 14`, `MIN_MEMBER_NAME_LENGTH: 3`, `MEMBER_ID_PREFIX`, `MEMBER_ID_START: 1001`, `LOAN_ID_PREFIX`, `LOAN_ID_START: 2001`) sabitleri eklendi.
  - `validateMemberInput()` ve `validateBorrowInput()` saf doğrulama fonksiyonları ayrıştırılarak `registerMember()` ve `borrowBook()` sadeleştirildi.
  - `initializeLibraryService()` içindeki DOM `renderStorageWarnings` çağrısı kaldırılarak servis katmanı tamamen DOM'dan bağımsız hâle getirildi; uyarı gösterimi 4 sayfa kontrolcüsüne (`catalog.js`, `bookDetail.js`, `membership.js`, `loans.js`) alındı.
  - `getLoansWithDetails()` dönüşüne `hasMissingBook` ve `hasMissingMember` eklenerek `loans.js` içindeki gereksiz `getBooksWithAvailability()` çağrısı kaldırıldı.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/libraryService.js`, `js/pages/catalog.js`, `js/pages/bookDetail.js`, `js/pages/membership.js`, `js/pages/loans.js`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tüm 5 `jsc -m` test paketi (`ALL_22_BOOKS_TESTS_PASSED`, `ALL_FINAL_SERVICE_TESTS_PASSED`, `ALL_REDESIGN_STEP_3_TESTS_PASSED`, `ALL_STEP_4_BORROWING_TESTS_PASSED`, `ALL_STEP_5_LOANS_TESTS_PASSED`) geçti.
- **Git Commit Bilgisi:** `05b0741` (`Centralize service config, pure validators, and decouple DOM warnings`) — `origin/main` üzerine push'landı.

### [26] Code Readability & SOLID Refactor — Step 3: Strategy Sorter Maps, Membership Helpers & Final Regression Check

- **Tamamlanan İşlemler:**
  - `js/pages/catalog.js` ve `js/pages/loans.js` içindeki sıralama `switch` blokları deklaratif `BOOK_SORTERS` ve `LOAN_SORTERS` strateji sözlükleriyle değiştirildi.
  - `js/pages/membership.js` içinde sabit `14` değerleri `LIBRARY_CONFIG.DEFAULT_LOAN_DAYS` ile değiştirildi; tekrarlanan alan hata/odaklama blokları `applyFieldErrors()` ve `focusFirstError()` yardımcılarına indirgenip net bölüm başlıkları eklendi.
  - `css/style.css` içindeki kullanılmayan `--color-surface-glass` değişkeni temizlendi; `README.md` dosya ağacı ve modül açıklamalarına `js/ui/components.js` eklendi.
- **Oluşturulan / Değiştirilen Dosyalar:**
  - `js/pages/catalog.js`, `js/pages/loans.js`, `js/pages/membership.js`, `css/style.css`, `README.md`, `PROJECT_PROGRESS.md` (Güncellendi)
- **Test Durumu:** Tüm 5 `jsc -m` test paketi (`ALL_22_BOOKS_TESTS_PASSED`, `ALL_FINAL_SERVICE_TESTS_PASSED`, `ALL_REDESIGN_STEP_3_TESTS_PASSED`, `ALL_STEP_4_BORROWING_TESTS_PASSED`, `ALL_STEP_5_LOANS_TESTS_PASSED`), statik denetim (`REFACTOR_STEP3_AUDIT_PASSED 6`) ve gerçek tarayıcıda 4 sayfanın (`index.html`, `book.html?id=book-015`, `membership.html?bookId=book-015`, `loans.html`) canlı regresyon kontrolü (`0` konsol hatası, `100%` `[200]`/`[304]` yanıtı) geçti.
- **Git Commit Bilgisi:** `Use sorter strategy maps, simplify membership helpers, and finalize docs` commit'i ile kaydedildi ve `origin/main` üzerine push'landı.

---

## 4. Technical Decisions

1. **Neden Framework Yerine Vanilla JavaScript (ES6+)?**
   - CEN227 dersinin temel pedagojik hedefi DOM manipülasyonu, olay yönetimi (event handling), form doğrulama ve tarayıcı API'lerinin doğrudan öğrenilmesidir. ES6 modülleri (`import` / `export`) kullanılarak herhangi bir framework veya bundler (Webpack/Vite) olmadan temiz ve modüler bir kod tabanı kurulacaktır.
2. **Neden Katmanlı Dosya Mimarisi (Layered Architecture)?**
   - Kod tekrarını ve spagetti yapıyı önlemek için sorumluluklar ayrılmıştır:
     - `js/data/`: Başlangıç kitap (`books.js`) ve demo (`seed.js`) verileri.
     - `js/storage.js`: Yalnızca `localStorage` okuma/yazma ve JSON hata yönetimi.
     - `js/libraryService.js`: Tüm iş kuralları (stok hesabı, ödünç alma/iade kuralları, üyelik doğrulaması).
     - `js/pages/`: Her HTML sayfasının kendi DOM ve kullanıcı etkileşimi yönetimi.
     - `js/utils.js`: URL parametre okuma, tarih hesaplama ve yardımcı fonksiyonlar.
3. **LocalStorage Veri Güvenliği Prensibi (Kritik Kural):**
   - `localStorage` üzerinde bozuk veya okunamayan (`JSON.parse` hatası veren) bir veriyle karşılaşıldığında mevcut kullanıcı verileri **kesinlikle otomatik olarak silinmeyecek veya varsayılan `seed` verileriyle üzerine yazılmayacaktır.**
   - Hata güvenli biçimde yakalanacak (`try/catch`), veri kaybı riski raporlanacak ve başlangıç (`seed`) verileri yalnızca ilgili anahtar (`key`) `localStorage`'da hiç mevcut değilse (ilk kurulum koşulunda) yüklenecektir.
4. **Sayfalar Arası Veri Aktarımı Nasıl Yapılıyor?**
   - Katalogdan kitap detayına geçişte `book.html?id=book-001`, kitap detayından ödünç formuna geçişte `membership.html?bookId=book-001` şeklinde **URL Query Parameters (`URLSearchParams`)** kullanılır. Kalıcı işlem kayıtları ise `localStorage` üzerinden paylaşılır.
5. **Müsait Nüsha Sayısı ve Ödünç Durumu Neden Türetilmiş (Derived) Hesaplanır?**
   - `Book` modelinde sabit bir `availableCopies` alanı tutulmaz; bunun yerine `totalCopies - activeLoansCount` formülüyle anlık hesaplanır. Böylece ödünç alma ve iade işlemlerinde stok senkronizasyon hatası oluşması imkânsız hale gelir.
   - Benzer şekilde `Loan` durumu (`Active`, `Overdue`, `Returned`), `returnedAt` alanı ve `dueDate` ile bugünün tarihi karşılaştırılarak dinamik hesaplanır.

6. **Gerçek Kapaklar & Mevcut LocalStorage Koruması (UI Redesign Kararı):**
   - `assets/covers/` altında saklanan kapak görselleri harici internet aramasına gerek kalmadan yüklenir ve `width`/`height` öznitelikleriyle CLS (kayma) önlenir.
   - Daha önce uygulamayı açmış kullanıcılarda `cen227_library_books` anahtarı `coverImage` alanı olmadan kaydedilmiş olabileceğinden, `getBookCoverMeta(book)` kapak bilgisini `book.id` üzerinden `INITIAL_BOOKS` ile eşleştirir; böylece LocalStorage sıfırlanmaz.

7. **Bordo / Taş Cam Tasarım Sistemi (UI Redesign Step 2 & Typography Refinement Kararı):**
   - Başlıklarda ve site markasında önce `Instrument Serif` (`400`) kullanılmış, ardından Türkçe `Yö` harf çakışmasını önlemek ve başlığı biraz daha kalın (`font-weight: 600`) göstermek amacıyla `latin-ext` destekli `Lora` (`500;600;700`) ailesine geçilmiştir. Arayüz metinlerinde `Inter` (`rem` birimli) tercih edilmiştir.
   - Büyük alanlarda çok katmanlı runtime blur performansı bozacağından arka plan görseli önceden bulanıklaştırıldı; cam paneller `@supports (backdrop-filter: blur(10px))` ile kontrollü şeffaflık ve desteklemeyen tarayıcılar için sıcak opak yüzey fallback'i ile tanımlandı. Form kontrolleri yüksek okunabilirlik için opak tutuldu.

---

## 5. Known Issues & Limitations

- **Mimari Sınırlamalar (By Design):**
  - Uygulama sunucu taraflı bir backend veya veritabanı içermez; tüm veriler tarayıcının `localStorage` alanında saklanır ve cihazlar/tarayıcılar arası senkronize edilmez.
  - Gerçek kimlik doğrulama (şifre/oturum) kapsam dışıdır; işlemler üye numarası (`Member ID`) üzerinden yürütülür.
  - ES6 Modülleri (`type="module"`) tarayıcıların CORS güvenlik politikası nedeniyle doğrudan `file://` protokolüyle çalıştırılamaz; yerel bir HTTP sunucusu (VS Code Live Server, `python3 -m http.server` vb.) gerektirir.
- **Aktif Hatalar (Bugs):** Şu aşamada bilinen bir hata bulunmamaktadır.

---

## 6. Next Steps

- **Sıradaki Görev:** **Phase 12 — Final Teslim / Kullanıcı İncelemesi:** Uygulamanın tüm çekirdek özellikleri, warm stone–bordo cam arayüzü, çoklu ekran doğrulaması ve dokümantasyonu tamamlanmıştır. Yalnızca kullanıcının ek talep veya son dokunuş istemesi hâlinde yeni değişiklik yapılacaktır.
- **Onay Durumu:** **Proje teslimata hazır.**

---

## 7. Git Status

- **Aktif Branch:** `main`
- **Remote (`origin`):** `https://github.com/GorkemSay/cen227-library-project.git` (Private)
- **Son Başarılı Commit:** `Use sorter strategy maps, simplify membership helpers, and finalize docs`
- **Son Başarılı Push:** `main` → `origin/main`
- **Çalışma Dizini:** Temiz (Clean working tree — proje içi)
