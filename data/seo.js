/**
 * All meta titles and descriptions, in one place.
 * Rules: every title AND description starts with the brand; titles ≤ 65 chars,
 * descriptions 140–160 chars; real facts only (no "#1", "best", ratings, "instant").
 * Prices written here as text must be updated when data/pricing.js changes.
 */
export const pageSeo = {
  '/': {
    title: 'Televo IPTV | Premium 4K IPTV for the USA, Canada & Europe',
    description:
      'Televo IPTV streams 50,000+ live channels and 200,000+ movies & series in 4K & Full HD, with TV guide, up to 3 screens, 24/7 WhatsApp help and plans from $35.',
  },
  '/pricing': {
    title: 'Televo IPTV | IPTV Plans from $35: 4K, TV Guide & Up to 3 Screens',
    description:
      'Televo IPTV plans: 3, 6 or 12 months from $35 for 1, 2 or 3 screens. 50,000+ channels, 200,000+ movies & series in 4K, EPG, Xtream & M3U and a free trial.',
  },
  '/features': {
    title: 'Televo IPTV | IPTV Features: 4K, TV Guide, VOD & 3 Screens',
    description:
      'Televo IPTV features: 4K & Full HD streams, a full TV guide, 200,000+ movies & series on demand, Xtream & M3U logins, up to 3 screens and 99.9% server uptime.',
  },
  '/channels': {
    title: 'Televo IPTV | 50,000+ Live Channels in 4K & Full HD',
    description:
      'Televo IPTV channel lineup: 50,000+ live channels with sports, news, kids and entertainment from every region, plus 200,000+ movies & series in 4K & Full HD.',
  },
  '/devices': {
    title: 'Televo IPTV | IPTV on Firestick, Smart TV, MAG, Phone & PC',
    description:
      'Televo IPTV works on Firestick, Android TV, Apple TV, Samsung & LG Smart TVs, MAG boxes, iPhone, Android and Windows PC, with Xtream Codes or M3U logins.',
  },
  '/setup': {
    title: 'Televo IPTV | IPTV Setup Guides: Xtream, M3U & MAG Portal',
    description:
      'Televo IPTV setup guides: install IPTV on Firestick, Android TV, Apple TV, Samsung, LG, Windows and MAG step by step with Xtream Codes, M3U or a portal URL.',
  },
  '/reseller': {
    title: 'Televo IPTV | IPTV Reseller Panel: 120 to 600 Credits',
    description:
      'Televo IPTV reseller program: 120 to 600 credits from $399, your own Xtream panel, free trial lines, 50,000+ channels in 4K for clients and 24/7 WhatsApp help.',
  },
  '/support': {
    title: 'Televo IPTV | 24/7 IPTV Support: Setup, Buffering & Login Help',
    description:
      'Televo IPTV support is open 24/7 on WhatsApp: help with app setup, Xtream and M3U logins, buffering fixes, the TV guide and renewals on every streaming device.',
  },
  '/faq': {
    title: 'Televo IPTV | IPTV FAQ: Plans, Setup, Devices & Free Trial',
    description:
      'Televo IPTV FAQ: answers on plans and screens, free trial, device setup, Xtream and M3U logins, internet speed for 4K, the TV guide, refunds and WhatsApp help.',
  },
  '/about': {
    title: 'Televo IPTV | About Our Premium 4K IPTV Service',
    description:
      'Televo IPTV is a premium 4K IPTV service for the USA, Canada & Europe: 50,000+ channels, 200,000+ movies & series, 99.9% uptime and 24/7 WhatsApp support.',
  },
  '/contact': {
    title: 'Televo IPTV | Contact Us on WhatsApp 24/7 or by Email',
    description:
      'Televo IPTV contact: chat on WhatsApp 24/7 or email us about plans, a free trial, device setup, reseller credits or your account. Fast replies from real staff.',
  },
  '/blog': {
    title: 'Televo IPTV | IPTV Blog: Setup Guides, Players & Fixes',
    description:
      'Televo IPTV blog: practical guides on Firestick setup, IPTV Smarters Pro, the best IPTV players, fixing buffering and streaming live sports in 4K on any screen.',
  },
};

/** One description per device guide (never one template with the device name swapped). */
export const guideSeo = {
  firestick: {
    title: 'Televo IPTV | How to Install IPTV on Firestick – Easy Guide',
    description:
      'Televo IPTV on Firestick & Fire TV: install Downloader, enable unknown apps, add IPTV Smarters or TiviMate and log in with Xtream Codes to watch in 4K.',
  },
  'android-tv': {
    title: 'Televo IPTV | How to Install IPTV on Android TV & Google TV',
    description:
      'Televo IPTV on Android TV & Google TV: get TiviMate or IPTV Smarters from Google Play, add your Xtream or M3U login, load the TV guide and start watching.',
  },
  'apple-tv': {
    title: 'Televo IPTV | How to Install IPTV on Apple TV, iPhone & iPad',
    description:
      'Televo IPTV on Apple TV, iPhone & iPad: download an IPTV player from the App Store, sign in with Xtream Codes and stream 50,000+ channels in 4K & Full HD.',
  },
  'samsung-smart-tv': {
    title: 'Televo IPTV | How to Install IPTV on Samsung Smart TV',
    description:
      'Televo IPTV on Samsung Smart TV (Tizen): install IBO Player, note the MAC address and device key, upload your playlist online and watch without any extra box.',
  },
  'lg-smart-tv': {
    title: 'Televo IPTV | How to Install IPTV on LG Smart TV – Easy Guide',
    description:
      'Televo IPTV on LG Smart TV (webOS): get IBO Player from the LG Content Store, link your playlist with the MAC address and key, then refresh to load channels.',
  },
  windows: {
    title: 'Televo IPTV | How to Install IPTV on Windows PC & Mac',
    description:
      'Televo IPTV on Windows PC & Mac: install IPTV Smarters Pro or VLC, enter your Xtream Codes or M3U playlist link and watch live TV and VOD on your computer.',
  },
  mag: {
    title: 'Televo IPTV | How to Install IPTV on MAG Box – Portal Guide',
    description:
      'Televo IPTV on MAG & Formuler boxes: send us your MAC address, add the portal URL in system settings, reboot and get the full channel list with the TV guide.',
  },
};

export const postSeo = {
  'setup-iptv-firestick-guide': {
    title: 'Televo IPTV | Set Up IPTV on Firestick: Full 2026 Guide',
    description:
      'Televo IPTV Firestick guide: install Downloader, sideload IPTV Smarters or TiviMate, log in with Xtream Codes, fix common errors and tune your Fire TV for 4K.',
  },
  'best-iptv-players': {
    title: 'Televo IPTV | Best IPTV Players for Firestick, TV & Apple',
    description:
      'Televo IPTV compares IPTV players: TiviMate, IPTV Smarters Pro, IBO Player, UHF, XCIPTV and VLC on speed, TV guide, multi-screen and device support.',
  },
  'fix-iptv-buffering-freezing': {
    title: 'Televo IPTV | How to Fix IPTV Buffering & Freezing',
    description:
      'Televo IPTV buffering guide: test your speed, switch to Ethernet, change DNS, adjust player decoder and buffer settings and clear cache to stop freezing.',
  },
  'iptv-smarters-pro-guide': {
    title: 'Televo IPTV | IPTV Smarters Pro Setup & Settings Guide',
    description:
      'Televo IPTV guide to IPTV Smarters Pro: install it on any device, log in with Xtream Codes, load the TV guide, set subtitles and players, and fix login errors.',
  },
  'stream-live-sports-4k-guide': {
    title: 'Televo IPTV | Stream Live Sports in 4K: Speed & Devices',
    description:
      'Televo IPTV sports guide: internet speed, devices, TV settings and player options you need to stream live sports in 4K with smooth motion and less delay.',
  },
};

export const legalSeo = {
  privacy: {
    title: 'Televo IPTV | Privacy Policy',
    description:
      'Televo IPTV privacy policy: what personal data we collect when you order or contact us on WhatsApp or email, how we use and protect it, and your rights.',
  },
  terms: {
    title: 'Televo IPTV | Terms of Service',
    description:
      'Televo IPTV terms of service: the rules for using your IPTV subscription, screen limits per plan, account security, acceptable use and service delivery.',
  },
  refundPolicy: {
    title: 'Televo IPTV | Refund Policy',
    description:
      'Televo IPTV refund policy: when a refund applies for unresolved technical problems, which cases are excluded and how to request one through WhatsApp support.',
  },
  cookies: {
    title: 'Televo IPTV | Cookie Policy',
    description:
      'Televo IPTV cookie policy: the essential cookies and local storage this website uses, why we use them and how to manage or clear them in your browser.',
  },
};
