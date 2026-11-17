/**
 * Centralized initial catalog dataset.
 * Each book strictly follows the Book data model without storing derived
 * fields like `availableCopies` (computed dynamically in libraryService.js).
 *
 * Cover assets are stored locally under `assets/covers/` with explicit intrinsic
 * dimensions to prevent layout shift (CLS) and avoid runtime external requests.
 */
export const INITIAL_BOOKS = [
  {
    id: "book-001",
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    publisher: "Prentice Hall",
    publicationYear: 2008,
    category: "Yazılım Mühendisliği",
    pageCount: 464,
    language: "İngilizce",
    description:
      "Okunabilir, sürdürülebilir ve test edilebilir yazılım geliştirme ilkelerini somut örnekler ve pratik kurallarla açıklayan temel yazılım mühendisliği kaynağı.",
    totalCopies: 3,
    coverImage: "assets/covers/book-001.jpg",
    coverWidth: 377,
    coverHeight: 500,
  },
  {
    id: "book-002",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen, Charles E. Leiserson",
    isbn: "978-0262046305",
    publisher: "MIT Press",
    publicationYear: 2022,
    category: "Bilgisayar Bilimleri",
    pageCount: 1312,
    language: "İngilizce",
    description:
      "Veri yapıları, sıralama, çizge algoritmaları ve karmaşıklık analizi konularını matematiksel titizlikle ele alan kapsamlı bilgisayar bilimleri başvuru kitabı.",
    totalCopies: 2,
    coverImage: "assets/covers/book-002.jpg",
    coverWidth: 439,
    coverHeight: 500,
  },
  {
    id: "book-003",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    isbn: "978-1449373320",
    publisher: "O'Reilly Media",
    publicationYear: 2017,
    category: "Bilgisayar Bilimleri",
    pageCount: 611,
    language: "İngilizce",
    description:
      "Modern dağıtık sistemlerin, veri tabanlarının, replikasyon ve tutarlılık modellerinin mimari temellerini derinlemesine inceleyen rehber.",
    totalCopies: 2,
    coverImage: "assets/covers/book-003.jpg",
    coverWidth: 381,
    coverHeight: 500,
  },
  {
    id: "book-004",
    title: "The Pragmatic Programmer",
    author: "David Thomas, Andrew Hunt",
    isbn: "978-0135957059",
    publisher: "Addison-Wesley",
    publicationYear: 2019,
    category: "Yazılım Mühendisliği",
    pageCount: 352,
    language: "İngilizce",
    description:
      "Yazılım geliştirme sürecinde esnek düşünmeyi, kod kalitesini ve mesleki sorumluluğu ön plana çıkaran modern klasik.",
    totalCopies: 3,
    coverImage: "assets/covers/book-004.jpg",
    coverWidth: 382,
    coverHeight: 500,
  },
  {
    id: "book-005",
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    isbn: "978-1593279509",
    publisher: "No Starch Press",
    publicationYear: 2018,
    category: "Web Geliştirme",
    pageCount: 472,
    language: "İngilizce",
    description:
      "JavaScript dilinin temellerini, fonksiyonel programlamayı, DOM manipülasyonunu ve tarayıcı API'lerini uygulamalı projelerle öğreten kitap.",
    totalCopies: 1,
    coverImage: "assets/covers/book-005.jpg",
    coverWidth: 378,
    coverHeight: 500,
  },
  {
    id: "book-006",
    title: "HTML and CSS: Design and Build Websites",
    author: "Jon Duckett",
    isbn: "978-1118008188",
    publisher: "Wiley",
    publicationYear: 2011,
    category: "Web Geliştirme",
    pageCount: 490,
    language: "İngilizce",
    description:
      "Semantik HTML5 yapısı ve modern CSS tasarım prensiplerini görsel örneklerle sade biçimde anlatan başlangıç ve orta düzey kaynak.",
    totalCopies: 4,
    coverImage: "assets/covers/book-006.jpg",
    coverWidth: 385,
    coverHeight: 484,
  },
  {
    id: "book-007",
    title: "Saatleri Ayarlama Enstitüsü",
    author: "Ahmet Hamdi Tanpınar",
    isbn: "978-9759955762",
    publisher: "Dergâh Yayınları",
    publicationYear: 1961,
    category: "Türk Edebiyatı",
    pageCount: 382,
    language: "Türkçe",
    description:
      "Modernleşme sürecindeki birey ve toplum ikilemini ince bir ironiyle ele alan Türk edebiyatının başyapıtlarından biri.",
    totalCopies: 3,
    coverImage: "assets/covers/book-007.jpg",
    coverWidth: 319,
    coverHeight: 500,
  },
  {
    id: "book-008",
    title: "Kürk Mantolu Madonna",
    author: "Sabahattin Ali",
    isbn: "978-9753638029",
    publisher: "Yapı Kredi Yayınları",
    publicationYear: 1943,
    category: "Türk Edebiyatı",
    pageCount: 160,
    language: "Türkçe",
    description:
      "İnsan ruhunun derinliklerini, yalnızlığı ve içsel çatışmaları sade ama etkileyici bir anlatımla işleyen klasik roman.",
    totalCopies: 4,
    coverImage: "assets/covers/book-008.jpg",
    coverWidth: 321,
    coverHeight: 500,
  },
  {
    id: "book-009",
    title: "Tutunamayanlar",
    author: "Oğuz Atay",
    isbn: "978-9754700114",
    publisher: "İletişim Yayınları",
    publicationYear: 1972,
    category: "Türk Edebiyatı",
    pageCount: 724,
    language: "Türkçe",
    description:
      "Postmodern anlatım teknikleriyle aydın bireyin toplum içindeki yabancılaşmasını sorgulayan Türk edebiyatının dönüm noktası.",
    totalCopies: 2,
    coverImage: "assets/covers/book-009.jpg",
    coverWidth: 333,
    coverHeight: 500,
  },
  {
    id: "book-010",
    title: "1984",
    author: "George Orwell",
    isbn: "978-9750718533",
    publisher: "Can Yayınları",
    publicationYear: 1949,
    category: "Dünya Klasikleri",
    pageCount: 352,
    language: "Türkçe",
    description:
      "Gözetim toplumu, bilgi manipülasyonu ve bireysel özgürlüklerin sınırlarını konu alan distopik edebiyatın en önemli eserlerinden biri.",
    totalCopies: 3,
    coverImage: "assets/covers/book-010.jpg",
    coverWidth: 321,
    coverHeight: 500,
  },
  {
    id: "book-011",
    title: "Suç ve Ceza",
    author: "Fyodor Dostoyevski",
    isbn: "978-9754589023",
    publisher: "Türkiye İş Bankası Kültür Yayınları",
    publicationYear: 1866,
    category: "Dünya Klasikleri",
    pageCount: 687,
    language: "Türkçe",
    description:
      "Vicdan, adalet ve ahlaki sorumluluk kavramlarını Raskolnikov karakteri üzerinden psikolojik derinlikle inceleyen klasik roman.",
    totalCopies: 2,
    coverImage: "assets/covers/book-011.jpg",
    coverWidth: 303,
    coverHeight: 500,
  },
  {
    id: "book-012",
    title: "Kozmos",
    author: "Carl Sagan",
    isbn: "978-9752107830",
    publisher: "Altın Kitaplar",
    publicationYear: 1980,
    category: "Bilim ve Tarih",
    pageCount: 384,
    language: "Türkçe",
    description:
      "Evrenin oluşumundan insanlığın bilim tarihindeki keşif yolculuğuna kadar uzanan ilham verici popüler bilim eseri.",
    totalCopies: 3,
    coverImage: "assets/covers/book-012.jpg",
    coverWidth: 324,
    coverHeight: 500,
  },
  {
    id: "book-013",
    title: "Sapiens: İnsan Türünün Kısa Bir Tarihi",
    author: "Yuval Noah Harari",
    isbn: "978-6055029357",
    publisher: "Kolektif Kitap",
    publicationYear: 2015,
    category: "Bilim ve Tarih",
    pageCount: 412,
    language: "Türkçe",
    description:
      "Bilişsel, tarımsal ve bilimsel devrimler ışığında insanlık tarihinin toplumsal ve kültürel gelişimini anlatan araştırma kitabı.",
    totalCopies: 2,
    coverImage: "assets/covers/book-013.jpg",
    coverWidth: 342,
    coverHeight: 500,
  },
  {
    id: "book-014",
    title: "Sofie'nin Dünyası",
    author: "Jostein Gaarder",
    isbn: "978-9758434572",
    publisher: "Pan Yayıncılık",
    publicationYear: 1991,
    category: "Felsefe",
    pageCount: 592,
    language: "Türkçe",
    description:
      "Antik Yunan'dan modern çağa kadar felsefe tarihini sürükleyici bir kurgu eşliğinde tanıtan roman.",
    totalCopies: 2,
    coverImage: "assets/covers/book-014.jpg",
    coverWidth: 270,
    coverHeight: 392,
  },
];

const COVER_BY_BOOK_ID = new Map(
  INITIAL_BOOKS.map((book) => [
    book.id,
    {
      coverImage: book.coverImage,
      coverWidth: book.coverWidth,
      coverHeight: book.coverHeight,
    },
  ])
);

/**
 * Resolves cover metadata for a book object, falling back to INITIAL_BOOKS by ID
 * so existing LocalStorage records without cover fields still render covers safely
 * without resetting user data.
 * @param {object} book
 * @returns {{ src: string, width: number, height: number, alt: string } | null}
 */
export function getBookCoverMeta(book) {
  if (!book || !book.id) {
    return null;
  }
  const fallback = COVER_BY_BOOK_ID.get(book.id);
  const src = book.coverImage || fallback?.coverImage || "";
  if (!src) {
    return null;
  }
  return {
    src,
    width: Number(book.coverWidth || fallback?.coverWidth || 320),
    height: Number(book.coverHeight || fallback?.coverHeight || 480),
    alt: `${book.title} — ${book.author} kapak görseli`,
  };
}
