import Product from '../models/product.js';
import cloudinary from '../config/cloudinary.js';

export const getProducts = async (req, res) => {
  const { keyword = '', category = '' } = req.query;

  const query = {
    name: { $regex: keyword, $options: 'i' },
  };

  if (category) {
    query.category = category;
  }

  const products = await Product.find(query).sort({ createdAt: -1 });
  res.json(products);
};

export const getFeaturedProducts = async (req, res) => {
  const products = await Product.find({ featured: true }).limit(8);
  res.json(products);
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
};

export const createProduct = async (req, res) => {
  const { name, description, price, category, stock, featured, image } = req.body;

  const product = await Product.create({
    name,
    description,
    price,
    category,
    stock,
    featured,
    image,
  });

  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  product.name = req.body.name ?? product.name;
  product.description = req.body.description ?? product.description;
  product.price = req.body.price ?? product.price;
  product.category = req.body.category ?? product.category;
  product.stock = req.body.stock ?? product.stock;
  product.featured = req.body.featured ?? product.featured;
  product.image = req.body.image ?? product.image;

  const updated = await product.save();
  res.json(updated);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  if (product.image?.public_id) {
    await cloudinary.uploader.destroy(product.image.public_id);
  }

  await product.deleteOne();
  res.json({ message: 'Product removed' });
};