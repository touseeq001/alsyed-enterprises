require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const contactRoutes = require('./routes/contactRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const requestRoutes = require('./routes/requestRoutes');
const workerRoutes = require('./routes/workerRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(morgan('dev'));
app.use(cors({ origin: ["https://my-first-project-bay-two.vercel.app", "https://alsyed-enterprises.vercel.app", "http://localhost:3000"], credentials: true }));app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.get('/health', (req, res) => res.json({ success: true, message: 'Backend is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/workers', workerRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

const bootstrapAdmin = async () => {
  try {
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@alsyed.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@1234';
    let adminUser = await User.findOne({ email: adminEmail });

    if (!adminUser) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      adminUser = await User.create({
        name: 'ALSYED Admin',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
        phone: '+1234567890',
      });
      console.log(`Admin account created: ${adminEmail}`);
    } else {
      if (adminUser.role !== 'admin' && adminUser.role !== 'superadmin') {
        adminUser.role = 'admin';
      }
      if (!adminUser.password || !adminUser.password.startsWith('$2') || adminUser.password === adminPassword) {
        adminUser.password = await bcrypt.hash(adminPassword, 10);
      }
      await adminUser.save();
      console.log(`Admin account ready: ${adminEmail}`);
    }
  } catch (error) {
    console.warn('Admin bootstrap skipped:', error.message);
  }
};

connectDB().then(() => {
  bootstrapAdmin().finally(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  });
});
//deploy update