const { Membership } = require('../models');

// Get all memberships
exports.getAll = async (req, res) => {
  try {
    const memberships = await Membership.findAll({ order: [['price', 'ASC']] });
    res.json(memberships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single membership
exports.getOne = async (req, res) => {
  try {
    const membership = await Membership.findByPk(req.params.id);
    if (!membership) return res.status(404).json({ error: 'Membership not found' });
    res.json(membership);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create membership (admin)
exports.create = async (req, res) => {
  try {
    const { plan_name, price, duration, description, features } = req.body;
    const membership = await Membership.create({ plan_name, price, duration, description, features });
    res.status(201).json(membership);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update membership (admin)
exports.update = async (req, res) => {
  try {
    const membership = await Membership.findByPk(req.params.id);
    if (!membership) return res.status(404).json({ error: 'Membership not found' });

    const { plan_name, price, duration, description, features } = req.body;
    await membership.update({ plan_name, price, duration, description, features });
    res.json(membership);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete membership (admin)
exports.remove = async (req, res) => {
  try {
    const membership = await Membership.findByPk(req.params.id);
    if (!membership) return res.status(404).json({ error: 'Membership not found' });

    await membership.destroy();
    res.json({ message: 'Membership deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
