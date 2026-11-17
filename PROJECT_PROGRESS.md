# PROJECT PROGRESS — Library Management System

Bu dosya **CEN227 Internet Programming** vize projesi (**Proje #38: Library Management System**) için kalıcı çalışma hafızası, mimari karar kaydı ve oturumlar arası ilerleme günlüğüdür.

---

## 1. Project Overview

| Alan | Bilgi |
|---|---|
| **Proje Adı** | Library Management System |
| **Ders** | CEN227 Internet Programming (Midterm Project) |
| **Proje Numarası / Teması** | #38 — Kütüphane (Library) |
| **Öğrenci** | Görkem Say (`GorkemSay`) |
| **Kullanılan Teknolojiler** | HTML5, CSS3, Vanilla JavaScript (ES6 Modules), LocalStorage API, URL Query Parameters, Git, GitHub CLI (`gh`) |
| **GitHub Repository** | `https://github.com/GorkemSay/cen227-library-project` |
| **Repository Görünürlüğü** | Private (`main` branch) |

---

## 2. Current Status

- **Aktif Geliştirme Aşaması:** Phase 7 — Membership (Tamamlandı) → Phase 8 — Borrowing System (Sırada)
- **Son Tamamlanan Görev:** Phase 7: `membership.html` üzerindeki yeni üyelik oluşturma formu, HTML5 + JS alan doğrulama, tekrarlı e-posta engeli, otomatik üye numarası aktarımı ve kayıtlı üye rehberinin geliştirilmesi (`js/pages/membership.js` & `css/style.css`)
- **Bir Sonraki Görev:** Phase 8 — Borrowing System: `membership.html` sayfasının 2. bölümü olan kitap ödünç alma formu, `?bookId=` otomatik seçimi, varsayılan tarihler ve ödünç kuralları entegrasyonunun geliştirilmesi *(Kullanıcı onayı bekleniyor)*
- **Genel Proje Durumu:** Üyelik kayıt sistemi ve doğrulama kuralları tamamlandı. Sıradaki fazda kitap ödünç alma formu hayata geçirilecek.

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

---

## 5. Known Issues & Limitations

- **Mimari Sınırlamalar (By Design):**
  - Uygulama sunucu taraflı bir backend veya veritabanı içermez; tüm veriler tarayıcının `localStorage` alanında saklanır ve cihazlar/tarayıcılar arası senkronize edilmez.
  - Gerçek kimlik doğrulama (şifre/oturum) kapsam dışıdır; işlemler üye numarası (`Member ID`) üzerinden yürütülür.
  - ES6 Modülleri (`type="module"`) tarayıcıların CORS güvenlik politikası nedeniyle doğrudan `file://` protokolüyle çalıştırılamaz; yerel bir HTTP sunucusu (VS Code Live Server, `python3 -m http.server` vb.) gerektirir.
- **Aktif Hatalar (Bugs):** Şu aşamada bilinen bir hata bulunmamaktadır.

---

## 6. Next Steps

- **Sıradaki Görev:** **Phase 8 — Borrowing System:** `membership.html` üzerindeki 2. bölüm olan kitap ödünç alma formunun geliştirilmesi (`?bookId=` ile otomatik kitap seçimi, bugünün tarihi ve +14 gün varsayılan iade tarihi, stok/üye/mükerrer ödünç kontrolleri ve işlem sonrası geri bildirim).
- **Onay Durumu:** **Henüz onaylanmadı (Kullanıcı onayı bekleniyor).**

---

## 7. Git Status

- **Aktif Branch:** `main`
- **Remote (`origin`):** `https://github.com/GorkemSay/cen227-library-project.git` (Private)
- **Son Başarılı Commit:** `Add membership registration form and validation`
- **Son Başarılı Push:** `main` → `origin/main` (Phase 7 tamamlandı ve push'landı)
- **Çalışma Dizini:** Temiz (Clean working tree)
