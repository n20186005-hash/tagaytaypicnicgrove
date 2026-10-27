function resolveSite(): string {
  const raw =
    (typeof process !== 'undefined' ? process.env.CURRENT_SITE_DOMAIN : undefined) ||
    (import.meta.env.CURRENT_SITE_DOMAIN as string | undefined) ||
    'tagaytaypicnicgrove.com';
  if (!raw) return '';
  const host = String(raw).replace(/^https?:\/\//, '').replace(/\/+$/, '');
  return `https://${host}`;
}

export const SITE_URL = resolveSite();

export const siteConfig = {
  name: 'Tagaytay Picnic Grove',
  // 默认 Meta 方案（G1，CTR 优先 + 2026 时效词前置）。
  // 备选方案见下方注释，可按季节/GSC 实验切换：
  //   G2: title 'Picnic Grove Tagaytay Guide 2026: Fees & Hours'
  //       desc  'See 2026 entrance, cottage & zipline rates, opening hours, parking fee, pet rules and how to commute from Manila. Taal Volcano views.'
  //   G3: title 'Picnic Grove Tagaytay (2026): Entrance Fee & Hours'
  //       desc  'How much is the entrance, cottage & zipline at Picnic Grove Tagaytay in 2026? Hours, parking fee and pet policy.'
  title: 'Tagaytay Picnic Grove 2026: Fees, Hours & Cottage Rates',
  description:
    '2026 entrance & cottage fees, opening hours, zipline & horseback prices, parking and pet policy. Directions from Manila.',
  url: SITE_URL,
  lang: 'en',
  locale: 'en_PH',
  ga4Id: 'G-HXM22WWPKP',
};

export const mapsUrl = 'https://maps.app.goo.gl/oM7D9qUjFvZbXdNj8';

export const mapsEmbedSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6892.000895515365!2d120.99521997701623!3d14.124716086307176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd7a1a6c9c60b7%3A0xf6fa7952c4afb554!2sTagaytay%20Picnic%20Grove!5e1!3m2!1sen!2sph!4v1786428741465!5m2!1sen!2sph';

/**
 * 单景点 SEO 实体绑定配置表
 * 变量与站点实体的对应关系集中在此，避免在各处硬编码。
 */
export const entity = {
  domainName: 'tagaytaypicnicgrove.com',
  fullName: 'Tagaytay Picnic Grove',
  shortName: 'Picnic Grove Tagaytay',
  cityName: 'Tagaytay City',
  stateProvince: 'Cavite',
  countryName: 'Philippines',
  countryCode: 'PH',
  postalCode: '4120',
  latitude: 14.1247161,
  longitude: 120.9977949,
  plusCode: '4XFX+V4 Tagaytay, Cavite',
  nearbyLandmark1: "People\u2019s Park in the Sky",
  nearbyLandmark2: 'Sky Ranch Tagaytay',
  govtTourismUrl: 'https://www.tagaytay.gov.ph/tourism.html',
  govtTourismLabel: 'Tagaytay City / Cavite Official Tourism Portal',
  phivolcsUrl: 'https://www.phivolcs.dost.gov.ph/',
} as const;

/**
 * 谷歌地图评价同步信息
 * 说明：评分与评价数仅用于页面展示（E-E-A-T 引用来源），
 * 不写入 JSON-LD 结构化数据，以符合 Google 关于第三方评价内容的规定。
 */
export const googleReviews = {
  ratingValue: '4.4',
  ratingValueDisplay: '4.4',
  reviewCount: '12642',
  reviewCountDisplay: '12,642',
  /** 同步时间（中文标注，与页面来源说明保持一致） */
  syncedAt: '2026-10-18',
  syncedAtEn: '2026-10-18',
  sourceName: 'Google Maps',
  sourceUrl: mapsUrl,
  /** 页面展示用的来源说明（页面可见，不入 JSON-LD） */
  attribution: 'Google Maps rating and review-count snapshot checked 2026-10-18; figures may change.',
  attributionShort:
    'Google Maps snapshot · checked 2026-10-18 · view current reviews ↗',
  viewAllLabel: '在谷歌地图查看全部评价',
} as const;

export const attraction = {
  name: 'Tagaytay Picnic Grove',
  alternateName: 'Picnic Grove Tagaytay',
  description:
    'A scenic hilltop park on Tagaytay Ridge with panoramic views of Taal Lake and Taal Volcano, featuring picnic cottages, zipline, cable car, horseback riding, and eco-trails.',
  area: 'Approximately 13.5 hectares of rolling terrain',
  lat: 14.1247161,
  lng: 120.9977949,
  /** 与 googleReviews 保持一致；仅用于页面展示，不进 JSON-LD */
  ratingValue: '4.4',
  reviewCount: '12642',
  priceRange: '₱₱',
  isAccessibleForFree: false,
  address: {
    streetAddress: 'Tagaytay-Calamba Road, Barangay Sungay South',
    addressLocality: 'Tagaytay City',
    addressRegion: 'Cavite',
    postalCode: '4120',
    addressCountry: 'PH',
  },
  openingHours: {
    weekday: 'Mon–Fri 08:00–20:00 · Sat 09:00–21:00 · Sun 07:00–20:00',
    opens: '08:00',
    closes: '20:00',
    note: 'Google Maps lists Monday–Friday 8 AM–8 PM, Saturday 9 AM–9 PM, and Sunday 7 AM–8 PM (checked 2026-10-18). Holiday hours, activity counters and temporary closures can differ; confirm before travelling.',
  },
};
