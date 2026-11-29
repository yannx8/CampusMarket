const express = require('express');
const router = express.Router();
const ItemModel = require('../models/itemModel');
const verifyToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');
// GET: Public search, filtering, and pagination endpoint
router.get('/', async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    const items = await ItemModel.getFilteredAndPaged(search, category, minPrice, maxPrice, limit, offset);
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch(error) {
    next(error);
  }
});
// POST: Protected route for 'seller' role with image upload
router.post('/', verifyToken, authorizeRoles('seller'), upload.single('image'), async (req, res, next) => {
  try {
    const { title, price, category } = req.body;
    if(!title || !price || !category) {
      return res.status(400).json({ success: false, message: 'Please provide title, price, and category.' });
    }
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const newItem = await ItemModel.create({
      title,
      price,
      category,
      image_url: imageUrl,
      user_id: req.user.id
    });
    res.status(201).json({
      success: true, message: 'Listing created successfully', data: newItem
    });
  } catch(error) {
    next(error);
  }
});
// DELETE: Protected route (restricted to listing owner with seller role)
router.delete('/:id', verifyToken, authorizeRoles('seller'), async (req, res, next) => {
  try {
    const item = await ItemModel.getById(req.params.id);
    if(!item) {
      return res.status(404).json({ success: false, message: 'Item listing not found.' });
    }
    if(item.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only delete your own listings.' });
    }
    await ItemModel.delete(req.params.id);
    res.status(200).json({ success: true, message: 'Listing deleted successfully.' });
  } catch(error) {
    next(error);
  }
});
module.exports = router;
