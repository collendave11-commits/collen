import scarletRose from '../assets/images/scarlet-rose.jpg';
import blushPeonyBunch from '../assets/images/blush-peony-bunch.webp';
import gardenSymphony from '../assets/images/garden-symphony.jpg';
import bridalCascade from '../assets/images/bridal-cascade.jpg';
import sunflowerBouquet from '../assets/images/sunflower-bouquet.jpg';
import bloomAndCandleSet from '../assets/images/bloom-and-candle-set.webp';
import lavenderDreams from '../assets/images/lavender-dreams.jpg';
import tropicalFusion from '../assets/images/tropical-fusion.jpg';

export const sampleCategories = [
  { category_id: 1, name: 'Flowers' },
  { category_id: 2, name: 'Plants' },
  { category_id: 3, name: 'Bouquets' }
];

export const sampleProducts = [
  {

    product_id: 1,
    name: 'Scarlet Rose',
    desc: 'Elegant scarlet roses perfect for romantic occasions.',
    image: '/images/scarlet-rose.jpg',      // ← add this line
    category_id: 1,
    selling_price: 1200,
    discount_pct: 10,
    stock_qty: 25,
    status: 'active',
  },
  {
    product_id: 2,
    name: 'Blush Peony Bunch',
    desc: 'Delicate blush peonies arranged in a beautiful bunch.',
    image: '/images/blush-peony-bunch.webp', // ← add this line
    category_id: 3,
    selling_price: 1800,
    discount_pct: 0,
    stock_qty: 15,
    status: 'active',
  },
  {
    product_id: 3,
    name: 'Garden Symphony',
    desc: 'A harmonious mix of garden flowers in vibrant colors.',
    image: '/images/garden-symphony.jpg',    // ← add this line
    category_id: 3,
    selling_price: 2200,
    discount_pct: 15,
    stock_qty: 10,
    status: 'active',
  },
  {
    product_id: 4,
    name: 'Bridal Cascade',
    desc: 'Elegant cascading flowers perfect for weddings.',
    image: '/images/bridal-cascade.jpg',     // ← add this line
    category_id: 3,
    selling_price: 3500,
    discount_pct: 5,
    stock_qty: 5,
    status: 'active',
  },
  {
    product_id: 5,
    name: 'Sunflower Bouquet',
    desc: 'Bright and cheerful sunflower arrangement.',
    image: '/images/sunflower-bouquet.jpg',  // ← add this line
    category_id: 1,
    selling_price: 980,
    discount_pct: 0,
    stock_qty: 30,
    status: 'active',
  },
  {
    product_id: 6,
    name: 'Bloom and Candle Set',
    desc: 'Romantic set with fresh blooms and scented candle.',
    image: '/images/bloom-and-candle-set.webp', // ← add this line
    category_id: 2,
    selling_price: 1500,
    discount_pct: 20,
    stock_qty: 8,
    status: 'active',
  },
  {
    product_id: 7,
    name: 'Lavender Dreams',
    desc: 'Calming lavender arrangement for a peaceful atmosphere.',
    image: '/images/lavender-dreams.jpg',    // ← add this line
    category_id: 1,
    selling_price: 850,
    discount_pct: 0,
    stock_qty: 0,
    status: 'sold_out',
  },
  {
    product_id: 8,
    name: 'Tropical Fusion',
    desc: 'Exotic tropical flowers in a bold arrangement.',
    image: '/images/tropical-fusion.jpg',    // ← add this line
    category_id: 3,
    selling_price: 2800,
    discount_pct: 10,
    stock_qty: 12,
    status: 'active',
  },
];



// Always return fresh sample products with real flower images
export const getProducts = () => {
  return sampleProducts;
};

export const getCategories = () => {
  return sampleCategories;
};
