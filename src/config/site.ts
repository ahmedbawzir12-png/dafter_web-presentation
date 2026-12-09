export const siteConfig = {
  appName: "دفتر الديون",
  appNameEn: "Dafter App",
  packageId: "com.dafterapp.ledger",

  /**
   * ضع رابط تطبيقك على Google Play هنا فور اعتماده ونشره
   * Example: "https://play.google.com/store/apps/details?id=com.dafterapp.ledger"
   */
  playStoreUrl: null as string | null,

  /**
   * رقم التواصل للاشتراك والدعم المباشر عبر واتساب
   */
  whatsappNumber: "967739473030",
  whatsappDisplay: "+967 739 473 030",
  supportEmail: "ahmedbawzyr73@gmail.com",
  privacyPolicyUrl: "https://dafter-79426-privacy.web.app",

  defaultRates: {
    sarToYer: 420,
    usdToYer: 1600,
  },
} as const;

export function getWhatsAppSubscribeUrl(
  customMessage = "مرحباً، أود الاشتراك وتفعيل الحساب الكامل في تطبيق دفتر الديون."
): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}
