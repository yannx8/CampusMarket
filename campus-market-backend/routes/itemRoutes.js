const express = require('express');
const router = express.Router();
const ItemModel = require('../models/itemModel');

// GET: Retrieve all item listings
router.get('/', async (req, res, next) => {
  try {
    const items = await ItemModel.getAll();
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
});

// GET: Retrieve a single item by ID
router.get('/:id', async (req, res, next) => {
  try {
    const item = await ItemModel.getById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item listing not found' });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

// POST: Create a new item listing
router.post('/', async (req, res, next) => {
  try {
    const { title, price, category, seller } = req.body;
    if (!title || !price || !category) {
      return res.status(400).json({ success: false, message: 'Please provide title, price, and category.' });
    }
    const newItem = await ItemModel.create({ title, price, category, seller });
    res.status(201).json({ success: true, message: 'Item created successfully', data: newItem });
  } catch (error) {
    next(error);
  }
});

// PUT: Update an existing item listing
router.put('/:id', async (req, res, next) => {
  try {
    const { title, price, category, seller } = req.body;
    const updatedItem = await ItemModel.update(req.params.id, { title, price, category, seller });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Item listing not found for update' });
    }
    res.status(200).json({ success: true, message: 'Item updated successfully', data: updatedItem });
  } catch (error) {
    next(error);
  }
});

// DELETE: Remove an item listing
router.delete('/:id', async (req, res, next) => {
  try {
    const success = await ItemModel.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Item listing not found for deletion' });
    }
    res.status(200).json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;