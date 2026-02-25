require('dotenv').config();
const express = require('express');
const sequelize = require('./models/sequelize');
const taskRoutes = require('./routes/task');
const authRoutes = require('./routes/auth');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

app.use('/tasks', taskRoutes);
app.use('/auth', authRoutes);

sequelize.sync({ force: false }).then(() => {
  const port = process.env.PORT || 3000;
  console.log(`✅ Database synced`);
  console.log(`🚀 Server running at: http://localhost:${port}`);
  app.listen(port, () => {});
});
