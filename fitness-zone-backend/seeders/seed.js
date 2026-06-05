const bcrypt = require('bcryptjs');
const { sequelize, User, Membership, Trainer, Testimonial, GalleryImage, ContactMessage } = require('../models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Connecting to database to seed...');

    // Drop and re-sync database tables
    await sequelize.sync({ force: true });
    console.log('Database tables cleared and synchronized.');

    // 1. Seed Admin User
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);
    await User.create({
      username: 'admin',
      email: 'admin@fitnesszone.com',
      password: adminPassword,
      role: 'admin',
    });
    console.log('Admin user seeded (admin@fitnesszone.com / admin123)');

    // 2. Seed Memberships
    await Membership.bulkCreate([
      {
        plan_name: 'Monthly Basic',
        price: 1500,
        duration: '1 Month',
        description: 'Perfect for beginners starting their fitness journey.',
        features: ['Access to Cardio Section', 'Access to Weight Area', 'Locker Room & Shower Access', '1 Free Trainer Orientation Session'],
      },
      {
        plan_name: 'Quarterly Premium',
        price: 3800,
        duration: '3 Months',
        description: 'Most popular option for committed fitness enthusiasts.',
        features: ['Full Gym Access (All areas)', 'Customized Workout Plan', 'Free Diet & Nutrition Chart', '2 Personal Trainer Sessions/Month', 'Steam Bath Access (Once a week)'],
      },
      {
        plan_name: 'Yearly Elite',
        price: 12000,
        duration: '12 Months',
        description: 'Ultimate fitness package for year-round dedication.',
        features: ['Full Gym Access 24/7', 'Unrestricted Personal Training Guidance', 'Custom Diet & Supplement Plan', 'Unlimited Steam Bath Access', 'Free Gym T-Shirt & Shaker', 'Access to Group Workouts (Yoga/Zumba)'],
      },
    ]);
    console.log('Membership plans seeded.');

    // 3. Seed Trainers
    await Trainer.bulkCreate([
      {
        name: 'Vikram Sen',
        specialization: 'Bodybuilding & Strength Training',
        experience: '8 Years',
        bio: 'Certified gym trainer and former national-level bodybuilding competitor. Specialized in hypertrophy and athletic strength conditioning.',
        image: null, // Will use placeholder on frontend if null
      },
      {
        name: 'Sarah D Souza',
        specialization: 'Functional Training & HIIT',
        experience: '5 Years',
        bio: 'Expert in dynamic circuit training, weight management, and flexibility training. Helping clients burn fat and build endurance.',
        image: null,
      },
      {
        name: 'Rajesh Kumar',
        specialization: 'Yoga & Rehabilitation',
        experience: '10 Years',
        bio: 'Certified Yoga Master and physical rehab specialist. Focuses on posture correction, core stability, and holistic mind-body wellness.',
        image: null,
      },
    ]);
    console.log('Trainers seeded.');

    // 4. Seed Testimonials
    await Testimonial.bulkCreate([
      {
        name: 'Rohan Sharma',
        review: 'Best gym in Kovaipudur! The equipment is top-notch and the atmosphere is extremely motivating. Vikram helped me lose 12kg in 3 months!',
        rating: 5,
        avatar: null,
      },
      {
        name: 'Priya Nair',
        review: 'Clean facilities, professional trainers, and separate slots for ladies workout. Highly recommend Sarah for personal training!',
        rating: 5,
        avatar: null,
      },
      {
        name: 'Amit Patel',
        review: 'Great pricing compared to other commercial gyms. The quarterly plan is a steal. Steam bath and locker systems are well maintained.',
        rating: 4,
        avatar: null,
      },
    ]);
    console.log('Testimonials seeded.');

    // 5. Seed Contact Messages
    await ContactMessage.bulkCreate([
      {
        name: 'Suresh Kumar',
        email: 'suresh@example.com',
        phone: '9876543210',
        message: 'Hi, I would like to know if there are separate slots for ladies. Also, do you offer personal training?',
      },
      {
        name: 'Meera Krishnan',
        email: 'meera@example.com',
        phone: '9876543211',
        message: 'Interested in the Yearly Elite package. Can I come down for a free demo tomorrow?',
      },
    ]);
    console.log('Contact messages seeded.');

    console.log('✅ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
