import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { MenuItem } from '../models/MenuItem.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from backend/.env or root .env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const starterMenuItems = [
  // --- Espresso & Coffee ---
  {
    itemId: 'item-espresso-double',
    name: 'Double Ristretto Espresso',
    description: 'Extracted with precision at 9 bars; rich hazelnut crema with bright Meyer lemon zest and dark cocoa finish.',
    priceINR: 190,
    category: 'coffee',
    categoryLabel: 'Espresso & Coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    badge: 'Single Origin',
    isFeatured: false,
    notes: 'Notes of dark cacao & wild honey (Chikmagalur Red Honey Process)',
  },
  {
    itemId: 'item-cortado-velvet',
    name: 'Artisan Cortado',
    description: 'Equal parts velvety micro-foamed organic milk and double shot espresso in an insulated 4.5oz glass.',
    priceINR: 230,
    category: 'coffee',
    categoryLabel: 'Espresso & Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    badge: 'Barista Pick',
    isFeatured: true,
    notes: 'Balanced sweetness with toasted hazelnut nuances',
  },
  {
    itemId: 'item-pourover-v60',
    name: 'V60 Hand Pour-Over',
    description: 'Meticulously bloom-extracted single estate micro-lot with subtle floral jasmine notes and vibrant bergamot clarity.',
    priceINR: 260,
    category: 'coffee',
    categoryLabel: 'Espresso & Coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    badge: 'Signature Brew',
    isFeatured: true,
    notes: 'Served in a warm ceramic carafe with tasting card',
  },
  {
    itemId: 'item-classic-flat-white',
    name: 'Silk Flat White',
    description: 'Short ristretto shots infused with glossy, fine micro-foam; smooth, creamy, and gently sweet without added sugar.',
    priceINR: 240,
    category: 'coffee',
    categoryLabel: 'Espresso & Coffee',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    badge: 'House Favourite',
    isFeatured: false,
    notes: 'Oat milk or almond milk upgrade available',
  },
  {
    itemId: 'item-aeropress-black',
    name: 'AeroPress Reserve Brew',
    description: 'Immersion extraction producing an exceptionally clean cup with full body and lingering caramel sweetness.',
    priceINR: 250,
    category: 'coffee',
    categoryLabel: 'Espresso & Coffee',
    image: 'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?auto=format&fit=crop&w=800&q=80',
    badge: 'Estate Lot',
    isFeatured: false,
    notes: 'Coorg Estate SLN-7988 varietal',
  },
  {
    itemId: 'item-traditional-kaapi-twist',
    name: 'Heritage Chicory Kaapi',
    description: 'Our artisanal tribute to the classic South Indian brass filter coffee, brewed with high-altitude peaberry and fresh steamed milk.',
    priceINR: 180,
    category: 'coffee',
    categoryLabel: 'Espresso & Coffee',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    badge: 'Heritage',
    isFeatured: false,
    notes: 'Frosted in brass tumbler & dabarah',
  },

  // --- Cold Drinks ---
  {
    itemId: 'item-coldbrew-tonic',
    name: '24-Hour Cold Brew Tonic',
    description: 'Steeped for 24 hours in cold spring water, paired with botanical Indian craft tonic, dehydrated blood orange, and fresh rosemary sprig.',
    priceINR: 280,
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    badge: 'Summer Special',
    isFeatured: true,
    notes: 'Naturally sparkling, crisp, and thirst-quenching',
  },
  {
    itemId: 'item-iced-spanish-latte',
    name: 'Iced Spanish Dulce Latte',
    description: 'Chilled espresso poured over iced condensed milk and velvety whole milk, topped with freshly grated Ceylon cinnamon.',
    priceINR: 270,
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular',
    isFeatured: false,
    notes: 'Decadent, chilled indulgence',
  },
  {
    itemId: 'item-nitro-cascade',
    name: 'Nitro Draft Cold Brew',
    description: 'Nitrogen-infused cold brew poured on tap with a cascading stout-like head, creamy mouthfeel, and zero dairy.',
    priceINR: 290,
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=800&q=80',
    badge: 'On Tap',
    isFeatured: false,
    notes: 'Naturally velvety without dairy or sweetener',
  },
  {
    itemId: 'item-matcha-cloud-tonic',
    name: 'Ceremonial Uji Iced Matcha',
    description: 'Stone-ground ceremonial grade Japanese green tea whisked with bamboo chasen, served over chilled oat milk and crushed ice.',
    priceINR: 310,
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    badge: 'Non-Coffee',
    isFeatured: false,
    notes: 'Antioxidant-rich, unsweetened or lightly sweetened with raw agave',
  },
  {
    itemId: 'item-sparkling-cascara-fizz',
    name: 'Sparkling Cascara Berry Tea',
    description: 'Brewed from dried coffee cherry husks with sparkling mineral water, pomegranate essence, and fresh mint.',
    priceINR: 240,
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
    badge: 'Zero Waste',
    isFeatured: false,
    notes: 'Fruity notes of dried hibiscus and rosehips',
  },

  // --- Bakery & Desserts ---
  {
    itemId: 'item-artisan-croissant',
    name: 'Laminated Butter Croissant',
    description: 'Baked fresh at dawn using 82% Normandy cultured butter; 27 gossamer-thin layers with a honeycomb interior and crisp shatter.',
    priceINR: 210,
    category: 'bakery',
    categoryLabel: 'Bakery & Desserts',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    badge: 'Morning Bake',
    isFeatured: true,
    notes: 'Served warm with optional house sea-salt churned butter',
  },
  {
    itemId: 'item-pain-au-chocolat',
    name: 'Valrhona Pain au Chocolat',
    description: 'Flaky golden pastry enveloping twin batons of bittersweet 66% Valrhona dark chocolate; warm and aromatic.',
    priceINR: 250,
    category: 'bakery',
    categoryLabel: 'Bakery & Desserts',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    badge: 'Bakery Classic',
    isFeatured: false,
    notes: 'Pairs exquisitely with our Cortado',
  },
  {
    itemId: 'item-cardamom-cinnamon-bun',
    name: 'Swedish Cardamom Knot',
    description: 'Soft yeasted brioche knot laced with freshly crushed green Malabar cardamom, Ceylon cinnamon, and pearl sugar crystals.',
    priceINR: 230,
    category: 'bakery',
    categoryLabel: 'Bakery & Desserts',
    image: 'https://images.unsplash.com/photo-1583338917451-face2751d8d5?auto=format&fit=crop&w=800&q=80',
    badge: 'House Recipe',
    isFeatured: false,
    notes: 'Spiced warmth inspired by Nordic fika culture',
  },
  {
    itemId: 'item-espresso-tiramisu',
    name: 'Cold Brew Espresso Tiramisu',
    description: 'House-made ladyfingers drenched in our reserve cold brew, layered with whipped Italian mascarpone and dusted with Dutch cocoa.',
    priceINR: 290,
    category: 'bakery',
    categoryLabel: 'Bakery & Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    badge: 'Chef Dessert',
    isFeatured: true,
    notes: 'Rich, airy, and gently caffeinated',
  },
  {
    itemId: 'item-sourdough-tartine',
    name: 'Avocado & Herb Ricotta Tartine',
    description: 'Toasted country sourdough slice smeared with house whipped herbed ricotta, Hass avocado, dukkah spice crunch, and cold-pressed olive oil.',
    priceINR: 340,
    category: 'bakery',
    categoryLabel: 'Bakery & Desserts',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    badge: 'Savory Bake',
    isFeatured: false,
    notes: 'Vegetarian · 36-hour wild ferment sourdough',
  },
];

async function seedDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error('\n❌ [Seed Error] MONGODB_URI environment variable is missing.');
    console.error('   Please provide MONGODB_URI in .env or backend/.env before running this script.');
    console.error('   Example: MONGODB_URI=mongodb://localhost:27017/daily_grind_cafe\n');
    process.exit(1);
  }

  try {
    console.log('\n⏳ Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB.');

    console.log(`📦 Upserting ${starterMenuItems.length} starter menu items (idempotent)...`);

    // Use bulkWrite with upsert to prevent duplicates on repeated runs
    const operations = starterMenuItems.map((item) => ({
      updateOne: {
        filter: { itemId: item.itemId },
        update: { $set: item },
        upsert: true,
      },
    }));

    const result = await MenuItem.bulkWrite(operations);
    console.log(
      `🎉 Seed completed successfully! Upserted: ${result.upsertedCount}, Modified: ${result.modifiedCount}, Matched: ${result.matchedCount}\n`
    );

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('\n❌ [Seed Error] Failed to seed database:', err.message);
    process.exit(1);
  }
}

seedDatabase();
