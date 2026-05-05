const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const analyticsRoutes = require('./routes/analytics');
const { errorHandler } = require('./middlewares/errorHandler');
const { initializeSocket } = require('./sockets/socketHandler');
const { recalculateAllPriorities } = require('./services/priorityService');
const Task = require('./models/Task');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/analytics', analyticsRoutes);

// Error handling middleware
app.use(errorHandler);

// Socket.io initialization
initializeSocket(io);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB connected');
  
  // Run initial priority recalculation
  recalculateAllPriorities(Task);
  
  // Set up periodic priority recalculation (every hour)
  setInterval(() => {
    recalculateAllPriorities(Task);
  }, 60 * 60 * 1000); // 1 hour in milliseconds
})
.catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});