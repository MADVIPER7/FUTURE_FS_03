const { Testimonial } = require('../models');

// Get all testimonials
exports.getAll = async (req, res) => {
  try {
    const testimonials = await Testimonial.findAll({ order: [['createdAt', 'DESC']] });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create testimonial (admin)
exports.create = async (req, res) => {
  try {
    const { name, review, rating, avatar } = req.body;
    const testimonial = await Testimonial.create({ name, review, rating, avatar });
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete testimonial (admin)
exports.remove = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByPk(req.params.id);
    if (!testimonial) return res.status(404).json({ error: 'Testimonial not found' });

    await testimonial.destroy();
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
