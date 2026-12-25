/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "Off Duty",
  /** Default title. */
  title: "Off Duty 오프 듀티 | 모델 에이전시",
  /** Default description for search results and OG. */
  description: "카메라가 꺼진 뒤에 더 오래 보게 되는 얼굴들. 필름에서 마음에 드는 사람에게 동그라미를 치고 섭외를 문의하세요.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
