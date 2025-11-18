const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Apply authentication and admin check to all routes
router.use(authenticate);
router.use(requireAdmin);

// Get all items (approved and pending) for admin
router.get('/items', async (req, res) => {
  try {
    const { approved, status } = req.query;
    let query = {};
    
    if (approved !== undefined) {
      query.approved = approved === 'true';
    }
    
    if (status) {
      query.status = status;
    }
    
    const items = await Item.find(query)
      .populate('postedBy', 'name username')
      .populate('approvedBy', 'name username')
      .populate('claimedBy', 'name username')
      .sort({ createdAt: -1 });
    
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Approve an item
router.patch('/items/:id/approve', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      {
        approved: true,
        approvedBy: req.user._id
      },
      { new: true, runValidators: true }
    )
      .populate('postedBy', 'name username')
      .populate('approvedBy', 'name username')
      .populate('claimedBy', 'name username');
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Reject/Delete an item
router.delete('/items/:id', async (req, res) => {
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

// Mark lost item as found (admin can change status)
router.patch('/items/:id/mark-found', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status: 'Found' },
      { new: true, runValidators: true }
    )
      .populate('postedBy', 'name username')
      .populate('approvedBy', 'name username')
      .populate('claimedBy', 'name username');
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Mark item as claimed (admin only)
router.patch('/items/:id/claim', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { 
        claimed: true,
        claimedBy: req.user._id
      },
      { new: true, runValidators: true }
    )
      .populate('postedBy', 'name username')
      .populate('approvedBy', 'name username')
      .populate('claimedBy', 'name username');
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

