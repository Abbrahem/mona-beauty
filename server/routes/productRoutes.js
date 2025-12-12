import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import Product from '../models/Product.js';
import { verifyAdmin } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', async (req, res) => {
  try {
    const { category, soldOut, search } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (soldOut !== undefined) query.soldOut = soldOut === 'true';
    if (search) query.name = { $regex: search, $options: 'i' };
    
    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', verifyAdmin, upload.array('images', 10), async (req, res) => {
  try {
    const images = [];
    
    for (let file of req.files) {
      const compressedBuffer = await sharp(file.buffer)
        .resize(800, 800, { fit: 'inside' })
        .jpeg({ quality: 80 })
        .toBuffer();
      
      const base64Image = `data:image/jpeg;base64,${compressedBuffer.toString('base64')}`;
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
        const compressedBuffer = await sharp(file.buffer)
          .resize(800, 800, { fit: 'inside' })
          .jpeg({ quality: 80 })
          .toBuffer();
        
        const base64Image = `data:image/jpeg;base64,${compressedBuffer.toString('base64')}`;
        images.push(base64Image);
      }
      updateData.images = images;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/toggle-sold', verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    product.soldOut = !product.soldOut;
    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
