const Product = require("../models/product");

exports.getAll = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.addProduct = async (req, res) => {
  const p = new Product(req.body);
  await p.save();
  res.status(201).json({ message: 'Product Added', product: p });
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};