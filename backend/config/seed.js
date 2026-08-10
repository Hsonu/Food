const mongoose = require("mongoose");
const Admin = require("../models/Admin");
const Product = require("../models/Product");
require("dotenv").config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/tma_agricultural";

const products = [
  {
    name: "Potato",
    nameAr: "البطاطس",
    slug: "potato",
    description: "Premium quality potatoes grown with precision in nutrient-rich soils for exceptional taste and texture.",
    descriptionAr: "بطاطس عالية الجودة تُزرع بدقة في تربة غنية بالعناصر الغذائية للحصول على طعم وقوام استثنائيين.",
    image: "/images/products/potato.jpg",
    category: "vegetables",
  },
  {
    name: "Tomato",
    nameAr: "الطماطم",
    slug: "tomato",
    description: "Vine-ripened tomatoes bursting with natural flavour, cultivated in controlled environments.",
    descriptionAr: "طماطم ناضجة على الكرمة تنبض بالنكهة الطبيعية، تُزرع في بيئات محكومة.",
    image: "/images/products/tomato.jpg",
    category: "vegetables",
  },
  {
    name: "Green Chilli",
    nameAr: "الفلفل الأخضر الحار",
    slug: "green-chilli",
    description: "Fresh, aromatic green chillies with the perfect balance of heat and flavour.",
    descriptionAr: "فلفل أخضر طازج وعطري بتوازن مثالي بين الحرارة والنكهة.",
    image: "/images/products/green-chilli.jpg",
    category: "vegetables",
  },
  {
    name: "Red Chilli",
    nameAr: "الفلفل الأحمر الحار",
    slug: "red-chilli",
    description: "Fully ripened red chillies with deep colour and rich, complex heat.",
    descriptionAr: "فلفل أحمر ناضج بالكامل بلون عميق وحرارة غنية ومعقدة.",
    image: "/images/products/red-chilli.jpg",
    category: "vegetables",
  },
  {
    name: "Mint",
    nameAr: "النعناع",
    slug: "mint",
    description: "Aromatic fresh mint leaves, hand-harvested for maximum fragrance and culinary appeal.",
    descriptionAr: "أوراق نعناع طازجة وعطرية، تُحصد يدوياً لأقصى قدر من العطر والجاذبية.",
    image: "/images/products/mint.jpg",
    category: "herbs",
  },
  {
    name: "Green Vegetables",
    nameAr: "الخضروات الخضراء",
    slug: "green-vegetables",
    description: "A curated selection of premium leafy greens and fresh green vegetables.",
    descriptionAr: "مجموعة مختارة من الخضروات الورقية الخضراء المتميزة والخضروات الطازجة.",
    image: "/images/products/green-vegetables.jpg",
    category: "vegetables",
  },
  {
    name: "Cucumber",
    nameAr: "الخيار",
    slug: "cucumber",
    description: "Crisp, refreshing cucumbers grown in optimal conditions for superior taste and texture.",
    descriptionAr: "خيار مقرمش ومنعش يُزرع في ظروف مثالية لطعم وقوام فائقين.",
    image: "/images/products/cucumber.jpg",
    category: "vegetables",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Seed admin
    const existingAdmin = await Admin.findOne({ username: "admin" });
    if (!existingAdmin) {
      await Admin.create({
        username: "admin",
        password: "admin123", // Will be hashed by pre-save hook
      });
      console.log("✅ Admin user created (username: admin, password: admin123)");
    } else {
      console.log("Admin user already exists");
    }

    // Seed products
    for (const product of products) {
      const existing = await Product.findOne({ slug: product.slug });
      if (!existing) {
        await Product.create(product);
        console.log(`✅ Product created: ${product.name}`);
      } else {
        console.log(`Product already exists: ${product.name}`);
      }
    }

    console.log("\n✅ Seed completed!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

seed();
