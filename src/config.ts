export const site = {
  name: "Revize",
  whatsapp: "6285213252639", // format 62..., tanpa + dan spasi
  email: "revizecre@gmail.com",
  instagram: "revize.cre",
  tiktok: "revize.cre",
  area: { id: "Seluruh Indonesia (online)", en: "All of Indonesia (online)" }, // TODO: area layanan final
};

export const nav = [
  { label: { id: "Beranda", en: "Home" }, href: "/" },
  { label: { id: "Layanan", en: "Services" }, href: "/layanan" },
  { label: { id: "Portofolio", en: "Portfolio" }, href: "/portofolio" },
  { label: { id: "Tentang", en: "About" }, href: "/tentang" },
];

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
