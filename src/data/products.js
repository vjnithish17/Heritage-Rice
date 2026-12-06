/**
 * Centralized Product Catalog & Heritage Rice Data
 *
 * IMPORTANT:
 * - All prices below are SAMPLE / DEMO INR prices until confirmed by the client.
 * - USD prices are never hardcoded independently; they are converted dynamically
 *   via CurrencyContext using the configurable exchange rate in src/utils/currency.js.
 * - Descriptions focus strictly on culinary qualities, traditional Tamil village origins,
 *   and grain characteristics without unverified medicinal or health claims.
 */

import sigappuImg from '../assets/images/rice-sigappu-arisi.jpg';
import mapillaiImg from '../assets/images/rice-mapillai-samba.jpg';
import karuppuImg from '../assets/images/rice-karuppu-kavuni.jpg';
import kattuyanamImg from '../assets/images/rice-kattuyanam.jpg';
import seeragaImg from '../assets/images/rice-seeraga-samba.jpg';
import thooyamalliImg from '../assets/images/rice-thooyamalli.jpg';
import kichiliImg from '../assets/images/rice-kichili-samba.jpg';
import poongarImg from '../assets/images/rice-poongar.jpg';

import paddyCloseupImg from '../assets/images/village-farming-wide.jpg';
import cookedBrassImg from '../assets/images/rice-cooked-brass.jpg';
import millingStorageImg from '../assets/images/rice-milling-storage.jpg';

export const RICE_CATEGORIES = [
  'All Varieties',
  'Red Heritage',
  'Black Heirloom',
  'Aromatic Samba',
  'Classic White',
];

export const PRODUCTS = [
  {
    id: 'sigappu-arisi',
    slug: 'sigappu-arisi',
    name: 'Sigappu Arisi',
    englishLabel: 'Traditional Red Rice',
    tamilName: 'சிகப்பு அரிசி',
    category: 'Red Heritage',
    tagline: 'Earthy, unpolished crimson grains with a warm nutty finish.',
    shortDescription:
      'Hand-harvested unpolished red rice prized in Tamil village kitchens for puttu, idiyappam, and hearty everyday meals.',
    description:
      'Sigappu Arisi is a staple of rural Tamil Nadu households, milled lightly so its natural russet-red bran layer remains intact. When steamed, each grain opens with a pleasant chewy bite and an unmistakable roasted-earth aroma that pairs effortlessly with village kuzhambu, coconut milk, and stone-ground chutneys.',
    origin: 'Tirunelveli & Thamirabarani River Basin, Tamil Nadu',
    harvestCycle: '135-day seasonal samba harvest',
    grainProfile: {
      grainType: 'Medium-bold unpolished red grain',
      aroma: 'Toasted husk & warm earth',
      texture: 'Firm, nutty & pleasantly chewy',
      culinaryUses: 'Steamed red puttu, idiyappam, kanji, daily meals',
    },
    characteristics: [
      'Retains its natural deep red outer bran layer through gentle single-hull milling',
      'Sun-dried on woven palmyra mats in small village lots',
      'Clean, nutty taste suited to both sweet coconut preparations and savoury curries',
      'Packed in breathable moisture-barrier kraft pouches after harvest sorting',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '352 kcal',
      carbohydrates: '74.8 g',
      protein: '7.9 g',
      dietaryFiber: '3.6 g',
      fat: '2.1 g',
    },
    cookingInstructions: {
      soakingTime: '30 to 45 minutes in cool water',
      waterRatio: '1 cup rice : 2.5 cups water',
      method:
        'Rinse twice gently without scrubbing away the red bran. Simmer in a heavy-bottomed pot for 22–25 minutes or pressure cook for 3 whistles on medium flame. Allow to rest 10 minutes before fluffing.',
    },
    primaryImage: sigappuImg,
    gallery: [
      { src: sigappuImg, alt: 'Sigappu Arisi red rice grains in a dark wooden bowl' },
      { src: paddyCloseupImg, alt: 'Ripening golden-green Tamil paddy panicles with morning dew' },
      { src: cookedBrassImg, alt: 'Steamed traditional rice served in a brass vessel on banana leaf' },
      { src: millingStorageImg, alt: 'Village sun-drying of harvested paddy grains on woven mats' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 120 },
      { label: '1kg', grams: 1000, priceInr: 220 },
      { label: '5kg', grams: 5000, priceInr: 1020 },
      { label: '10kg', grams: 10000, priceInr: 1940 },
    ],
    featured: true,
    badge: 'Village Classic',
  },
  {
    id: 'mapillai-samba',
    slug: 'mapillai-samba',
    name: 'Mapillai Samba',
    englishLabel: 'Bridegroom Heritage Red Rice',
    tamilName: 'மாப்பிள்ளை சம்பா',
    category: 'Red Heritage',
    tagline: 'Bold terracotta-red grains celebrated in Tamil wedding traditions.',
    shortDescription:
      'An iconic tall-stalked traditional red rice named for the custom of welcoming the bridegroom with a hearty feast.',
    description:
      'Deeply woven into Tamil agrarian folklore, Mapillai Samba grows resiliently in fertile village wetlands, reaching towering heights before harvest. Its bold, rounded russet grains yield a deeply satisfying, full-bodied meal with an earthy sweetness and rich natural broth when slow-cooked.',
    origin: 'Thanjavur & Pudukkottai Villages, Tamil Nadu',
    harvestCycle: '150–160 day traditional long-duration crop',
    grainProfile: {
      grainType: 'Bold, plump terracotta-red grain',
      aroma: 'Warm earthen grain & roasted grain notes',
      texture: 'Hearty, substantial & non-sticky',
      culinaryUses: 'Traditional meals, neeragaram, pongal, kanji, idli batter',
    },
    characteristics: [
      'Cultivated from preserved village seed stock passed across generations',
      'Produces a rich, comforting grain structure that holds shape in slow cooking',
      'Hand-cleaned and gravity-graded for uniform kernel quality',
      'Deep natural colour imparted to traditional fermented morning porridge',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '356 kcal',
      carbohydrates: '75.2 g',
      protein: '8.4 g',
      dietaryFiber: '4.1 g',
      fat: '2.0 g',
    },
    cookingInstructions: {
      soakingTime: '45 to 60 minutes recommended',
      waterRatio: '1 cup rice : 3 cups water',
      method:
        'Soak thoroughly to soften the dense red bran. Cook in an open clay or heavy steel pot until tender, or pressure cook for 3–4 whistles. Strain or absorb water depending on preference.',
    },
    primaryImage: mapillaiImg,
    gallery: [
      { src: mapillaiImg, alt: 'Mapillai Samba reddish-brown rice in an earthen terracotta bowl' },
      { src: paddyCloseupImg, alt: 'Heritage paddy stalks ripening in village morning sun' },
      { src: millingStorageImg, alt: 'Traditional courtyard sun-drying and brass grain measures' },
      { src: cookedBrassImg, alt: 'Freshly steamed traditional rice served on banana leaf' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 145 },
      { label: '1kg', grams: 1000, priceInr: 265 },
      { label: '5kg', grams: 5000, priceInr: 1240 },
      { label: '10kg', grams: 10000, priceInr: 2350 },
    ],
    featured: true,
    badge: 'Signature Heirloom',
  },
  {
    id: 'karuppu-kavuni',
    slug: 'karuppu-kavuni',
    name: 'Karuppu Kavuni',
    englishLabel: 'Chettinad Black Heirloom Rice',
    tamilName: 'கருப்பு கவுனி',
    category: 'Black Heirloom',
    tagline: 'Lustrous obsidian-violet grains famed in Chettinad festive kitchens.',
    shortDescription:
      'Treasured dark purplish-black rice prized for its floral nuttiness, jewel-toned cooking hue, and celebratory sweets.',
    description:
      'Historically cultivated in the Sivaganga and Karaikudi belt, Karuppu Kavuni is among the most distinctive grains of Tamil Nadu. Its deep ebony outer coat turns a dramatic royal amethyst when simmered with coconut milk and palm jaggery for classic Kavuni Arisi dessert, or shines in savoury spice bowls.',
    origin: 'Sivaganga & Chettinad Belt, Tamil Nadu',
    harvestCycle: '145–155 day single-season heirloom harvest',
    grainProfile: {
      grainType: 'Medium glossy purplish-black grain',
      aroma: 'Subtle sweet nutty & toasted chestnut notes',
      texture: 'Al-dente outer pop with creamy interior',
      culinaryUses: 'Chettinad Kavuni Arisi sweet, payasam, artisanal grain bowls',
    },
    characteristics: [
      'Distinctive deep anthocyanin-rich dark husk colour left completely unpolished',
      'Small-batch village sourcing from Chettinad agrarian clusters',
      'Retains striking texture and subtle sweetness even after prolonged simmering',
      'Ideal for festive desserts, coconut-jaggery dishes, and signature dinner plates',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '350 kcal',
      carbohydrates: '73.5 g',
      protein: '8.8 g',
      dietaryFiber: '4.5 g',
      fat: '2.4 g',
    },
    cookingInstructions: {
      soakingTime: '2 to 4 hours (or overnight for dessert texture)',
      waterRatio: '1 cup rice : 2.75 cups water',
      method:
        'Rinse once lightly to preserve its natural dark sheen. Soak well, then pressure cook for 4–5 whistles or slow-simmer covered for 35–40 minutes until tender and glossy.',
    },
    primaryImage: karuppuImg,
    gallery: [
      { src: karuppuImg, alt: 'Karuppu Kavuni glossy black rice grains in carved stone bowl' },
      { src: millingStorageImg, alt: 'Sun-drying heirloom paddy harvest on woven palm mats' },
      { src: paddyCloseupImg, alt: 'Traditional Tamil paddy panicles in early morning sunlight' },
      { src: cookedBrassImg, alt: 'Traditional cooked rice presented in hammered brass vessel' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 185 },
      { label: '1kg', grams: 1000, priceInr: 340 },
      { label: '5kg', grams: 5000, priceInr: 1620 },
      { label: '10kg', grams: 10000, priceInr: 3080 },
    ],
    featured: true,
    badge: 'Chettinad Rare',
  },
  {
    id: 'kattuyanam',
    slug: 'kattuyanam',
    name: 'Kattuyanam',
    englishLabel: 'Tall-Stalked Forest-Edge Red Rice',
    tamilName: 'காட்டுயானம்',
    category: 'Red Heritage',
    tagline: 'Resilient tall-growing heritage grain with deep rustic character.',
    shortDescription:
      'Named for stalks tall enough to shelter an elephant, this hardy heirloom rice brings robust texture to traditional fare.',
    description:
      'Kattuyanam is a remarkable tall-growing Tamil landrace celebrated by village elders for its natural resilience in monsoon-fed fields. Its elongated amber-red kernels cook into firm, aromatic grains that stand up proudly to robust tamarind gravies, millet-style porridge, and traditional village tiffin.',
    origin: 'Cuddalore & Villupuram Floodplains, Tamil Nadu',
    harvestCycle: '165–175 day monsoon-resilient crop',
    grainProfile: {
      grainType: 'Elongated amber-red heritage grain',
      aroma: 'Deep rustic straw & roasted grain',
      texture: 'Firm, distinct & non-mushy',
      culinaryUses: 'Everyday village meals, dosa/idli batter, spiced variety rice',
    },
    characteristics: [
      'Grown in rain-fed and canal-irrigated plots without synthetic shortcuts',
      'Extra-long growing season yields dense, flavour-packed kernels',
      'Cleanly winnowed and stone-sorted in village cooperatives',
      'Balances nutty earthiness with crisp individual grain separation',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '349 kcal',
      carbohydrates: '74.1 g',
      protein: '8.2 g',
      dietaryFiber: '4.3 g',
      fat: '1.9 g',
    },
    cookingInstructions: {
      soakingTime: '45 minutes prior to cooking',
      waterRatio: '1 cup rice : 2.75 cups water',
      method:
        'Wash gently, soak for 45 minutes, and cook on medium heat in an open vessel or pressure cooker for 3–4 whistles. Fluff gently with a wooden ladle.',
    },
    primaryImage: kattuyanamImg,
    gallery: [
      { src: kattuyanamImg, alt: 'Kattuyanam elongated amber-red rice in a woven palmyra basket' },
      { src: paddyCloseupImg, alt: 'Golden ripening paddy panicles in village fields' },
      { src: cookedBrassImg, alt: 'Steamed traditional rice served on green banana leaf' },
      { src: millingStorageImg, alt: 'Post-harvest grain preparation in village courtyard' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 155 },
      { label: '1kg', grams: 1000, priceInr: 285 },
      { label: '5kg', grams: 5000, priceInr: 1350 },
      { label: '10kg', grams: 10000, priceInr: 2560 },
    ],
    featured: true,
    badge: 'Tall Landrace',
  },
  {
    id: 'seeraga-samba',
    slug: 'seeraga-samba',
    name: 'Seeraga Samba',
    englishLabel: 'Aromatic Cumin-Grain Heritage Rice',
    tamilName: 'சீரக சம்பா',
    category: 'Aromatic Samba',
    tagline: 'Delicate miniature ivory grains prized for South Indian biriyani.',
    shortDescription:
      'Named after cumin seeds (seeragam) for its tiny rounded shape, prized across Tamil Nadu for its floral aroma and spice absorption.',
    description:
      'Seeraga Samba is the crown jewel of South Indian aromatic rice, grown along the fertile Cauvery delta. Unlike long basmati grains, these jewel-like miniature pearls absorb whole spices, ghee, and saffron effortlessly without turning mushy—making them irreplaceable for Dindigul and Ambur style biriyani and festive ghee rice.',
    origin: 'Nagapattinam & Tiruvarur Delta, Tamil Nadu',
    harvestCycle: '130–140 day seasonal samba harvest',
    grainProfile: {
      grainType: 'Short, fine cumin-shaped ivory grain',
      aroma: 'Delicate floral pandan & warm butter',
      texture: 'Fluffy, tender & richly absorbent',
      culinaryUses: 'Traditional Tamil biriyani, Nei Sadam (ghee rice), pulao',
    },
    characteristics: [
      'Aged thoughtfully after harvest so grains cook separate and light',
      'Distinctive miniature kernel captures spice infusions in every spoonful',
      'Authentic Cauvery delta cultivation with traditional canal irrigation',
      'Naturally fragrant without artificial essence or polishing agents',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '358 kcal',
      carbohydrates: '78.2 g',
      protein: '7.4 g',
      dietaryFiber: '1.6 g',
      fat: '0.8 g',
    },
    cookingInstructions: {
      soakingTime: '20 minutes gently in cool water',
      waterRatio: '1 cup rice : 1.75 cups water',
      method:
        'Drain completely after brief soaking. Toast lightly in ghee with whole spices if making biriyani or ghee rice, add hot water, and steam covered on low flame for 12–14 minutes.',
    },
    primaryImage: seeragaImg,
    gallery: [
      { src: seeragaImg, alt: 'Seeraga Samba miniature aromatic grains in brass-rimmed wooden bowl' },
      { src: cookedBrassImg, alt: 'Fluffy steamed traditional rice in hammered brass vessel' },
      { src: paddyCloseupImg, alt: 'Dew-kissed Tamil Nadu paddy panicles at sunrise' },
      { src: millingStorageImg, alt: 'Traditional village sun-drying and brass grain measures' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 140 },
      { label: '1kg', grams: 1000, priceInr: 260 },
      { label: '5kg', grams: 5000, priceInr: 1220 },
      { label: '10kg', grams: 10000, priceInr: 2320 },
    ],
    featured: true,
    badge: 'Aromatic Jewel',
  },
  {
    id: 'thooyamalli',
    slug: 'thooyamalli',
    name: 'Thooyamalli',
    englishLabel: 'Pure Jasmine-Bud White Heritage Rice',
    tamilName: 'தூயமல்லி',
    category: 'Classic White',
    tagline: 'Luminous pearl-white grains named for blooming jasmine buds.',
    shortDescription:
      'Soft, pearlescent white heirloom grains offering gentle sweetness and effortless lightness for daily family dining.',
    description:
      'Thooyamalli—literally "pure jasmine"—earned its poetic name from the delicate white glow of its ripening panicles and clean, blossom-like cooked grains. Preferred by Tamil households seeking a traditional white rice that feels light, naturally sweet, and deeply comforting alongside sambar, rasam, and curd.',
    origin: 'Kanchipuram & Chengalpattu Villages, Tamil Nadu',
    harvestCycle: '135–145 day samba season harvest',
    grainProfile: {
      grainType: 'Medium-slender pearlescent white grain',
      aroma: 'Subtle clean floral & fresh-milled rice',
      texture: 'Soft, silky & feather-light',
      culinaryUses: 'Daily meals with sambar & rasam, curd rice, soft idlis',
    },
    characteristics: [
      'Minimally milled to preserve natural grain sweetness without chemical whitening',
      'Cooks to a clean, luminous white sheen that pairs with delicate broths',
      'Traditional village seed variety prized for everyday kitchen versatility',
      'Triple-cleaned and stone-free sorted before eco-friendly packing',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '355 kcal',
      carbohydrates: '78.6 g',
      protein: '7.1 g',
      dietaryFiber: '1.4 g',
      fat: '0.7 g',
    },
    cookingInstructions: {
      soakingTime: '15 to 20 minutes',
      waterRatio: '1 cup rice : 2.25 cups water',
      method:
        'Rinse twice until water runs slightly clear. Bring to a boil in an open pot or pressure cook for 2–3 whistles on medium-low heat. Rest 5 minutes before serving.',
    },
    primaryImage: thooyamalliImg,
    gallery: [
      { src: thooyamalliImg, alt: 'Thooyamalli pearl-white rice grains in deep green ceramic bowl' },
      { src: cookedBrassImg, alt: 'Steamed fluffy white heirloom rice on banana leaf' },
      { src: paddyCloseupImg, alt: 'Tamil paddy panicles glistening in morning sunlight' },
      { src: millingStorageImg, alt: 'Courtyard sun-drying of traditional rice harvest' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 115 },
      { label: '1kg', grams: 1000, priceInr: 210 },
      { label: '5kg', grams: 5000, priceInr: 980 },
      { label: '10kg', grams: 10000, priceInr: 1860 },
    ],
    featured: true,
    badge: 'Daily Heirloom',
  },
  {
    id: 'kichili-samba',
    slug: 'kichili-samba',
    name: 'Kichili Samba',
    englishLabel: 'Fine Ivory-Gold Royal Samba Rice',
    tamilName: 'கிச்சிலி சம்பா',
    category: 'Aromatic Samba',
    tagline: 'Slender ivory-gold kernels prized in temple & festive kitchens.',
    shortDescription:
      'Fine, delicate heirloom samba grains celebrated for smooth mouthfeel, gentle fragrance, and refined festive dishes.',
    description:
      'Once reserved for temple prasadam and royal southern feasts, Kichili Samba stands out for its slender, slightly golden-ivory kernel and smooth, cohesive yet light texture. Whether served as lemon rice, coconut sadam, or alongside traditional aviyal, every mouthful feels polished and balanced.',
    origin: 'Erode & Bhavani River Valley, Tamil Nadu',
    harvestCycle: '140 day samba crop',
    grainProfile: {
      grainType: 'Fine slender ivory-gold grain',
      aroma: 'Soft sweet grass & warm buttered rice',
      texture: 'Velvety, tender & cleanly separated',
      culinaryUses: 'Temple variety rice, lemon rice, pongal, daily meals',
    },
    characteristics: [
      'Naturally aged for 6+ months in cool village granaries for superior fluffiness',
      'Fine grain silhouette suited to festive tempered rice dishes',
      'Cleanly hulled to keep subtle natural ivory-gold warmth',
      'Trusted heirloom seed lineage preserved by river-valley farmers',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '356 kcal',
      carbohydrates: '77.9 g',
      protein: '7.5 g',
      dietaryFiber: '1.8 g',
      fat: '0.9 g',
    },
    cookingInstructions: {
      soakingTime: '20 minutes in cool water',
      waterRatio: '1 cup rice : 2 cups water',
      method:
        'Rinse gently and soak for 20 minutes. Steam in a covered pot for 15–18 minutes or pressure cook for 2 whistles. Fluff with a fork while warm.',
    },
    primaryImage: kichiliImg,
    gallery: [
      { src: kichiliImg, alt: 'Kichili Samba slender ivory-gold grains in carved teakwood bowl' },
      { src: cookedBrassImg, alt: 'Cooked heritage rice in South Indian brass vessel' },
      { src: paddyCloseupImg, alt: 'Ripening heritage rice panicles in village sunlight' },
      { src: millingStorageImg, alt: 'Traditional sun-drying of harvested paddy on woven mats' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 135 },
      { label: '1kg', grams: 1000, priceInr: 245 },
      { label: '5kg', grams: 5000, priceInr: 1150 },
      { label: '10kg', grams: 10000, priceInr: 2180 },
    ],
    featured: false,
    badge: 'Festive Favourite',
  },
  {
    id: 'poongar',
    slug: 'poongar',
    name: 'Poongar',
    englishLabel: 'Rosy Monsoon Red Heritage Rice',
    tamilName: 'பூங்கார்',
    category: 'Red Heritage',
    tagline: 'Short-season rosy-russet rice crafted for soft village batters & meals.',
    shortDescription:
      'A fast-maturing traditional red rice treasured by rural Tamil families for velvety idiyappam, adai, and soft-cooked meals.',
    description:
      'Poongar is one of Tamil Nadu’s most cherished short-duration heritage varieties, flourishing swiftly with the first rains. Its warm rosy-amber kernels grind into wonderfully smooth batters for dosa, paniyaram, and adai, while boiling down into a comforting, lightly fragrant everyday rice.',
    origin: 'Ramanathapuram & Madurai Countryside, Tamil Nadu',
    harvestCycle: '70–85 day short-season traditional crop',
    grainProfile: {
      grainType: 'Short-medium rosy-russet unpolished grain',
      aroma: 'Mild sweet bran & warm clay',
      texture: 'Soft, tender & ideal for grinding',
      culinaryUses: 'Crispy red dosa, adai, puttu, sweet paniyaram, porridge',
    },
    characteristics: [
      'Early-harvest monsoon crop grown with minimal water requirements',
      'Soft-milling kernel grinds smoothly on traditional stone grinders',
      'Warm rosy colour brightens village tiffins and steamed rice cakes',
      'Packed fresh from small farmer collectives in sealed kraft bags',
    ],
    nutritionPer100g: {
      note: 'Approximate typical values per 100g uncooked grain',
      energy: '351 kcal',
      carbohydrates: '74.5 g',
      protein: '8.0 g',
      dietaryFiber: '3.8 g',
      fat: '2.0 g',
    },
    cookingInstructions: {
      soakingTime: '30 minutes for steaming; 3 hours for batter grinding',
      waterRatio: '1 cup rice : 2.5 cups water',
      method:
        'For cooked rice, soak 30 minutes and cook for 3 whistles or simmer covered for 20 minutes. For dosa or adai batter, soak alongside urad dal for 3 hours before stone-grinding.',
    },
    primaryImage: poongarImg,
    gallery: [
      { src: poongarImg, alt: 'Poongar rosy-amber red rice grains in artisanal clay pot bowl' },
      { src: paddyCloseupImg, alt: 'Morning dew on ripening Tamil village paddy stalks' },
      { src: millingStorageImg, alt: 'Traditional courtyard sun-drying and brass grain measure' },
      { src: cookedBrassImg, alt: 'Steamed heritage rice served on fresh banana leaf' },
    ],
    weights: [
      { label: '500g', grams: 500, priceInr: 130 },
      { label: '1kg', grams: 1000, priceInr: 235 },
      { label: '5kg', grams: 5000, priceInr: 1090 },
      { label: '10kg', grams: 10000, priceInr: 2060 },
    ],
    featured: false,
    badge: 'Monsoon Heritage',
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug || p.id === slug) || null;
}

export function getStartingPriceInr(product) {
  if (!product?.weights?.length) return 0;
  return Math.min(...product.weights.map((w) => w.priceInr));
}
