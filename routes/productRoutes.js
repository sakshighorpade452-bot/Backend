const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { getAll, addProduct, deleteProduct } = require("../controllers/productController");

// ✅ Product Model - mongoose madhun - Path chi garaj nahi!
const Product = mongoose.models.Product || mongoose.model('Product');

// ✅ SEED
router.get("/seed", async (req, res) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) return res.json({ message: 'Adhich Products ahet: ' + count });

    const seed = [
      { name: 'Soybean Seeds', price: 450, oldPrice: 550, category: 'Seeds', stock: 50, image: 'soya.jpg', description: 'High quality 5kg pack', desc: 'High quality 5kg pack' },
      { name: 'Wheat Seeds', price: 320, oldPrice: 400, category: 'Seeds', stock: 50, image: 'wheat.jpg', description: 'Premium wheat 5kg', desc: 'Premium wheat 5kg' },
      { name: 'Urea Fertilizer', price: 299, oldPrice: 350, category: 'Fertilizer', stock: 50, image: 'urea.jpg', description: '50kg bag - Fast growth', desc: '50kg bag - Fast growth' },
      { name: 'Organic Fertilizer', price: 899, oldPrice: 1100, category: 'Fertilizer', stock: 50, image: 'organic.jpg', description: '100% Organic 10kg', desc: '100% Organic 10kg' },
      { name: 'Mini Tractor', price: 450000, oldPrice: 500000, category: 'Equipment', stock: 5, image: 'mini.jpg', description: '18 HP - 2 Year Warranty', desc: '18 HP - 2 Year Warranty' },
      { name: 'Water Pump', price: 12500, oldPrice: 15000, category: 'Equipment', stock: 10, image: 'water.jpg', description: '2 HP Motor - Copper Winding', desc: '2 HP Motor - Copper Winding' },
      { name: 'Sprayer Machine', price: 4500, oldPrice: 5500, category: 'Equipment', stock: 15, image: 'sprayer1.jpg', description: '16L Battery Sprayer', desc: '16L Battery Sprayer' },
      { name: 'Crop Protector', price: 650, oldPrice: 800, category: 'Pesticides', stock: 40, image: 'protector.jpg', description: 'All crops sathi - 1L', desc: 'All crops sathi - 1L' },
    ];
    await Product.insertMany(seed);
    res.json({ message: '8 Products Backend madhe Add zale! ✅' });
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", getAll);
router.post("/add", addProduct);
router.post("/", addProduct);
router.delete("/:id", deleteProduct);

module.exports = router;