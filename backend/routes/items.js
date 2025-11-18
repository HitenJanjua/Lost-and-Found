const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get all items (only approved items for public)
router.get('/', async (req, res) => {
  try {
    const { status, category, search } = req.query;
    let query = { approved: true }; // Only show approved items
    
    if (status) {
      query.status = status;
    }
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    
    const items = await Item.find(query)
      .populate('postedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single item (only approved items for public)
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('postedBy', 'name');
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    // Only show approved items to public, or items posted by the user
    const token = req.headers.authorization?.split(' ')[1];
    if (!item.approved && !token) {
      return res.status(403).json({ error: 'Item pending approval' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new item (requires authentication)
router.post('/', authenticate, async (req, res) => {
  try {
    const itemData = {
      ...req.body,
      postedBy: req.user._id,
      approved: false // Items need admin approval
    };
    const item = new Item(itemData);
    await item.save();
    
    const populatedItem = await Item.findById(item._id).populate('postedBy', 'name username');
    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update item (mark as claimed) - Only admins can claim items
router.patch('/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { ...req.body, claimedBy: req.user._id }, // Track which admin claimed it
      { new: true, runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    const populatedItem = await Item.findById(item._id).populate('postedBy', 'name').populate('claimedBy', 'name');
    res.json(populatedItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

