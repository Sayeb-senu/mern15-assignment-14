const express = require('express');
const userRoutes = require('./routes/userRoutes');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Log every incoming request
app.use(logger);

// Route 1: Home
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Express Server'
  });
});

// Route 2: User (controller is registered in userRoutes)
app.use('/', userRoutes);

// Route 4: Login - set the required cookie
app.get('/login', (req, res) => {
  res.cookie('user', 'john', {
    httpOnly: true,
    sameSite: 'lax'
  });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    cookie: 'user=john'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
