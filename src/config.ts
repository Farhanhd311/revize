export const site = {
  name: "Revize",
  whatsapp: "6285213252639", // format 62..., tanpa + dan spasi
  email: "revizecre@gmail.com",
  instagram: "revize.cre",
  tiktok: "revize.cre",
  area: "Seluruh Indonesia (online)", // TODO: area layanan final
};

export const nav = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  // TODO: tambahkan lagi { label: "Portofolio", href: "/portofolio" } setelah ada contoh website dan halaman daftarnya
  { label: "Tentang", href: "/tentang" },
];

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
