// Bilingual helpers. Indonesian is the default (unprefixed URLs), English lives under /en.
export type Lang = "id" | "en";
export type L<T = string> = { id: T; en: T };

export const getLang = (locale: string | undefined): Lang => (locale === "en" ? "en" : "id");

// Pages that exist in both languages; anything else switches to the other language's home.
const translated = ["/", "/layanan", "/portofolio", "/tentang"];
const hasTranslation = (base: string) => translated.includes(base) || base.startsWith("/portofolio/");

// "/layanan#bandingkan" -> "/en/layanan#bandingkan" for English
export const href = (lang: Lang, path: string) => (lang === "en" ? `/en${path === "/" ? "/" : path}` : path);

// Current URL without the /en prefix, e.g. "/en/layanan/" -> "/layanan"
export const basePath = (pathname: string) => pathname.replace(/^\/en(?=\/|$)/, "").replace(/(.)\/$/, "$1") || "/";

export const isTranslated = (pathname: string) => hasTranslation(basePath(pathname));

// Same page in the other language, for the language switcher
export const switchHref = (pathname: string, to: Lang) => {
  const base = basePath(pathname);
  return href(to, hasTranslation(base) ? base : "/");
};

// Deep-resolves every { id, en } leaf to one language, so data files can hold both side by side.
export type Localized<T> = T extends L<infer U>
  ? U
  : T extends (infer E)[]
    ? Localized<E>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

const isL = (v: unknown): v is L<unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 2 && "id" in v && "en" in v;

export function localize<T>(value: T, lang: Lang): Localized<T> {
  if (isL(value)) return value[lang] as Localized<T>;
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as Localized<T>;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)])) as Localized<T>;
  return value as Localized<T>;
}
