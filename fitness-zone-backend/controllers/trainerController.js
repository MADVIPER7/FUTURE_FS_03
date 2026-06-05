const { Trainer } = require('../models');
const path = require('path');
const fs = require('fs');

// Get all trainers
exports.getAll = async (req, res) => {
  try {
    const trainers = await Trainer.findAll({ order: [['createdAt', 'DESC']] });
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single trainer
exports.getOne = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
    res.json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create trainer (admin)
exports.create = async (req, res) => {
  try {
    const { name, specialization, experience, bio } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const trainer = await Trainer.create({ name, specialization, experience, bio, image });
    res.status(201).json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update trainer (admin)
exports.update = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });

    const { name, specialization, experience, bio } = req.body;
    const updateData = { name, specialization, experience, bio };

    if (req.file) {
      // Delete old image if exists
      if (trainer.image) {
        const oldPath = path.join(__dirname, '..', trainer.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updateData.image = `/uploads/${req.file.filename}`;
    }

    await trainer.update(updateData);
    res.json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete trainer (admin)
exports.remove = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });

    // Delete image file
    if (trainer.image) {
      const imgPath = path.join(__dirname, '..', trainer.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await trainer.destroy();
    res.json({ message: 'Trainer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
