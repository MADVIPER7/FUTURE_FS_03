const { ContactMessage } = require('../models');

// Get all contact messages (admin)
exports.getAll = async (req, res) => {
  try {
    const messages = await ContactMessage.findAll({ order: [['created_at', 'DESC']] });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Submit contact form (public)
exports.create = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !message) {
      return res.status(400).json({ error: 'Name and message are required.' });
    }

    const contactMessage = await ContactMessage.create({ name, email, phone, message });
    res.status(201).json({ message: 'Message sent successfully!', data: contactMessage });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete contact message (admin)
exports.remove = async (req, res) => {
  try {
    const msg = await ContactMessage.findByPk(req.params.id);
    if (!msg) return res.status(404).json({ error: 'Message not found' });

    await msg.destroy();
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
