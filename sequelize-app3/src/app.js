// src/app.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('express').json;
const { sequelize } = require('./database/models'); // models/index.js must export Sequelize instance
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(bodyParser());

// register routes
app.use('/api/products', productRoutes);

// error handler (last)
app.use(errorHandler);

const PORT = process.env.PORT || 9000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ DB connected');
    app.listen(PORT, () => console.log(`🚀 Server running http://localhost:${PORT}`));
  } catch (err) {
    console.error('DB connection failed', err);
  }
})();
