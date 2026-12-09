export type Locale = "ar";

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    subtitle: string;
    features: string;
    guide: string;
    plans: string;
    faq: string;
    subscribeCta: string;
    playStoreReady: string;
    playStoreSoon: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    playStoreSoonHint: string;
    trustItems: string[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      id: "customer" | "transaction" | "currency" | "pdf" | "security";
      step: string;
      title: string;
      shortDesc: string;
      bullets: string[];
    }[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      badge: string;
      title: string;
      description: string;
      highlight?: string;
    }[];
  };
  plans: {
    eyebrow: string;
    title: string;
    subtitle: string;
    trial: {
      badge: string;
      title: string;
      priceLabel: string;
      description: string;
      features: string[];
      note: string;
    };
    pro: {
      badge: string;
      title: string;
      priceLabel: string;
      description: string;
      features: string[];
      cta: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  finalCta: {
    title: string;
    description: string;
    whatsappBtn: string;
    playSoonBtn: string;
    playLiveBtn: string;
  };
  footer: {
    tagline: string;
    privacy: string;
    contact: string;
    copyright: string;
  };
}
