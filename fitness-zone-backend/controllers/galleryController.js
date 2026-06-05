const { GalleryImage } = require('../models');
const path = require('path');
const fs = require('fs');

// Get all gallery images
exports.getAll = async (req, res) => {
  try {
    const images = await GalleryImage.findAll({ order: [['uploaded_at', 'DESC']] });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Upload gallery image (admin)
exports.create = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload an image' });
    }
    const { caption } = req.body;
    const image = await GalleryImage.create({
      image: `/uploads/${req.file.filename}`,
      caption: caption || '',
    });
    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete gallery image (admin)
exports.remove = async (req, res) => {
  try {
    const image = await GalleryImage.findByPk(req.params.id);
    if (!image) return res.status(404).json({ error: 'Image not found' });

    // Delete file from disk
    const imgPath = path.join(__dirname, '..', image.image);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);

    await image.destroy();
    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
