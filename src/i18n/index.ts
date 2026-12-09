import { arDictionary } from "./ar";
import type { Locale, SiteDictionary } from "./types";

const dictionaries: Record<Locale, SiteDictionary> = {
  ar: arDictionary,
};

export function getDictionary(locale: Locale = "ar"): SiteDictionary {
  return dictionaries[locale] ?? arDictionary;
}

export function getDirection(locale: Locale = "ar"): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export type { Locale, SiteDictionary };
