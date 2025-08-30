const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./database/models');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require("./middlewares/errorHandler");

const app = express();
app.use(bodyParser.json());

// Routes
app.use('/api/users', userRoutes);

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  } catch (error) {
    console.error('❌ DB connection failed:', error);
  }
})();