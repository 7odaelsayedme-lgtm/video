// All on-screen text lives here; edit freely or override from Remotion Studio.
export const adCopy = {
  hook: ["فكرتك", "تستاهل", "تتشاف"],
  problemTop: ["كل يوم", "آلاف الفيديوهات"],
  problemBottom: ["والعادي منها", "بيعدّي"],
  revealTop: "إحنا بنحرّكها",
  revealTitle: ["موشن", "جرافيك"],
  revealBadge: "يوقّف السكرول",
  servicesTitle: "بنعملك",
  services: [
    { icon: "megaphone", title: "إعلانات سوشيال ميديا", caption: "تبيع من أول ثانية" },
    { icon: "play", title: "فيديو شرح منتج", caption: "يوصّل فكرتك في دقيقة" },
    { icon: "sparkle", title: "لوجو متحرك", caption: "هوية تفضل في الذاكرة" },
    { icon: "phone", title: "ريلز وتيك توك", caption: "محتوى مقاس الموبايل" },
  ] as { icon: IconName; title: string; caption: string }[],
  processTitle: "من الفكرة للفيديو",
  steps: [
    { title: "الفكرة", caption: "بنفهم هدفك وجمهورك" },
    { title: "السكريبت", caption: "رسالة واضحة ومختصرة" },
    { title: "التصميم", caption: "ستايل على مقاس البراند" },
    { title: "الأنيميشن", caption: "حركة تشد العين" },
  ],
  brand: "yeqai",
  // Still logo (transparent PNG) for the corner mark, and the 3D reveal clip for the end card.
  // Set logo to null to fall back to a plain "yeqai" wordmark.
  logo: "brand/yeqai-logo.png" as string | null,
  logoReveal: "brand/yeqai-emblem-reveal.mp4",
  ctaQuestion: "عندك فكرة؟",
  ctaLine: "يلا نحرّكها",
  ctaButton: "ابعتلنا دلوقتي",
  handle: "@yeqai",
  // Shown under the button on the end card; null hides it.
  website: "yeqai.com" as string | null,
};

export type IconName = "megaphone" | "play" | "sparkle" | "phone";
export type AdCopy = typeof adCopy;
