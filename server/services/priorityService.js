const calculatePriorityScore = (deadline, createdAt, status) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const createdDate = new Date(createdAt);

  let score = 0;

  // Base score from deadline proximity
  const timeDiff = deadlineDate - now;
  const daysDiff = timeDiff / (1000 * 60 * 60 * 24);

  if (daysDiff < 0) {
    // Overdue tasks get highest priority (1000-2000+ range)
    score += 1000 + Math.abs(daysDiff) * 10;
  } else if (daysDiff <= 1) {
    // Due within 24 hours (500-600 range)
    score += 500 + (1 - daysDiff) * 100;
  } else if (daysDiff <= 3) {
    // Due within 3 days (300-400 range)
    score += 300 + (3 - daysDiff) * 50;
  } else if (daysDiff <= 7) {
    // Due within a week (100-240 range)
    score += 100 + (7 - daysDiff) * 20;
  } else {
    // Due later (0-50 range, decreasing as deadline gets further)
    score += Math.max(0, 50 - daysDiff);
  }

  // Adjust for status (multipliers for better differentiation)
  if (status === 'In Progress') {
    score *= 1.5; // 50% boost for active tasks
  } else if (status === 'Pending') {
    score *= 1.2; // 20% boost for pending tasks
  }
  // Completed tasks keep their calculated score (no multiplier)

  // Slight boost for newer tasks if same priority (0-10 points)
  const ageInDays = (now - createdDate) / (1000 * 60 * 60 * 24);
  score += Math.max(0, 10 - ageInDays);

  return Math.round(score * 100) / 100; // Round to 2 decimal places
};

// Function to recalculate priority for all tasks (useful for periodic updates)
const recalculateAllPriorities = async (Task) => {
  try {
    const tasks = await Task.find({});
    const updates = [];

    for (const task of tasks) {
      const newScore = calculatePriorityScore(task.deadline, task.createdAt, task.status);
      if (newScore !== task.priorityScore) {
        updates.push({
          updateOne: {
            filter: { _id: task._id },
            update: { priorityScore: newScore }
          }
        });
      }
    }

    if (updates.length > 0) {
      await Task.bulkWrite(updates);
      console.log(`Updated priority scores for ${updates.length} tasks`);
    }

    return updates.length;
  } catch (error) {
    console.error('Error recalculating priorities:', error);
    return 0;
  }
};

module.exports = { calculatePriorityScore, recalculateAllPriorities };