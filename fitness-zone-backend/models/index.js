const sequelize = require('../config/db');
const User = require('./User');
const Membership = require('./Membership');
const Trainer = require('./Trainer');
const GalleryImage = require('./GalleryImage');
const Testimonial = require('./Testimonial');
const ContactMessage = require('./ContactMessage');

module.exports = {
  sequelize,
  User,
  Membership,
  Trainer,
  GalleryImage,
  Testimonial,
  ContactMessage,
};
