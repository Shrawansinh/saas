const Task = require('../models/Task');
const mongoose = require('mongoose');

exports.getAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Total tasks
    const totalTasks = await Task.countDocuments({ userId });
    
    // Completed tasks
    const completedTasks = await Task.countDocuments({ userId, status: 'Completed' });
    
    // Pending tasks
    const pendingTasks = await Task.countDocuments({ userId, status: 'Pending' });
    
    // In Progress tasks
    const inProgressTasks = await Task.countDocuments({ userId, status: 'In Progress' });
    
    // Tasks completed today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const tasksCompletedToday = await Task.countDocuments({
      userId,
      status: 'Completed',
      updatedAt: { $gte: today, $lt: tomorrow }
    });
    
    // Most active category
    const categoryStats = await Task.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    const categoryDistribution = categoryStats.map((item) => ({
      category: item._id,
      count: item.count
    }));
    const mostActiveCategory = categoryDistribution.length > 0 ? categoryDistribution[0].category : 'None';

    const activityStats = await Task.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId), createdAt: { $gte: today } } },
      { $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 }
      } },
      { $sort: { _id: 1 } }
    ]);

    const activityByDay = activityStats.map((entry) => ({
      date: entry._id,
      count: entry.count
    }));

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      tasksCompletedToday,
      mostActiveCategory,
      categoryDistribution,
      activityByDay
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};