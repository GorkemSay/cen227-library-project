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

- **Aktif Geliştirme Aşaması:** Phase 3 — Project Skeleton
- **Son Tamamlanan Görev:** Phase 3 — Step 3.2: Dört zorunlu HTML sayfasının (`index.html`, `book.html`, `membership.html`, `loans.html`) semantik iskeletlerinin ve ortak navigasyon yapısının oluşturulması
- **Bir Sonraki Görev:** Phase 3 — Step 3.3: Temel CSS dosyalarının (`css/style.css`, `css/responsive.css`) ve JavaScript modül iskeletlerinin oluşturulması *(Kullanıcı onayı bekleniyor)*
- **Genel Proje Durumu:** Dört ana HTML sayfasının semantik iskeleti ve birbirleri arasındaki navigasyon bağlantıları hazırlandı. Sıradaki adımda temel CSS değişkenleri ve JS modül dosyaları oluşturulacak.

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
- **Git Commit Bilgisi:** `Initial project setup and HTML page skeletons` commit'i ile kaydedildi.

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

- **Sıradaki Görev:** **Phase 3 — Step 3.3:** Temel CSS dosyalarının (`css/style.css`, `css/responsive.css`) ve JavaScript modül iskeletlerinin (`js/data/books.js`, `js/data/seed.js`, `js/utils.js`, `js/storage.js`, `js/libraryService.js`, `js/pages/*.js`) oluşturulması.
- **Onay Durumu:** **Henüz onaylanmadı (Kullanıcı onayı bekleniyor).**

---

## 7. Git Status

- **Aktif Branch:** `main`
- **Remote (`origin`):** `https://github.com/GorkemSay/cen227-library-project.git` (Private)
- **Son Başarılı Commit:** `Initial project setup and HTML page skeletons` (Step 3.2 sonu itibarıyla tüm mevcut dosyalar commitlendi)
- **Son Başarılı Push:** Henüz push yapılmadı (Kullanıcı isteği üzerine yalnızca yerel commit alındı).
- **Çalışma Dizini:** Temiz (Clean working tree)
