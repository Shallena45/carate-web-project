import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Product from '../models/Product.js';
import Admin from '../models/Admin.js';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from backend/.env
dotenv.config({ path: join(__dirname, '../.env') });

// Product data from frontend
const products = [
  {
    name: 'Diamond Solitaire Ring',
    category: 'Rings',
    material: 'Diamond',
    price: 697500,
    size: 'US 6 (Resizable)',
    weight: '3.2g',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500',
    description: 'Elegant diamond solitaire ring in 18k white gold setting',
    stock: 15,
    featured: true,
  },
  {
    name: 'Gold Pearl Necklace',
    category: 'Necklaces',
    material: 'Gold',
    price: 530000,
    size: '18 inches',
    weight: '12.5g',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    description: 'Classic pearl necklace with 22k gold clasp',
    stock: 20,
    featured: true,
  },
  {
    name: 'Silver Hoop Earrings',
    category: 'Earrings',
    material: 'Silver',
    price: 83500,
    size: '1.5 inch diameter',
    weight: '4.8g',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500',
    description: 'Modern sterling silver hoop earrings',
    stock: 30,
    featured: false,
  },
  {
    name: 'Emerald Tennis Bracelet',
    category: 'Bracelets',
    material: 'Gemstone',
    price: 920000,
    size: '7 inches (Adjustable)',
    weight: '15.3g',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
    description: 'Stunning emerald tennis bracelet in platinum',
    stock: 8,
    featured: true,
  },
  {
    name: 'Rose Gold Band',
    category: 'Rings',
    material: 'Gold',
    price: 251000,
    size: 'US 7 (Resizable)',
    weight: '2.1g',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500',
    description: 'Minimalist rose gold wedding band',
    stock: 25,
    featured: false,
  },
  {
    name: 'Sapphire Pendant',
    category: 'Necklaces',
    material: 'Gemstone',
    price: 446500,
    size: '16 inches chain',
    weight: '5.7g',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
    description: 'Blue sapphire pendant with diamond accents',
    stock: 12,
    featured: false,
  },
  {
    name: 'Diamond Stud Earrings',
    category: 'Earrings',
    material: 'Diamond',
    price: 558000,
    size: '0.5 carat total',
    weight: '1.8g',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500',
    description: 'Classic diamond stud earrings, 1 carat total weight',
    stock: 18,
    featured: true,
  },
  {
    name: 'Gold Chain Bracelet',
    category: 'Bracelets',
    material: 'Gold',
    price: 223000,
    size: '7.5 inches',
    weight: '8.9g',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500',
    description: 'Delicate 18k gold chain bracelet',
    stock: 22,
    featured: false,
  },
];

// Default admin user
const adminUser = {
  email: 'admin@carate.com',
  password: 'admin123',
  name: 'Admin User',
  role: 'admin',
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await Admin.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Inserted ${createdProducts.length} products`);

    // Create admin user
    const admin = await Admin.create(adminUser);
    console.log(`✅ Created admin user: ${admin.email}`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Admin Credentials:');
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Password: ${adminUser.password}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
