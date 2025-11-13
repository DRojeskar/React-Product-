const Product = require("../models/Product");


exports.createProduct = async (req, res) => {
  try {
    const { name, category, price, description } = req.body;


    const image = req.file ? `/uploads/${req.file.filename}` : undefined;


    const product = await Product.create({ name, category, price, description, image });
    res.status(201).json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;


    const update = { ...req.body };
    if (req.file) update.image = `/uploads/${req.file.filename}`;


    const product = await Product.findByIdAndUpdate(productId, update, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await Product.findByIdAndDelete(pid);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Deleted", id: product._id });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};


exports.getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, page = 1, limit = 10 } = req.query;
    const q = {};
    if (category) q.category = category;
    if (minPrice || maxPrice) q.price = { $gte: Number(minPrice) || 0, $lte: Number(maxPrice) || 1e12 };
    if (search) q.name = { $regex: search, $options: "i" };

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Product.countDocuments(q)
    ]);

    res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit))
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.getSingleProduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await Product.findById(pid);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
