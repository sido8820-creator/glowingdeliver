export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: 'Shoes' | 'Clothes' | 'Jewellery' | 'Bags'
  sizes?: string[]
  colors?: string[]
  inStock: boolean
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Nairobi Strappy Heels',
    image: '/placeholder.png',
    shortDescription: 'Block-heel sandals in cognac leather with adjustable ankle strap — effortless from office to dinner.',
    description: 'Crafted from premium cognac leather, these block-heel sandals feature a padded footbed and adjustable ankle strap for all-day comfort. The 7 cm heel gives you height without compromise. Perfect for the Nairobi woman on the move.',
    price: 3800,
    category: 'Shoes',
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: ['Cognac', 'Black', 'Nude'],
    inStock: true,
  },
  {
    id: 2,
    name: 'Kikoy Wrap Dress',
    image: '/placeholder.png',
    shortDescription: 'Vibrant kikoy-print wrap dress in breathable cotton — the perfect garden-party or beach-day piece.',
    description: 'Cut from lightweight 100% cotton in a striking kikoy weave pattern, this wrap dress flatters every silhouette. Adjustable ties at the waist let you customise the fit. Machine-washable and quick-drying — ideal for Kenyan summers.',
    price: 2200,
    category: 'Clothes',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blue/Gold', 'Red/Black', 'Green/White'],
    inStock: true,
  },
  {
    id: 3,
    name: 'Maasai Beaded Choker',
    image: '/placeholder.png',
    shortDescription: 'Hand-beaded Maasai choker in bold multicolour — wearable art that celebrates Kenyan craft.',
    description: 'Each choker is hand-beaded by Maasai artisans using traditional glass beads in iconic geometric patterns. Adjustable tie-back closure fits neck sizes 32–40 cm. No two pieces are identical — you are wearing a one-of-a-kind work of art.',
    price: 850,
    category: 'Jewellery',
    colors: ['Red/Blue/White', 'Green/Yellow/Red', 'Blue/White/Orange'],
    inStock: true,
  },
  {
    id: 4,
    name: 'Savannah Leather Tote',
    image: '/placeholder.png',
    shortDescription: 'Structured tote in tan full-grain leather — roomy enough for your laptop and weekend essentials.',
    description: 'Generous structured tote handstitched from full-grain Kenyan leather. Interior features a zip pocket, two slip pockets, and a key ring. Dimensions: 38 × 30 × 12 cm. The leather softens beautifully with wear, developing a rich patina unique to you.',
    price: 5500,
    category: 'Bags',
    colors: ['Tan', 'Black', 'Chestnut'],
    inStock: true,
  },
  {
    id: 5,
    name: 'Gold Chain Anklet',
    image: '/placeholder.png',
    shortDescription: 'Delicate 18 k gold-plated chain anklet with a tiny cowrie shell charm — coastal Kenyan energy.',
    description: 'A fine-link 18 k gold-plated brass chain finished with a genuine cowrie shell charm. Lobster-claw clasp with a 5 cm extension chain fits ankles 22–27 cm. Waterproof coating keeps it gleaming through beach days and swimming sessions.',
    price: 650,
    category: 'Jewellery',
    colors: ['Gold'],
    inStock: true,
  },
  {
    id: 6,
    name: 'Wide-Leg Linen Trousers',
    image: '/placeholder.png',
    shortDescription: 'Relaxed wide-leg trousers in stone linen — cool, elegant, and utterly wearable in the Nairobi heat.',
    description: 'Cut in a relaxed wide-leg silhouette from pure stone linen, these trousers breathe beautifully in hot weather. Elasticated waistband with a tie-front knot. Pair with a fitted crop top or a classic white shirt for effortless polish.',
    price: 2800,
    category: 'Clothes',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stone', 'Ivory', 'Terracotta'],
    inStock: true,
  },
  {
    id: 7,
    name: 'Raffia Mini Crossbody',
    image: '/placeholder.png',
    shortDescription: 'Woven raffia crossbody with leather trim — your sunniest weekend companion.',
    description: 'Hand-woven natural raffia body with contrasting tan leather flap and adjustable leather strap (drop: 50–60 cm). Interior cotton lining with one zip pocket. Dimensions: 22 × 16 × 7 cm. Pair with a summer dress for a perfect market-day look.',
    price: 1900,
    category: 'Bags',
    colors: ['Natural/Tan'],
    inStock: true,
  },
  {
    id: 8,
    name: 'Platform Chunky Sneakers',
    image: '/placeholder.png',
    shortDescription: '4 cm platform sneakers in cloud-white — bold sole energy for Nairobi streets.',
    description: 'Ultra-chunky 4 cm platform sole in cloud-white rubber with a breathable mesh upper and leather toe cap. Padded collar and memory-foam insole for all-day cushioning. Pairs beautifully with wide-leg jeans or midi skirts.',
    price: 4200,
    category: 'Shoes',
    sizes: ['36', '37', '38', '39', '40', '41', '42'],
    colors: ['White', 'White/Black'],
    inStock: true,
  },
]

export default products
