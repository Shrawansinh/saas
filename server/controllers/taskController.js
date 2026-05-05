const Task = require('../models/Task');
const { calculatePriorityScore, recalculateAllPriorities } = require('../services/priorityService');
const { getIo } = require('../sockets/socketHandler');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({ priorityScore: -1, createdAt: 1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.createTask = async (req, res) => {
  const { title, description, category, deadline } = req.body;

  try {
    const priorityScore = calculatePriorityScore(deadline, new Date(), 'Pending');
    
    const task = new Task({
      title,
      description,
      category,
      deadline,
      priorityScore,
      userId: req.user.id
    });

    await task.save();
    
    // Emit real-time event
    const io = getIo();
    if (io) io.emit('task_created', task);
    
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    let task = await Task.findOne({ _id: id, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Recalculate priority if deadline or status changed
    if (updates.deadline || updates.status) {
      const newDeadline = updates.deadline || task.deadline;
      const newStatus = updates.status || task.status;
      updates.priorityScore = calculatePriorityScore(newDeadline, task.createdAt, newStatus);
    }

    task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      updates,
      { new: true }
    );
    
    // Emit real-time event
    const io = getIo();
    if (io) io.emit('task_updated', task);
    
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const task = await Task.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    // Emit real-time event
    const io = getIo();
    if (io) io.emit('task_deleted', { id, userId: req.user.id });
    
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.recalculatePriorities = async (req, res) => {
  try {
    const updatedCount = await recalculateAllPriorities(Task);
    
    // Emit real-time event to notify all clients to refresh
    const io = getIo();
    if (io) io.emit('priorities_recalculated');
    
    res.json({ 
      message: `Recalculated priorities for ${updatedCount} tasks`,
      updatedCount 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};