// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const listEndpoints = require("express-list-endpoints");
// Load environment variables from .env file
dotenv.config();

// Initialize the Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully.');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

// Start the server after connecting to the database
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
      // Print all endpoints
  console.table(listEndpoints(app));
  });
};

startServer();

// Define routes
const adminRoute=require('./routes/adminRoutes');
const userRoute=require('./routes/userRoutes');
const employerRoute=require('./routes/employerRoutes')
const jobRoute=require('./routes/jobRoutes');
const applyRoute=require('./routes/applicationRoutes');
const candidateRoute=require('./routes/candidateRoutes');
app.use('/api/candidate',candidateRoute);
app.use('/api/apply',applyRoute);
app.use('/api/jobs',jobRoute);
app.use('/api/employer',employerRoute);
app.use('/api/user',userRoute);
app.use('/api/admin',adminRoute);
// Root endpoint
app.get('/', (req, res) => {
  res.send('Welcome to the Job Board Backend API!');
});
