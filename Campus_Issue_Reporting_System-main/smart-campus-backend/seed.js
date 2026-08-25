const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('./models/User');
const Issue = require('./models/Issue');

async function seedDatabase() {
  try {
    // ✅ FIXED CONNECTION (removed old options)
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await Issue.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('password123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@college.edu',
      password: adminPassword,
      role: 'admin'
    });

    // Create staff
    const staffPassword = await bcrypt.hash('password123', 10);
    const staff1 = await User.create({
      name: 'John Electrician',
      email: 'john@college.edu',
      password: staffPassword,
      role: 'staff'
    });
    const staff2 = await User.create({
      name: 'Maria Plumber',
      email: 'maria@college.edu',
      password: staffPassword,
      role: 'staff'
    });

    // Create students
    const studentPassword = await bcrypt.hash('password123', 10);
    const student1 = await User.create({
      name: 'Raj Student',
      email: 'raj@college.edu',
      password: studentPassword,
      role: 'student'
    });
    const student2 = await User.create({
      name: 'Priya Student',
      email: 'priya@college.edu',
      password: studentPassword,
      role: 'student'
    });

    // Sample issues
    const issues = [
      {
        title: 'Broken water tap in washroom',
        description: 'The water tap is leaking',
        category: 'Plumbing',
        status: 'Pending',
        priority: 'High',
        reportedBy: student1._id
      },
      {
        title: 'Projector not working',
        description: 'No display in lecture hall',
        category: 'Electrical',
        status: 'In Progress',
        priority: 'High',
        reportedBy: student2._id,
        assignedTo: staff1._id
      }
    ];

    await Issue.insertMany(issues);

    console.log('✅ Database Seeded Successfully');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedDatabase();