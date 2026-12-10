import type { HairProduct } from '../types';

export const BRAND_CREST_IMAGE = '/assets/aistudio/1000061017_27e07755.png';
export const HERO_CAMPAIGN_IMAGE =
  '/src/assets/images/hero_strands_campaign_1795541776547.jpg';
export const ATELIER_CRAFT_IMAGE =
  '/src/assets/images/atelier_lagos_craft_1795541778397.jpg';

export const FREE_SHIPPING_THRESHOLD_NGN = 300000;
export const LAGOS_COURIER_FEE_NGN = 6500;
export const DHL_EXPRESS_FEE_NGN = 38000;

export const PRODUCTS: HairProduct[] = [
  {
    id: 'lagos-bone-straight',
    indexCode: '01',
    name: 'Lagos Bone Straight Trio',
    category: 'Raw Bundles',
    originSpec: 'Raw Cambodian · Double Drawn',
    textureNote: 'Natural 1B Espresso',
    description:
      'Single-donor unprocessed Cambodian straight bundles selected for uniform root-to-tip fullness, fluid movement, and glass-hair luster without silicone coating.',
    basePriceNgn: 195000,
    image: '/src/assets/images/product_raw_straight_bundle_1795541776900.jpg',
    badgeText: 'Signature Drop',
    weightSpec: '3 × 100g Wefts',
    lifespan: '4–5 Years',
    lengths: [
      { label: '14"', priceDeltaNgn: 0 },
      { label: '18"', priceDeltaNgn: 38000 },
      { label: '22"', priceDeltaNgn: 76000 },
      { label: '26"', priceDeltaNgn: 118000 },
      { label: '30"', priceDeltaNgn: 162000 },
    ],
    capOrWeftOptions: ['Natural 1B Machine Weft', 'Silk-Reinforced Micro Weft'],
    craftDetails: [
      'Intact aligned cuticles prevent tangling in humid coastal climates.',
      'Accepts safe lifting up to #27 honey blonde by a colourist.',
      'Steam-pressed flat without harsh chemical relaxers.',
    ],
  },
  {
    id: 'ikoyi-body-wave-unit',
    indexCode: '02',
    name: 'Ikoyi Body Wave HD Unit',
    category: 'HD Lace Units',
    originSpec: '13×4 Swiss HD Lace · Ready to Wear',
    textureNote: 'Soft Sculpted S-Wave',
    description:
      'Hand-customized glueless unit built on ultra-thin Swiss HD lace with lightly bleached knots, a pre-plucked hairline, and an adjustable elastic band.',
    basePriceNgn: 340000,
    image: '/src/assets/images/product_body_wave_wig_1795541777760.jpg',
    badgeText: 'In Stock',
    weightSpec: '200% Density',
    lifespan: '3–5 Years',
    lengths: [
      { label: '16"', priceDeltaNgn: 0 },
      { label: '20"', priceDeltaNgn: 48000 },
      { label: '24"', priceDeltaNgn: 95000 },
      { label: '28"', priceDeltaNgn: 145000 },
    ],
    capOrWeftOptions: ['13×4 HD Frontal Cap (M)', '5×5 Glueless Closure Cap (M)'],
    craftDetails: [
      'Breathable nude mesh cap tailored for Lagos heat and humidity.',
      'Ear-to-ear transparent lace melts seamlessly into warm undertones.',
      'Holds soft roller curls or wears sleek when flat-ironed.',
    ],
  },
  {
    id: 'burmese-deep-curl',
    indexCode: '03',
    name: 'Burmese Deep Curl Bundles',
    category: 'Raw Bundles',
    originSpec: 'Single Donor · High Elasticity',
    textureNote: 'Defined Wet-Look Ringlet',
    description:
      'Springy raw Burmese curl pattern with rich volume and minimal shedding. Springs effortlessly to life with water and botanical leave-in mist.',
    basePriceNgn: 215000,
    image: '/src/assets/images/product_deep_curl_bundles_1795541778184.jpg',
    badgeText: 'Limited Run',
    weightSpec: '3 × 100g Wefts',
    lifespan: '3–4 Years',
    lengths: [
      { label: '14"', priceDeltaNgn: 0 },
      { label: '18"', priceDeltaNgn: 42000 },
      { label: '22"', priceDeltaNgn: 86000 },
      { label: '26"', priceDeltaNgn: 132000 },
    ],
    capOrWeftOptions: ['Raw Natural 1B', 'Warm Espresso #2'],
    craftDetails: [
      'Steam-set curl memory bounces back after every wash cycle.',
      'Double-stitched weft track minimizes shedding during detangling.',
      'Full-bodied ends from crown to finish.',
    ],
  },
  {
    id: 'eko-hd-closure',
    indexCode: '04',
    name: 'Eko 5×5 HD Lace Closure',
    category: 'Closures',
    originSpec: 'Transparent Film · Hand-Knotted',
    textureNote: 'Single-Knot Hairline',
    description:
      'Featherlight 5×5 Swiss HD lace closure ventilated strand-by-strand for natural scalp illusion across centre and deep side parts.',
    basePriceNgn: 125000,
    image: '/src/assets/images/atelier_lagos_craft_1795541778397.jpg',
    badgeText: 'Atelier Essential',
    weightSpec: '65g · 150% Density',
    lifespan: '2–3 Years',
    lengths: [
      { label: '14"', priceDeltaNgn: 0 },
      { label: '16"', priceDeltaNgn: 18000 },
      { label: '18"', priceDeltaNgn: 34000 },
      { label: '20"', priceDeltaNgn: 52000 },
    ],
    capOrWeftOptions: ['Bone Straight', 'Body Wave', 'Burmese Curl'],
    craftDetails: [
      'Zero thick grid lines; disappears under sheer skin tint.',
      'Pre-plucked transition zone reduces installation prep time.',
      'Compatible with glue-free elastic band sew-ins.',
    ],
  },
  {
    id: 'vi-sleek-bob-unit',
    indexCode: '05',
    name: 'Victoria Island Sleek Unit',
    category: 'HD Lace Units',
    originSpec: '5×5 Glueless HD · Precision Cut',
    textureNote: 'Glass-Silk Straight',
    description:
      'Architectural centre-part silhouette precision-layered in our Victoria Island studio for an understated, polished everyday drape.',
    basePriceNgn: 265000,
    image: '/src/assets/images/hero_strands_campaign_1795541776547.jpg',
    imageObjectPosition: 'object-top',
    badgeText: 'Ready to Ship',
    weightSpec: '180% Density',
    lifespan: '4–5 Years',
    lengths: [
      { label: '12" Collar', priceDeltaNgn: 0 },
      { label: '14" Blunt', priceDeltaNgn: 24000 },
      { label: '22" Mid-Back', priceDeltaNgn: 92000 },
    ],
    capOrWeftOptions: ['5×5 Glueless Cap (S/M)', '5×5 Glueless Cap (M/L)'],
    craftDetails: [
      'Cut and silk-pressed in-house before dispatch.',
      'Combs-free breathable interior lining for sensitive scalps.',
      'Arrives in a travel-ready Strands Lagos dust bag.',
    ],
  },
  {
    id: 'lekki-bouncy-blowout-unit',
    indexCode: '06',
    name: 'Lekki Bouncy Blowout Unit',
    category: 'HD Lace Units',
    originSpec: '13×4 Swiss HD Lace · Ready to Wear',
    textureNote: 'Airy Silk-Press Blowout',
    description:
      'Feathered, salon-blowout volume with natural body and effortless bounce. Pre-plucked hairline with lightly bleached knots for a seamless melt.',
    basePriceNgn: 355000,
    image: '/src/assets/images/hero_bouncy_blowout_1795975666160.jpg',
    badgeText: 'New Drop',
    weightSpec: '200% Density',
    lifespan: '3–5 Years',
    lengths: [
      { label: '16"', priceDeltaNgn: 0 },
      { label: '20"', priceDeltaNgn: 50000 },
      { label: '24"', priceDeltaNgn: 98000 },
    ],
    capOrWeftOptions: ['13×4 HD Frontal Cap (M)', '5×5 Glueless Closure Cap (M)'],
    craftDetails: [
      'Lightweight, breathable cap built for warm coastal humidity.',
      'Holds large barrel curls or wears sleek with minimal heat.',
      'Includes adjustable elastic band and protective silk bag.',
    ],
  },
  {
    id: 'banana-island-silky-wave',
    indexCode: '07',
    name: 'Banana Island Silky Wave',
    category: 'Raw Bundles',
    originSpec: 'Raw Vietnamese · Double Drawn',
    textureNote: 'Fluid Sunlit S-Wave',
    description:
      'Silky, high-lustre raw wave bundles with uniform thickness from weft to tip. Blends effortlessly with relaxed or silk-pressed natural hair.',
    basePriceNgn: 205000,
    image: '/src/assets/images/hero_silky_waves_1795975666391.jpg',
    badgeText: 'Bestseller',
    weightSpec: '3 × 100g Wefts',
    lifespan: '4–5 Years',
    lengths: [
      { label: '14"', priceDeltaNgn: 0 },
      { label: '18"', priceDeltaNgn: 40000 },
      { label: '22"', priceDeltaNgn: 82000 },
      { label: '26"', priceDeltaNgn: 124000 },
    ],
    capOrWeftOptions: ['Natural 1B Machine Weft', 'Silk-Reinforced Micro Weft'],
    craftDetails: [
      'Cuticle-aligned single-donor strands resist frizz and tangling.',
      'Reverts to soft waves after washing and air-drying.',
      'Double-stitched wefts minimize shedding.',
    ],
  },
  {
    id: 'victoria-defined-curl-unit',
    indexCode: '08',
    name: 'Victoria Defined Curl Unit',
    category: 'HD Lace Units',
    originSpec: '5×5 HD Closure · Glueless',
    textureNote: 'Sculpted Spiral Ringlet',
    description:
      'High-definition curl unit crafted for wash-and-go ease. Features a 5×5 invisible HD closure that wears securely with zero adhesive.',
    basePriceNgn: 325000,
    image: '/src/assets/images/hero_defined_curls_1795975668113.jpg',
    badgeText: 'In Stock',
    weightSpec: '180% Density',
    lifespan: '3–4 Years',
    lengths: [
      { label: '14"', priceDeltaNgn: 0 },
      { label: '18"', priceDeltaNgn: 44000 },
      { label: '22"', priceDeltaNgn: 88000 },
    ],
    capOrWeftOptions: ['5×5 Glueless Cap (S/M)', '5×5 Glueless Cap (M/L)'],
    craftDetails: [
      '40-micron Swiss HD lace melts into warm and deep undertones.',
      'Defined ringlets spring back with water and leave-in mist.',
      'Pre-customized hairline and knots.',
    ],
  },
  {
    id: 'lagos-atelier-raw-frontal',
    indexCode: '09',
    name: 'Atelier Raw 13×4 HD Frontal',
    category: 'Closures',
    originSpec: '40-Micron Swiss HD Lace',
    textureNote: 'Raw Straight / Body Wave',
    description:
      'Hand-ventilated 13×4 ear-to-ear HD lace frontal designed for undetectable hairlines and versatile parting.',
    basePriceNgn: 135000,
    image: '/src/assets/images/atelier_lagos_craft_1795541778397.jpg',
    badgeText: 'Atelier Essential',
    weightSpec: '150% Density',
    lifespan: '2–3 Years',
    lengths: [
      { label: '14"', priceDeltaNgn: 0 },
      { label: '18"', priceDeltaNgn: 28000 },
      { label: '20"', priceDeltaNgn: 42000 },
    ],
    capOrWeftOptions: ['Raw Straight', 'Soft Body Wave'],
    craftDetails: [
      'Ultra-thin transparent lace requires minimal tinting.',
      'Single-knotted hairline for realistic scalp illusion.',
      'Pairs seamlessly with all Strands Lagos raw bundles.',
    ],
  },
  {
    id: 'strands-silk-care-ritual-kit',
    indexCode: '10',
    name: 'Botanical Silk Care Kit',
    category: 'Closures',
    originSpec: 'Sulfate-Free · Cold-Pressed',
    textureNote: 'Atelier Maintenance Set',
    description:
      'Complete raw hair care ritual featuring our sulfate-free cleanser, cold-pressed lipid serum, wide-tooth detangler, and 22-momme mulberry silk bonnet.',
    basePriceNgn: 68000,
    image: '/src/assets/images/product_silk_care_kit_1795541778396.jpg',
    badgeText: 'Care Essential',
    weightSpec: '4-Piece Set',
    lifespan: '6+ Months Supply',
    lengths: [{ label: 'Standard Set', priceDeltaNgn: 0 }],
    capOrWeftOptions: ['Full 4-Piece Kit'],
    craftDetails: [
      'Formulated to preserve raw cuticle alignment and natural lustre.',
      'Alcohol-free botanical elixir prevents dryness and buildup.',
      'Includes travel-ready Strands Lagos dust pouch.',
    ],
  },
];

export const ATELIER_PILLARS = [
  {
    num: '01.',
    title: 'Single-Donor Cuticle Alignment',
    body: 'Every weft is sourced from one verified donor so cuticles travel in a single downward direction—eliminating matting even after dozens of washes.',
  },
  {
    num: '02.',
    title: 'Hand-Ventilated HD Lace',
    body: 'Our 40-micron Swiss film lace dissolves into warm and deep complexions without heavy bleaching, harsh edge gels, or grey cast.',
  },
  {
    num: '03.',
    title: 'Finished in Victoria Island',
    body: 'Units are washed, steam-set, customized, and quality-inspected at our Adeola Odeku atelier prior to Lagos courier or global DHL dispatch.',
  },
];

export const CARE_RITUALS = [
  {
    step: '01.',
    title: 'Sulfate-Free Cleanse',
    detail:
      'Wash in lukewarm water every 10–14 wears using downward strokes from root to tip. Never scrub or bunch raw cuticles.',
  },
  {
    step: '02.',
    title: 'Cold-Pressed Lipid Seal',
    detail:
      'Work two drops of botanical elixir through damp mid-lengths before air-drying on a wide-tooth comb or silk hanger.',
  },
  {
    step: '03.',
    title: 'Mulberry Silk Rest',
    detail:
      'Wrap straight and body-wave units in a 22-momme silk bonnet or travel dust pouch overnight to preserve natural tension.',
  },
];
