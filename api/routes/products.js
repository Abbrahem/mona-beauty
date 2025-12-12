import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import Product from '../../server/models/Product.js';
import { verifyAdmin } from '../../server/middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', async (req, res) => {
  try {
    const { category, soldOut, search, limit } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (soldOut !== undefined) query.soldOut = soldOut === 'true';
    if (search) query.name = { $regex: search, $options: 'i' };
    
    let productsQuery = Product.find(query).sort({ createdAt: -1 });
    
    if (limit) {
      productsQuery = productsQuery.limit(parseInt(limit));
    }
    
    const products = await productsQuery;
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', verifyAdmin, upload.array('images', 10), async (req, res) => {
  try {
    const images = [];
    
    for (let file of req.files) {
      const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      const buffer = await sharp(file.buffer)
        .resize(800, 800, { fit: 'inside' })
        .jpeg({ quality: 80 })
        .toBuffer();
      
      // For Vercel, you might want to upload to cloud storage (S3, Cloudinary, etc.)
      // For now, we'll store as base64 in MongoDB (not recommended for production)
      const base64Image = `data:image/jpeg;base64,${buffer.toString('base64')}`;
      images.push(base64Image);
    }

    const product = new Product({
      ...req.body,
      images
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', verifyAdmin, upload.array('images', 10), async (req, res) => {
  try {
    let updateData = { ...req.body };
    
    if (req.files && req.files.length > 0) {
      const images = [];
      for (let file of req.files) {
        const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
        const buffer = await sharp(file.buffer)
          .resize(800, 800, { fit: 'inside' })
          .jpeg({ quality: 80 })
          .toBuffer();
        
        const base64Image = `data:image/jpeg;base64,${buffer.toString('base64')}`;
        images.push(base64Image);
      }
      updateData.images = images;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/toggle-sold', verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    product.soldOut = !product.soldOut;
    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
