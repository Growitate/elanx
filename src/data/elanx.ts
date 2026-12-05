import elanxLogoImg from '../assets/elanx-logo.webp'
import madeInOmanImg from '../assets/made-in-oman.webp'
import heroTrioImg from '../assets/hero-chilled-trio.webp'
import heroMobileTrioImg from '../assets/hero-mobile-trio.webp'
import productsLineupImg from '../assets/products-lineup.webp'
import iconGmailImg from '../assets/icon-gmail.png'
import iconInstagramImg from '../assets/icon-instagram.png'
import iconWhatsappImg from '../assets/icon-whatsapp.png'
import bentoGardenLineupImg from '../assets/bento-garden-lineup.webp'
import bentoTableTrioImg from '../assets/bento-table-trio.webp'
import productsGoldenStackImg from '../assets/products-golden-stack.webp'
import bentoDesertCampaignImg from '../assets/bento-desert-campaign.webp'
import aboutGrowingMapImg from '../assets/about-growing-map.webp'
import bentoCitrusFlatlayImg from '../assets/bento-citrus-flatlay.webp'
import bentoFlatlayImg from '../assets/bento-flatlay-ingredients.webp'
import flavorColaImg from '../assets/flavor-cola.webp'
import flavorLaimoonLimeImg from '../assets/flavor-laimoon-lime.webp'
import flavorOrangeImg from '../assets/flavor-orange.webp'
import flavorBlueberryImg from '../assets/flavor-blueberry.webp'
import flavorCoffeeColaImg from '../assets/flavor-coffee-cola.webp'

export type Page = 'home' | 'products' | 'about'
export type LegalKey = 'privacy' | 'terms' | 'disclaimer'

export const OFFICIAL_EMAIL = 'elanx.beverages@gmail.com'
export const WHATSAPP_NUMBER = '+968 90978626'
export const WHATSAPP_TEL = '+96890978626'

export const EMAIL_INQUIRY_SUBJECT =
  'ElanX Beverages — Product Catalogue, Pricing & Can Orders'

export const EMAIL_INQUIRY_BODY =
  'Hello ElanX Beverages Team,\n\nI’ve been exploring your 248 mL sparkling range (Orange, Cola, Laimoon & Lime, Blueberry, and Coffee) and would like to enquire about ordering ElanX cans.\n\nCould you please share:\n- Pricing per case / carton\n- Minimum order quantity (MOQ) and bulk options\n- Current flavour availability and delivery timelines\n\nLooking forward to connecting with you!'

export const ENQUIRY_INTERESTS = [
  { value: 'retail', label: 'Supermarket & retail stocking' },
  { value: 'hospitality', label: 'Restaurants & cafés' },
  { value: 'wholesale', label: 'Wholesale & bulk can orders' },
  { value: 'flavours', label: 'Product & flavour enquiries' },
] as const

/** Builds a pre-filled mailto: draft URL addressed to the official ElanX email. */
export const emailHref = (
  subject: string = EMAIL_INQUIRY_SUBJECT,
  body: string = EMAIL_INQUIRY_BODY,
): string =>
  `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

/** Builds a Gmail compose URL addressed to the official ElanX email. */
export const gmailWebHref = (
  subject: string = EMAIL_INQUIRY_SUBJECT,
  body: string = EMAIL_INQUIRY_BODY,
): string => {
  const parts = ['view=cm', 'fs=1', `to=${encodeURIComponent(OFFICIAL_EMAIL)}`]
  if (subject) parts.push(`su=${encodeURIComponent(subject)}`)
  if (body) parts.push(`body=${encodeURIComponent(body)}`)
  return `https://mail.google.com/mail/?${parts.join('&')}`
}

/**
 * Detects mobile/tablet browsers, including mobile "Desktop site" mode where browsers
 * spoof a Linux desktop User-Agent while keeping a coarse touch pointer.
 */
export const isMobileDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) return true
  if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return true
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    if (window.matchMedia('(pointer: coarse)').matches) return true
    if (window.matchMedia('(hover: none)').matches && navigator.maxTouchPoints > 0) return true
  }
  return false
}

/**
 * Picks the compose target best suited to the current device:
 * - Mobile/tablet: `mailto:` launches the native Gmail / Mail app compose view.
 * - Desktop: `mail.google.com` compose works even without a desktop mail handler.
 */
export const emailLinkProps = (
  subject: string = EMAIL_INQUIRY_SUBJECT,
  body: string = EMAIL_INQUIRY_BODY,
): { href: string; external: boolean } =>
  isMobileDevice()
    ? { href: emailHref(subject, body), external: false }
    : { href: gmailWebHref(subject, body), external: true }

/** Opens the device-appropriate email compose draft from JS event handlers. */
export const openEmailCompose = (
  subject: string = EMAIL_INQUIRY_SUBJECT,
  body: string = EMAIL_INQUIRY_BODY,
): void => {
  const { href, external } = emailLinkProps(subject, body)
  if (external) {
    const popup = window.open(href, '_blank')
    if (popup) {
      popup.opener = null
      return
    }
  }
  window.location.assign(href)
}

const WHATSAPP_INQUIRY_MESSAGE =
  'Hello ElanX Beverages Team! ✨\n\nI’ve been exploring your signature sparkling range — Orange, Cola, Laimoon & Lime, Blueberry & Coffee Cola — and would love to know more about your products, pricing, and ordering options.\n\nLooking forward to connecting with you!'

export const WHATSAPP_MESSAGES = {
  general: WHATSAPP_INQUIRY_MESSAGE,
  products: WHATSAPP_INQUIRY_MESSAGE,
  contact: WHATSAPP_INQUIRY_MESSAGE,
} as const

/** Builds a pre-filled WhatsApp click-to-chat URL for the official ElanX number. */
export const whatsappHref = (message?: string): string =>
  message
    ? `https://wa.me/96890978626?text=${encodeURIComponent(message)}`
    : 'https://wa.me/96890978626'

export type Flavor = {
  id: string
  code: string
  name: string
  tagline: string
  description: string
  taste: string
  bestFor: string
  pairing: string
  image: string
  cardBg: string
  ctaBg: string
  detailBg: string
  detailText: string
  accent: string
}

export type PillTag = {
  label: string
  bg: string
  color: string
}

export type Testimonial = {
  quote: string
  author: string
  role: string
  bg: string
  color: string
}

export const MEDIA = {
  brandLogo: elanxLogoImg,
  madeInOman: madeInOmanImg,
  gmailLogo: iconGmailImg,
  whatsappLogo: iconWhatsappImg,
  instagramLogo: iconInstagramImg,
  heroCartons: heroTrioImg,
  heroMobileCartons: heroMobileTrioImg,
  productsLineup: productsLineupImg,
  bentoGardenLineup: bentoGardenLineupImg,
  bentoTableTrio: bentoTableTrioImg,
  productsGoldenStack: productsGoldenStackImg,
  bentoDesertCampaign: bentoDesertCampaignImg,
  growingMap: aboutGrowingMapImg,
  bentoCitrusFlatlay: bentoCitrusFlatlayImg,
  bentoFlatlay: bentoFlatlayImg,
}

export const FLAVORS: Flavor[] = [
  {
    id: 'cola',
    code: '01',
    name: 'Cola',
    tagline: 'Rich cola depth. Smooth sparkle. Classic soul.',
    description:
      'A confident, smooth cola pour crafted for crisp everyday refreshment across cafés, dining tables, and chilled grab-and-go coolers.',
    taste: 'Rich · Smooth · Familiar',
    bestFor: 'Everyday enjoyment & meals',
    pairing: 'Chilled over clear ice with lime zest',
    image: flavorColaImg,
    cardBg: '#05054f',
    ctaBg: '#ead4fb',
    detailBg: '#d9b7f4',
    detailText: '#32120a',
    accent: '#eedcfc',
  },
  {
    id: 'laimoon-lime',
    code: '02',
    name: 'Laimoon & Lime',
    tagline: 'Crisp citrus zest. Cool sparkle. Zero dull sips.',
    description:
      'A bright, zesty laimoon and lime refresher built for sunny afternoons, quick resets, and sharp palate-cleansing sparkle.',
    taste: 'Crisp · Tart · Cool',
    bestFor: 'Hot-day refreshment & hospitality',
    pairing: 'Fresh mint sprig and crushed ice',
    image: flavorLaimoonLimeImg,
    cardBg: '#013602',
    ctaBg: '#fff1c2',
    detailBg: '#f8da98',
    detailText: '#3b160d',
    accent: '#fff1c9',
  },
  {
    id: 'orange',
    code: '03',
    name: 'Orange',
    tagline: 'Bright citrus lift. Juicy fizz. Pure sunshine.',
    description:
      'Vibrant orange fizz with a clean, juicy finish designed to energize social hangouts, family tables, and retail displays.',
    taste: 'Zesty · Juicy · Bright',
    bestFor: 'Afternoon resets & family tables',
    pairing: 'Chilled carton with an orange wheel',
    image: flavorOrangeImg,
    cardBg: '#690d02',
    ctaBg: '#ffe0dc',
    detailBg: '#f8a59e',
    detailText: '#3b160d',
    accent: '#ffd8d4',
  },
  {
    id: 'blueberry',
    code: '04',
    name: 'Blueberry',
    tagline: 'Lush berry notes. Playful fizz. Unexpectedly cool.',
    description:
      'Deep, fruity blueberry aroma balanced with lively carbonation for curious sippers and standout café menus.',
    taste: 'Fruity · Lush · Playful',
    bestFor: 'New flavour seekers & cafés',
    pairing: 'Served chilled in tall glassware',
    image: flavorBlueberryImg,
    cardBg: '#013797',
    ctaBg: '#d9effb',
    detailBg: '#b8d9ed',
    detailText: '#32120a',
    accent: '#d9effb',
  },
  {
    id: 'coffee',
    code: '05',
    name: 'Coffee',
    tagline: 'Roasted coffee warmth. Crisp cola fizz. Bold fusion.',
    description:
      'An inventive pairing of roasted coffee richness and classic sparkling cola crafted for late-day momentum and modern menus.',
    taste: 'Roasted · Bold · Smooth',
    bestFor: 'Late-day momentum & creative spaces',
    pairing: 'Over a single large ice cube',
    image: flavorCoffeeColaImg,
    cardBg: '#461103',
    ctaBg: '#f5dfc4',
    detailBg: '#edd3b4',
    detailText: '#32120a',
    accent: '#f7e4cd',
  },
]

export const PILL_ROW_ONE: PillTag[] = [
  { label: 'Five signature flavours', bg: '#fbd0d5', color: '#32120a' },
  { label: 'Orange citrus lift', bg: '#d9ecf8', color: '#32120a' },
  { label: 'Classic Cola depth', bg: '#f6cbd0', color: '#32120a' },
  { label: 'Laimoon & Lime sparkle', bg: '#f5a61c', color: '#32120a' },
  { label: 'Blueberry lush', bg: '#e9d8fb', color: '#32120a' },
  { label: 'Coffee fusion', bg: '#ffe2c4', color: '#32120a' },
  { label: 'Retail & wholesale', bg: '#fce4b8', color: '#32120a' },
  { label: 'Refresh your energy', bg: '#f2dfd0', color: '#32120a' },
]

export const PILL_ROW_TWO: PillTag[] = [
  { label: 'Taste the difference', bg: '#f5a61c', color: '#32120a' },
  { label: 'Cafés & restaurants', bg: '#fbd0d5', color: '#32120a' },
  { label: 'Supermarkets & retail', bg: '#e9d8fb', color: '#32120a' },
  { label: 'Distributor ready', bg: '#f6cbd0', color: '#32120a' },
  { label: 'Young adults & families', bg: '#d9ecf8', color: '#32120a' },
  { label: 'Vibrant can design', bg: '#fce4b8', color: '#32120a' },
  { label: 'Smooth crisp finish', bg: '#ffe2c4', color: '#32120a' },
  { label: 'Chilled hospitality pours', bg: '#f2dfd0', color: '#32120a' },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '“Finally a soft drink range with real personality? Clean packaging, bold citrus and cola notes — our café guests pick ElanX straight off the counter.”',
    author: 'Rezaul Karim',
    role: 'Café & Bistro Owner',
    bg: '#f7dce5',
    color: '#3d170e',
  },
  {
    quote:
      '“We stocked all five ElanX flavours for our supermarket shelves and family weekend events. Coffee and Blueberry moved faster than any classic soda.”',
    author: 'Muhammad Abdullah',
    role: 'Retail & Supermarket Buyer',
    bg: '#f5a61c',
    color: '#3d170e',
  },
  {
    quote:
      '“Laimoon & Lime and Orange have that bright, crisp finish you actually want to finish every drop of — zero heavy syrup feel, pure refreshment.”',
    author: 'Omar Hussain',
    role: 'Hospitality Partner',
    bg: '#d9ecf8',
    color: '#3d170e',
  },
]

export const AUDIENCES = [
  {
    title: 'Young adults & families',
    detail: 'Five playful, approachable flavours made for everyday meals, drives, and gatherings.',
  },
  {
    title: 'Restaurants & cafés',
    detail: 'Distinctive shelf-ready cartons and bold fusions like Coffee that elevate beverage menus.',
  },
  {
    title: 'Supermarkets & retailers',
    detail: 'Colour-coded Tetra Prisma packaging engineered to stand out in chilled coolers.',
  },
  {
    title: 'Distributors & wholesale',
    detail: `Dedicated partner support with direct ordering via email or WhatsApp at ${WHATSAPP_NUMBER}.`,
  },
]

export const LEGAL_CONTENT: Record<LegalKey, { title: string; kicker: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy, with clarity.',
    kicker: 'Privacy policy',
    paragraphs: [
      'ElanX Beverages respects the information you choose to share with us. We use enquiries and contact details only to respond to your request, discuss our products, or support a potential retail or wholesale relationship.',
      `We do not sell personal information. To update or remove information you have shared, email ${OFFICIAL_EMAIL}.`,
    ],
  },
  terms: {
    title: 'Simple terms. Better business.',
    kicker: 'Terms of use',
    paragraphs: [
      'This website introduces ElanX Beverages, its flavour range, and its business contact channels. Product availability, pricing, minimum order quantities, and distribution terms may vary by location and are confirmed directly with our team.',
      'By using this website, you agree to use its content for lawful purposes and not to copy, misuse, or misrepresent ElanX brand materials without permission.',
    ],
  },
  disclaimer: {
    title: 'Good taste, honest detail.',
    kicker: 'Disclaimer',
    paragraphs: [
      'Product descriptions are for brand and flavour communication. Packaging, availability, and product specifications may change as ElanX grows its range and distribution network.',
      `For current retail, wholesale, and distribution information, contact ${OFFICIAL_EMAIL} or ${WHATSAPP_NUMBER}.`,
    ],
  },
}
