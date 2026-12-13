import type {
  Address,
  Brand,
  Category,
  Order,
  Product,
  Review,
} from '../models/models';

const img = (n: number) => `/assets/products/p${String(n).padStart(2, '0')}.jpg`;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface ProductSeed {
  title: string;
  category: string;
  subcategory: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  sold?: number;
  material?: string;
  color?: string;
  department?: string;
  description?: string;
}

const seeds: ProductSeed[] = [
  { title: 'Woman Shawl', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 191, rating: 4.8, reviews: 18, sold: 305, material: 'Polyester Blend', color: 'Multicolour', department: 'Women' },
  { title: 'Woman Shawl', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 149, rating: 4.8, reviews: 18, sold: 305, material: 'Polyester Blend', color: 'Multicolour', department: 'Women' },
  { title: 'Woman Shawl', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 149, rating: 4.8, reviews: 18, sold: 280, material: 'Polyester Blend', color: 'Multicolour', department: 'Women' },
  { title: 'Woman Shawl', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 149, rating: 4.8, reviews: 18, sold: 260, material: 'Polyester Blend', color: 'Multicolour', department: 'Women' },
  { title: 'Woman Shawl', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 349, rating: 4.2, reviews: 10, sold: 120, material: 'Wool Blend', color: 'Beige', department: 'Women' },
  { title: 'Woman Bordeaux Long Sleeve Blouse BORDEAUX', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'LC Waikiki', price: 349, oldPrice: 499, rating: 4.2, reviews: 10, sold: 180, material: 'Cotton Blend', color: 'Bordeaux', department: 'Women' },
  { title: 'Woman Brown Long Sleeve Tunic LT.CAMEL', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'LC Waikiki', price: 359, oldPrice: 499, rating: 4.7, reviews: 5, sold: 95, material: 'Cotton Blend', color: 'Camel', department: 'Women' },
  { title: 'Woman Standart Fit Knitted Cardigan', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'LC Waikiki', price: 449, oldPrice: 499, rating: 4.8, reviews: 5, sold: 140, material: 'Acrylic', color: 'Cream', department: 'Women' },
  { title: 'Relaxed Fit Knitted Joggers Lilac', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'LC Waikiki', price: 189, oldPrice: 499, rating: 1, reviews: 1, sold: 42, material: 'Cotton Blend', color: 'Lilac', department: 'Women' },
  { title: 'Woman Socks', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 199, rating: 4.3, reviews: 6, sold: 88, material: 'Polyester', color: 'Pink', department: 'Women' },
  { title: 'Woman Karma Socks Multicolour', category: "Women's Fashion", subcategory: "Women's Clothing", brand: 'DeFacto', price: 199, rating: 2, reviews: 1, sold: 33, material: 'Cotton Blend', color: 'Multicolour', department: 'Women' },
  { title: 'Logo T-Shirt Green', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Jack & Jones', price: 379, oldPrice: 744, rating: 2, reviews: 6, sold: 210, material: 'Cotton', color: 'Green', department: 'Men' },
  { title: 'Orca Leather Boots Anthracite', category: "Men's Fashion", subcategory: "Men's Shoes", brand: 'Jack & Jones', price: 3064, oldPrice: 4829, rating: 4.9, reviews: 14, sold: 70, material: 'Leather', color: 'Anthracite', department: 'Men' },
  { title: 'Softride Enzo NXT CASTLEROCK-High Risk R', category: "Men's Fashion", subcategory: "Men's Shoes", brand: 'Puma', price: 2999, rating: 2.8, reviews: 20, sold: 190, material: 'Textile', color: 'Grey', department: 'Men' },
  { title: 'ESS Big Logo Hoodie TR Puma Black', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Puma', price: 2599, oldPrice: 2649, rating: 4.8, reviews: 20, sold: 320, material: 'Cotton Blend', color: 'Black', department: 'Men' },
  { title: 'Sportswear Club Graphic Hoodie Blue', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Nike', price: 1474, oldPrice: 2449, rating: 4.8, reviews: 20, sold: 410, material: 'Cotton Blend', color: 'Blue', department: 'Men' },
  { title: 'NSW Everyday Essentials No-Show Socks (Pack of 3)', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Nike', price: 634, oldPrice: 1079, rating: 4.2, reviews: 20, sold: 500, material: 'Cotton Blend', color: 'White', department: 'Men' },
  { title: 'Court Tennis Track Pants Black', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Adidas', price: 2199, oldPrice: 3159, rating: 2.8, reviews: 17, sold: 130, material: 'Polyester', color: 'Black', department: 'Men' },
  { title: 'React Live Sneakers Black/White-Dk Smoke Grey', category: "Men's Fashion", subcategory: "Men's Shoes", brand: 'Nike', price: 3759, oldPrice: 4639, rating: 3.7, reviews: 20, sold: 160, material: 'Mesh', color: 'Black', department: 'Men' },
  { title: 'Essentials Embroidered Linear Logo T-Shirt Navy', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Adidas', price: 504, oldPrice: 749, rating: 3.8, reviews: 19, sold: 260, material: 'Cotton', color: 'Navy', department: 'Men' },
  { title: 'Salah Track Top', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Adidas', price: 1094, oldPrice: 1749, rating: 3.2, reviews: 17, sold: 75, material: 'Recycled Polyester', color: 'Black', department: 'Men' },
  { title: 'Adicolor Classics Beckenbauer Primeblue Track Top', category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Adidas', price: 2379, rating: 3.8, reviews: 13, sold: 90, material: 'Recycled Polyester', color: 'Navy', department: 'Men' },
  { title: 'Duramo 10 Running Shoes', category: "Men's Fashion", subcategory: "Men's Shoes", brand: 'Adidas', price: 1314, oldPrice: 1999, rating: 3.8, reviews: 13, sold: 220, material: 'Mesh', color: 'Silver', department: 'Men' },
  { title: 'Hoops 3.0 Low Classic Vintage Shoes', category: "Men's Fashion", subcategory: "Men's Shoes", brand: 'Adidas', price: 1629, rating: 4.5, reviews: 2, sold: 55, material: 'Leather', color: 'Black', department: 'Men' },
  { title: 'Galaxy 6 Running Shoes', category: "Men's Fashion", subcategory: "Men's Shoes", brand: 'Adidas', price: 1629, rating: 5, reviews: 1, sold: 48, material: 'Mesh', color: 'Blue', department: 'Men' },
  { title: "Slim Fit Long Sleeve Dobby Men's Shirt", category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Reserved', price: 343, oldPrice: 549, rating: 4.7, reviews: 3, sold: 110, material: 'Cotton', color: 'Light Blue', department: 'Men' },
  { title: "Crew Neck Long Sleeve Men's Knitwear Sweater", category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Reserved', price: 330, oldPrice: 449, rating: 4.7, reviews: 3, sold: 105, material: 'Acrylic', color: 'Navy', department: 'Men' },
  { title: "Crew Neck Long Sleeve Striped Men's Tricot Sweater", category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Reserved', price: 539, oldPrice: 599, rating: 2, reviews: 3, sold: 60, material: 'Acrylic', color: 'Grey', department: 'Men' },
  { title: "Crew Neck Long Sleeve Men's Tricot Sweater with Color Block", category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Reserved', price: 321, oldPrice: 549, rating: 5, reviews: 3, sold: 85, material: 'Acrylic', color: 'Multicolour', department: 'Men' },
  { title: "Polo Collar Short Sleeve Color Block Men's Knitwear Sweater", category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Reserved', price: 349, rating: 3, reviews: 16, sold: 130, material: 'Cotton', color: 'Multicolour', department: 'Men' },
  { title: "Crew Neck Long Sleeve Striped Men's Knitwear Sweater", category: "Men's Fashion", subcategory: "Men's Clothing", brand: 'Reserved', price: 355, oldPrice: 549, rating: 3, reviews: 16, sold: 95, material: 'Acrylic', color: 'Blue', department: 'Men' },
  { title: "Standard Pattern Plaid Fleece Men's Pajamas Set", category: "Men's Fashion", subcategory: "Men's Clothing", brand: "Jack & Jones", price: 456, oldPrice: 699, rating: 2.7, reviews: 7, sold: 70, material: 'Fleece', color: 'Plaid', department: 'Men' },
  { title: "Slim Fit Stand Collar Men's Leather Look Coat", category: "Men's Fashion", subcategory: "Men's Clothing", brand: "Jack & Jones", price: 874, oldPrice: 1499, rating: 2.6, reviews: 6, sold: 45, material: 'PU Leather', color: 'Black', department: 'Men' },
  { title: 'Archer VR300 AC1200 Wireless VDSL/ADSL Modem Router', category: 'Electronics', subcategory: 'Networking', brand: 'Tornado', price: 1699, rating: 4.5, reviews: 200, sold: 600, description: 'Dual-band wireless router with high-speed VDSL/ADSL connectivity for the whole home.' },
  { title: 'PIXMA G3420 Multi-Function Inkjet Printer Black', category: 'Electronics', subcategory: 'Printers', brand: 'Canon', price: 5999, rating: 4.5, reviews: 60, sold: 210, description: 'Compact multi-function inkjet printer with print, scan and copy capabilities.' },
  { title: 'EOS M50 Mark II Mirrorless Digital Camera With 15-45mm Lens', category: 'Electronics', subcategory: 'Cameras', brand: 'Canon', price: 19199, oldPrice: 19699, rating: 4.3, reviews: 60, sold: 90, description: 'Mirrorless camera with 4K video, eye autofocus and a versatile 15-45mm lens.' },
  { title: 'PS5 DualSense Charging Station', category: 'Electronics', subcategory: 'Gaming', brand: 'Sony', price: 1045, rating: 4.3, reviews: 497, sold: 1200, description: 'Charge up to two DualSense wireless controllers quickly and securely.' },
  { title: 'Galaxy Buds 2 Graphite', category: 'Electronics', subcategory: 'Audio', brand: 'Samsung', price: 3999, rating: 4.3, reviews: 497, sold: 800, description: 'True wireless earbuds with active noise cancellation and all-day battery life.' },
  { title: 'WH-CH510 Wireless On-Ear Bluetooth Headphones Black', category: 'Electronics', subcategory: 'Audio', brand: 'Sony', price: 1949, rating: 4.3, reviews: 397, sold: 1500, description: 'Lightweight wireless headphones with up to 35 hours of battery life.' },
  { title: 'Victus 16-D1016Ne Laptop With 16-Inch Display Core I7-12700H 16Gb Ram 1Tb Nvidia Geforce Rtx3050 Ti Graphics', category: 'Electronics', subcategory: 'Laptops', brand: 'HP', price: 42960, rating: 4.3, reviews: 6, sold: 35, description: 'Powerful 16-inch gaming laptop with a 12th-gen Intel Core i7 processor and RTX graphics.' },
];

export const PRODUCTS: Product[] = seeds.map((seed, index) => {
  const id = index + 1;
  const discount = seed.oldPrice
    ? Math.round(((seed.oldPrice - seed.price) / seed.oldPrice) * 100)
    : undefined;
  return {
    id,
    title: seed.title,
    slug: `${slugify(seed.title)}-${id}`,
    category: seed.category,
    subcategory: seed.subcategory,
    brand: seed.brand,
    price: seed.price,
    oldPrice: seed.oldPrice,
    discount,
    rating: seed.rating,
    reviews: seed.reviews,
    image: img(id),
    gallery: id === 2 ? [img(1), img(2), img(3), img(4)] : [img(id)],
    inStock: true,
    sold: seed.sold ?? 100,
    description:
      seed.description ??
      `Elevate your everyday style with this ${seed.title.toLowerCase()}. Crafted from premium materials for lasting comfort and designed to pair effortlessly with the rest of your wardrobe.`,
    material: seed.material ?? 'Premium Blend',
    color: seed.color ?? 'Multicolour',
    department: seed.department ?? (seed.category === "Men's Fashion" ? 'Men' : seed.category === "Women's Fashion" ? 'Women' : 'Unisex'),
  };
});

export const CATEGORIES: Category[] = [
  { name: 'Music', slug: 'music', image: '/assets/categories/music.png', count: 8, subcategories: ['Guitars', 'Keyboards', 'Drums', 'Accessories'] },
  { name: "Men's Fashion", slug: 'mens-fashion', image: '/assets/categories/mens-fashion.png', count: 24, subcategories: ['Clothing', 'Shoes', 'Accessories', 'Sportswear'] },
  { name: "Women's Fashion", slug: 'womens-fashion', image: '/assets/categories/womens-fashion.png', count: 36, subcategories: ['Clothing', 'Shoes', 'Bags', 'Accessories'] },
  { name: 'SuperMarket', slug: 'supermarket', image: '/assets/categories/supermarket.png', count: 18, subcategories: ['Cooking Supplies', 'Snacks', 'Beverages', 'Fresh Food'] },
  { name: 'Baby & Toys', slug: 'baby-toys', image: '/assets/categories/baby-toys.png', count: 12, subcategories: ['Diapers', 'Toys', 'Feeding', 'Baby Care'] },
  { name: 'Home', slug: 'home', image: '/assets/categories/home.png', count: 22, subcategories: ['Appliances', 'Kitchen', 'Decor', 'Furniture'] },
  { name: 'Books', slug: 'books', image: '/assets/categories/books.png', count: 14, subcategories: ['Children', 'Fiction', 'Education', 'Business'] },
  { name: 'Beauty & Health', slug: 'beauty-health', image: '/assets/categories/beauty-health.png', count: 26, subcategories: ['Skincare', 'Haircare', 'Fragrance', 'Personal Care'] },
  { name: 'Mobiles', slug: 'mobiles', image: '/assets/categories/mobiles.png', count: 19, subcategories: ['Smartphones', 'Chargers', 'Cases', 'Accessories'] },
  { name: 'Electronics', slug: 'electronics', image: '/assets/categories/electronics.png', count: 32, subcategories: ['Audio', 'Cameras', 'Gaming', 'Computers'] },
];

const brandLogos: Array<[string, string]> = [
  ['Canon', 'canon'], ['Dell', 'dell'], ['Lenovo', 'lenovo'], ['SONY', 'sony'], ['Infinix', 'infinix'], ['Realme', 'realme'],
  ['HONOR', 'honor'], ['Nokia', 'nokia'], ['OPPO', 'oppo'], ['Huawei', 'huawei'], ['Apple', 'apple'], ['Xiaomi', 'xiaomi'],
  ['Samsung', 'samsung'], ['Jack & Jones', 'jack-jones'], ['LC Waikiki', 'lc-waikiki'], ['Andora', 'andora'], ['Puma', 'puma'], ['Skechers', 'skechers'],
  ['Reserved', 'reserved'], ['Reebok', 'reebok'], ['Adidas', 'adidas'], ['Nike', 'nike'], ['DeFacto', 'defacto'], ['Beko', 'beko'],
  ['Kenwood', 'kenwood'], ['Black + Decker', 'black-decker'], ['Mienta', 'mienta'], ['Fresh', 'fresh'], ['Philips', 'philips'], ['Toshiba', 'toshiba'],
  ['Tornado', 'tornado'], ['Braun', 'braun'], ['Garnier', 'garnier'], ['Essence', 'essence'], ['Bourjois', 'bourjois'], ['Kemei', 'kemei'],
  ['Carolina Herrera', 'carolina-herrera'], ['Calvin Klein', 'calvin-klein'], ['Loreal', 'loreal'], ['Maybelline', 'maybelline'],
];

export const BRANDS: Brand[] = brandLogos.map(([name, file]) => ({
  name,
  slug: file,
  image: `/assets/brands/${file}.png`,
}));

const byId = (id: number) => PRODUCTS[id - 1];

export const SEED_CART = [
  { product: byId(2), quantity: 2 },
  { product: byId(8), quantity: 1 },
  { product: byId(5), quantity: 2 },
  { product: byId(6), quantity: 1 },
];

export const SEED_WISHLIST = [byId(24), byId(25), byId(40), byId(23), byId(2)];

const sadat = {
  city: 'Sadat City',
  address: 'Sadat City, Abo Bakr',
  phone: '01097514862',
};

export const SEED_ORDERS: Order[] = [
  {
    id: '76188',
    status: 'Processing',
    date: 'Feb 2, 2026',
    items: [{ product: byId(2), quantity: 1 }],
    total: 149,
    ...sadat,
    shipping: 0,
  },
  {
    id: '76651',
    status: 'Processing',
    date: 'Feb 8, 2026',
    items: [
      { product: byId(40), quantity: 6 },
      { product: byId(39), quantity: 2 },
      { product: byId(24), quantity: 1 },
    ],
    total: 261743,
    city: 'مدينة نصر',
    address: 'مدينة نصر, Cairo',
    phone: '01097514862',
    shipping: 0,
  },
  {
    id: '76653',
    status: 'On the way',
    date: 'Feb 8, 2026',
    items: [
      { product: byId(2), quantity: 2 },
      { product: byId(5), quantity: 1 },
    ],
    total: 647,
    city: 'مدينة نصر',
    address: 'مدينة نصر, Cairo',
    phone: '01097514862',
    shipping: 0,
  },
  {
    id: '77053',
    status: 'Processing',
    date: 'Feb 11, 2026',
    items: [
      { product: byId(2), quantity: 2 },
      { product: byId(6), quantity: 1 },
      { product: byId(10), quantity: 1 },
      { product: byId(11), quantity: 1 },
    ],
    total: 787,
    ...sadat,
    shipping: 0,
  },
  {
    id: '77055',
    status: 'On the way',
    date: 'Feb 11, 2026',
    items: [
      { product: byId(8), quantity: 1 },
      { product: byId(6), quantity: 1 },
      { product: byId(5), quantity: 1 },
    ],
    total: 1392,
    ...sadat,
    shipping: 0,
  },
  {
    id: '77056',
    status: 'On the way',
    date: 'Feb 11, 2026',
    items: [
      { product: byId(9), quantity: 1 },
      { product: byId(10), quantity: 1 },
      { product: byId(11), quantity: 1 },
    ],
    total: 489,
    ...sadat,
    shipping: 0,
  },
  {
    id: '77058',
    status: 'Processing',
    date: 'Feb 11, 2026',
    items: [
      { product: byId(2), quantity: 1 },
      { product: byId(5), quantity: 1 },
    ],
    total: 498,
    ...sadat,
    shipping: 0,
  },
  {
    id: '77081',
    status: 'On the way',
    date: 'Feb 11, 2026',
    items: [
      { product: byId(13), quantity: 1 },
      { product: byId(14), quantity: 1 },
      { product: byId(16), quantity: 1 },
    ],
    total: 5477,
    ...sadat,
    shipping: 0,
  },
];

export const SEED_ADDRESSES: Address[] = [
  { id: 'addr-1', name: 'Sadat City', city: 'Sadat City', street: 'Sadat City', phone: '01097514862' },
];

export const REVIEWS: Review[] = [
  { name: 'Mariam Hassan', rating: 5, date: 'Feb 4, 2026', text: 'The colours are even more beautiful in person. The fabric feels soft and the shawl is the perfect size for everyday wear.' },
  { name: 'Nour Ahmed', rating: 4, date: 'Jan 28, 2026', text: 'Great quality and fast delivery. I would have loved a slightly larger size, but overall a lovely purchase.' },
  { name: 'Salma Khaled', rating: 5, date: 'Jan 19, 2026', text: 'Bought this as a gift and my friend absolutely loved it. The packaging was neat and arrived earlier than expected.' },
];

export const SUPPORT_BAR = [
  { icon: 'fa-truck-fast', title: 'Free Shipping', subtitle: 'On orders over 500 EGP' },
  { icon: 'fa-money-bill-wave', title: 'Payment', subtitle: 'Cash on delivery only' },
  { icon: 'fa-box-open', title: 'Catalog', subtitle: 'Sample products and stock' },
  { icon: 'fa-headset', title: 'Customer Support', subtitle: 'Contact details are not configured' },
];
