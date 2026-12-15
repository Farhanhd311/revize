// Single source for packages, add-ons, maintenance and renewals (from LAYANAN.md).
// Text sits as { id, en } pairs; numbers are shared. Read it through getPackages(lang).
import { localize, type L, type Lang } from "../i18n";

// false hides every price on the site (cards fall back to "Tanya harga paket ini").
export const SHOW_PRICES = true;
// Intro price for the first 5 clients; set to false once that quota is used up.
export const INTRO_PRICING = true;

export const rupiah = (n: number, lang: Lang = "id") => `Rp ${n.toLocaleString(lang === "en" ? "en-US" : "id-ID")}`;

type Package = {
  id: string;
  name: L;
  short: L;
  body: L;
  fit: L;
  icon: string;
  introPrice?: number;
  price?: number;
  renewal?: number; // hosting part per year; the address from `domains` is added on top
  duration: L;
  revisions?: number;
  recommended?: boolean;
  features: L<string[]>;
};

const packages: Package[] = [
  {
    id: "start",
    name: { id: "Revize Start", en: "Revize Start" },
    short: { id: "Start", en: "Start" },
    body: {
      id: "Landing page (website satu halaman) ibarat brosur digital: pengunjung cukup scroll, lalu chat Anda di WhatsApp.",
      en: "A landing page (a one-page website) works like a digital brochure: visitors just scroll, then chat with you on WhatsApp.",
    },
    fit: { id: "acara, promosi, atau Anda yang baru mulai online", en: "events, promotions, or anyone just getting online" },
    icon: "M12 3v3M12 18v3M3 12h3M18 12h3M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z",
    introPrice: 1_000_000,
    price: 1_500_000,
    renewal: 515_000,
    duration: { id: "3–5 hari kerja", en: "3–5 working days" },
    revisions: 2,
    features: {
      id: [
        "1 halaman panjang, pengunjung cukup scroll",
        "Tampilan sesuai warna dan logo Anda",
        "Tombol chat WhatsApp dan peta lokasi",
        "Alamat website sendiri selama 1 tahun",
        "Terdaftar di Google",
      ],
      en: [
        "1 long page, visitors just scroll",
        "Design that matches your colors and logo",
        "WhatsApp chat button and location map",
        "Your own website address for 1 year",
        "Listed on Google",
      ],
    },
  },
  {
    id: "profil",
    name: { id: "Revize Profil", en: "Revize Profile" },
    short: { id: "Profil", en: "Profile" },
    body: {
      id: "Company profile atau profil organisasi (website beberapa halaman) ibarat ruang pamer: semua tentang Anda tersusun rapi dan terlihat resmi.",
      en: "A company or organization profile (a multi-page website) works like a showroom: everything about you, neatly arranged and official.",
    },
    fit: { id: "perusahaan, organisasi, komunitas, dan penyedia jasa", en: "companies, organizations, communities, and service providers" },
    icon: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 9h18",
    introPrice: 2_500_000,
    price: 3_500_000,
    renewal: 665_000,
    duration: { id: "7–14 hari kerja", en: "7–14 working days" },
    revisions: 3,
    recommended: true,
    features: {
      id: [
        "Semua isi Start",
        "Hingga 6 halaman: Beranda, Tentang, Layanan, Galeri, FAQ, Kontak",
        "Bantuan menyusun kata-kata di website",
        "Form kontak yang langsung masuk ke email",
        "Laporan jumlah pengunjung",
        "Gratis perawatan 1 bulan",
      ],
      en: [
        "Everything in Start",
        "Up to 6 pages: Home, About, Services, Gallery, FAQ, Contact",
        "Help writing the words on your website",
        "Contact form that goes straight to your email",
        "Visitor count reports",
        "1 month of free maintenance",
      ],
    },
  },
  {
    id: "katalog",
    name: { id: "Revize Katalog", en: "Revize Catalog" },
    short: { id: "Katalog", en: "Catalog" },
    body: {
      id: "Katalog online ibarat etalase toko: semua produk tampil lengkap, pembeli tinggal pesan lewat WhatsApp.",
      en: "An online catalog works like a shop window: every product on display, and buyers order through WhatsApp.",
    },
    fit: { id: "toko, brand, atau komunitas yang menjual banyak produk", en: "shops, brands, or communities that sell many products" },
    icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    introPrice: 4_500_000,
    price: 6_000_000,
    renewal: 865_000,
    duration: { id: "14–21 hari kerja", en: "14–21 working days" },
    revisions: 3,
    features: {
      id: [
        "Semua isi Profil",
        "Katalog hingga 50 produk, lengkap dengan foto dan harga",
        "Tombol \"Pesan via WhatsApp\" di setiap produk",
        "Ganti produk, harga, dan foto sendiri lewat HP",
        "Pelatihan singkat cara memakainya",
        "Gratis perawatan 2 bulan",
      ],
      en: [
        "Everything in Profile",
        "Catalog of up to 50 products, with photos and prices",
        "\"Order via WhatsApp\" button on every product",
        "Change products, prices, and photos yourself from your phone",
        "A short training on how to use it",
        "2 months of free maintenance",
      ],
    },
  },
  {
    id: "custom",
    name: { id: "Revize Custom", en: "Revize Custom" },
    short: { id: "Custom", en: "Custom" },
    body: {
      id: "Website dengan fitur khusus, misalnya pengunjung booking jadwal, daftar jadi anggota, atau bayar langsung di website.",
      en: "A website with special features, such as visitors booking a time slot, signing up as members, or paying right on the website.",
    },
    fit: { id: "kebutuhan yang belum tercakup di paket lain", en: "needs the other packages don't cover" },
    icon: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z",
    duration: { id: "Sesuai kebutuhan", en: "Depends on your needs" },
    features: {
      id: [
        "Booking jadwal online",
        "Bayar langsung di website",
        "Akun untuk pelanggan atau anggota",
        "Dua bahasa",
        "Terhubung dengan sistem yang sudah Anda pakai",
        "Joki project website kuliah",
      ],
      en: [
        "Online appointment booking",
        "Payments right on the website",
        "Accounts for customers or members",
        "Two languages",
        "Connected to the systems you already use",
        "College website projects",
      ],
    },
  },
  {
    // Personal package, not for businesses: own card, kept out of the comparison table.
    // TODO: konfirmasi isi fitur, lama pengerjaan, jatah revisi, dan berapa lama link aktif.
    id: "ucapan",
    name: { id: "Website Ucapan", en: "Greeting Website" },
    short: { id: "Ucapan", en: "Greeting" },
    body: {
      id: "Kejutan manis dalam bentuk website untuk orang tersayang. Isinya ucapan, foto kenangan, dan lagu favorit kalian.",
      en: "A sweet surprise for someone you love, in the form of a website. Filled with your message, favorite photos, and your song.",
    },
    fit: { id: "ulang tahun, anniversary, wisuda, hari ibu", en: "birthdays, anniversaries, graduations, Mother's Day" },
    icon: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
    introPrice: 99_000, // promo price; price is shown struck through
    price: 149_000,
    duration: { id: "1–2 hari", en: "1–2 days" },
    revisions: 1,
    features: {
      id: [
        "Halaman ucapan dengan nama dan foto orang tersayang",
        "Galeri foto kenangan kalian",
        "Musik latar lagu pilihan Anda",
        "Hitung mundur ke hari spesialnya",
        "Link pribadi, tinggal kirim lewat WhatsApp",
      ],
      en: [
        "A message page with your loved one's name and photo",
        "A gallery of your favorite memories",
        "Background music with a song you choose",
        "A countdown to their special day",
        "A private link, ready to send over WhatsApp",
      ],
    },
  },
];

// The three fixed packages, compared side by side (Custom is quoted per project).
const fixedPackages = packages.slice(0, 3);

// true = included, false = not included, { id, en } = shown as text
const comparison: { label: L; values: (boolean | L)[] }[] = [
  {
    label: { id: "Jumlah halaman", en: "Number of pages" },
    values: [
      { id: "1 halaman panjang (hingga 7 bagian)", en: "1 long page (up to 7 sections)" },
      { id: "Hingga 6 halaman", en: "Up to 6 pages" },
      { id: "Hingga 8 halaman + halaman produk", en: "Up to 8 pages + product pages" },
    ],
  },
  { label: { id: "Desain dibuat khusus untuk Anda, dengan animasi", en: "Custom design made for you, with animation" }, values: [true, true, true] },
  { label: { id: "Tampil rapi di HP", en: "Looks great on phones" }, values: [true, true, true] },
  { label: { id: "Tombol WhatsApp dan peta lokasi", en: "WhatsApp button and location map" }, values: [true, true, true] },
  {
    label: { id: "Alamat website sendiri (tahun pertama)", en: "Your own website address (first year)" },
    values: [
      { id: ".com atau .my.id", en: ".com or .my.id" },
      { id: ".com atau .co.id", en: ".com or .co.id" },
      { id: ".com atau .co.id", en: ".com or .co.id" },
    ],
  },
  { label: { id: "Terdaftar di Google", en: "Listed on Google" }, values: [true, true, true] },
  { label: { id: "Setiap halaman diatur supaya mudah ditemukan Google", en: "Every page set up to be easy to find on Google" }, values: [false, true, true] },
  { label: { id: "Bantuan menyusun kata-kata", en: "Help with writing the words" }, values: [false, { id: "Dasar", en: "Basic" }, { id: "Dasar", en: "Basic" }] },
  { label: { id: "Form kontak yang masuk ke email", en: "Contact form that goes to your email" }, values: [false, true, true] },
  { label: { id: "Laporan jumlah pengunjung", en: "Visitor count reports" }, values: [false, true, true] },
  { label: { id: "Katalog produk + pesan via WhatsApp", en: "Product catalog + order via WhatsApp" }, values: [false, false, { id: "Hingga 50 produk", en: "Up to 50 products" }] },
  { label: { id: "Ganti produk, harga, dan foto sendiri lewat HP", en: "Change products, prices, and photos yourself from your phone" }, values: [false, false, true] },
  {
    label: { id: "Jatah revisi (permintaan perubahan)", en: "Revisions included (change requests)" },
    values: fixedPackages.map((p) => ({ id: `${p.revisions}x`, en: `${p.revisions}x` })),
  },
  {
    label: { id: "Perawatan gratis setelah online", en: "Free maintenance after launch" },
    values: [false, { id: "1 bulan", en: "1 month" }, { id: "2 bulan", en: "2 months" }],
  },
  { label: { id: "Waktu pengerjaan", en: "Turnaround time" }, values: fixedPackages.map((p) => p.duration) },
];

// price: number = rupiah, { id, en } = shown as is
const addons: { name: L; note: L; price: number | L; from?: boolean; unit?: L }[] = [
  {
    name: { id: "Halaman tambahan", en: "Extra page" },
    note: { id: "Untuk paket Profil dan Katalog.", en: "For the Profile and Catalog packages." },
    price: 350_000,
    unit: { id: "/ halaman", en: "/ page" },
  },
  {
    name: { id: "Fitur edit isi sendiri", en: "Edit-it-yourself feature" },
    note: { id: "Ganti teks dan foto sendiri lewat HP. Untuk paket Start dan Profil.", en: "Change text and photos yourself from your phone. For the Start and Profile packages." },
    price: 1_000_000,
  },
  {
    name: { id: "Produk tambahan di katalog", en: "Extra catalog products" },
    note: { id: "Untuk katalog dengan lebih dari 50 produk.", en: "For catalogs with more than 50 products." },
    price: 300_000,
    unit: { id: "/ 25 produk", en: "/ 25 products" },
  },
  {
    name: { id: "Penulisan semua teks website", en: "Full website copywriting" },
    note: { id: "Kami tulis semua kata-kata website dari wawancara singkat dengan Anda.", en: "We write all the words on your website, based on a short interview with you." },
    price: 500_000,
  },
  {
    name: { id: "Desain logo", en: "Logo design" },
    note: { id: "2 pilihan desain, 2x revisi, file siap pakai.", en: "2 design options, 2 revisions, ready-to-use files." },
    price: 750_000,
  },
  {
    name: { id: "Paket identitas brand", en: "Brand identity package" },
    note: { id: "Logo, warna, jenis huruf, dan panduan singkat cara memakainya.", en: "Logo, colors, typefaces, and a short guide on how to use them." },
    price: 1_500_000,
  },
  {
    name: { id: "Muncul di Google Maps", en: "Show up on Google Maps" },
    note: { id: "Kami siapkan profil Anda di Google Maps (Google Business Profile).", en: "We set up your profile on Google Maps (Google Business Profile)." },
    price: 250_000,
  },
  {
    name: { id: "Email dengan alamat sendiri", en: "Email at your own address" },
    note: { id: "Contoh: halo@namaanda.com. Biaya langganan dibayar langsung ke penyedia.", en: "For example: hello@yourname.com. The subscription is paid directly to the provider." },
    price: 250_000,
  },
  {
    // TODO: konfirmasi durasi video, jumlah revisi, dan siapa yang menyiapkan bahan (foto/klip).
    name: { id: "Video iklan", en: "Advertising video" },
    note: { id: "Video promosi untuk media sosial atau iklan online.", en: "A promotional video for social media or online ads." },
    price: 199_000,
    unit: { id: "/ video", en: "/ video" },
  },
  {
    // TODO: konfirmasi batas jumlah produk.
    name: { id: "Katalog di WhatsApp Business", en: "WhatsApp Business catalog" },
    note: { id: "Produk Anda tampil langsung di profil WhatsApp. Terpisah dari katalog di website.", en: "Your products show right on your WhatsApp profile. Separate from the website catalog." },
    price: 50_000,
  },
  {
    name: { id: "Dua bahasa", en: "Two languages" },
    note: { id: "Website dalam bahasa Indonesia dan Inggris.", en: "Your website in Indonesian and English." },
    price: 1_500_000,
  },
  {
    name: { id: "Booking jadwal online", en: "Online appointment booking" },
    note: { id: "Pengunjung pilih jadwal sendiri. Cocok untuk layanan, kelas, atau konsultasi.", en: "Visitors pick their own time slot. Great for services, classes, or consultations." },
    price: 2_500_000,
    from: true,
  },
  {
    name: { id: "Bayar langsung di website", en: "Payments on your website" },
    note: { id: "Pengunjung bisa bayar online. Biaya per transaksi ditanggung pemilik website.", en: "Visitors can pay online. Per-transaction fees are paid by the website owner." },
    price: 3_000_000,
    from: true,
  },
  {
    name: { id: "Revisi tambahan", en: "Extra revision" },
    note: { id: "Di luar jatah revisi paket.", en: "Beyond the revisions included in your package." },
    price: 150_000,
    unit: { id: "/ revisi", en: "/ revision" },
  },
  {
    name: { id: "Pengerjaan kilat", en: "Express delivery" },
    note: { id: "Waktu pengerjaan dipangkas sekitar separuh.", en: "Turnaround time cut by about half." },
    price: { id: "+30% dari harga paket", en: "+30% of the package price" },
  },
];

const care: { name: L; price: number; features: L<string[]> }[] = [
  {
    name: { id: "Rawat Dasar", en: "Basic Care" },
    price: 150_000,
    features: {
      id: [
        "Perpanjangan alamat dan tempat website kami urus",
        "Kami cek website tetap bisa dibuka setiap hari",
        "Cadangan data setiap bulan",
        "1 perubahan kecil per bulan, misalnya ganti teks atau foto",
      ],
      en: [
        "We handle renewing your website address and hosting",
        "We check every day that your website is up",
        "Monthly data backups",
        "1 small change per month, like updating text or a photo",
      ],
    },
  },
  {
    name: { id: "Rawat Plus", en: "Care Plus" },
    price: 350_000,
    features: {
      id: [
        "Semua isi Rawat Dasar",
        "Hingga 4 perubahan per bulan",
        "Laporan jumlah pengunjung setiap bulan",
        "Balasan WhatsApp lebih cepat (1 hari kerja)",
        "Cek kecepatan dan perbaikan kecil",
      ],
      en: [
        "Everything in Basic Care",
        "Up to 4 changes per month",
        "Monthly visitor count reports",
        "Faster WhatsApp replies (1 working day)",
        "Speed checks and small fixes",
      ],
    },
  },
];

// Yearly renewal per address; the client's yearly total is the package's `renewal` plus one of these.
// Provider list prices before PPN 11%, checked 7 Dec 2026. `for` = package ids that offer the address.
const domains: { ext: string; price: number; for: string[]; note: L }[] = [
  { ext: ".my.id", price: 35_000, for: ["start"], note: { id: "", en: "" } },
  { ext: ".com", price: 235_000, for: ["start", "profil", "katalog"], note: { id: "", en: "" } },
  { ext: ".co.id", price: 300_000, for: ["profil", "katalog"], note: { id: "Butuh dokumen usaha (NIB atau NPWP).", en: "Needs business documents (NIB or NPWP)." } },
];

export const getPackages = (lang: Lang) =>
  localize({ packages, fixedPackages, comparison, addons, care, domains }, lang);
