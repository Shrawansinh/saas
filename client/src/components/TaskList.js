import React from 'react';

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  const getPriorityBadge = (score) => {
    // Priority ranges based on the new scoring system:
    // Overdue: 1000+ (with multipliers: 1200+ for pending, 1500+ for in progress)
    // Due within 24h: 500-600 (with multipliers: 600-720 for pending, 750-900 for in progress)
    // Due within 3 days: 300-400 (with multipliers: 360-480 for pending, 450-600 for in progress)
    // Due within week: 100-240 (with multipliers: 120-288 for pending, 150-360 for in progress)
    // Due later: 0-50 (with multipliers: 0-60 for pending, 0-75 for in progress)
    
    if (score >= 800) return { text: 'Critical', color: 'bg-red-600 text-white' };
    if (score >= 500) return { text: 'High', color: 'bg-red-100 text-red-800' };
    if (score >= 300) return { text: 'Medium', color: 'bg-yellow-100 text-yellow-800' };
    if (score >= 100) return { text: 'Low', color: 'bg-blue-100 text-blue-800' };
    return { text: 'Very Low', color: 'bg-gray-100 text-gray-800' };
  };

  const isOverdue = (deadline) => {
    return new Date(deadline) < new Date();
  };

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {tasks.map((task) => {
          const priority = getPriorityBadge(task.priorityScore);
          const overdue = isOverdue(task.deadline);
          
          return (
            <li key={task._id} className={`px-6 py-4 ${overdue ? 'bg-red-50' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <h3 className={`text-lg font-medium ${overdue ? 'text-red-900' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>
                    <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priority.color}`}>
                      {priority.text}
                    </span>
                    <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      Score: {task.priorityScore}
                    </span>
                    {overdue && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Overdue
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-600">{task.description}</p>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <span className="mr-4">Category: {task.category}</span>
                    <span className="mr-4">Status: {task.status}</span>
                    <span>Deadline: {new Date(task.deadline).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    value={task.status}
                    onChange={(e) => onUpdate(task._id, { status: e.target.value })}
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <button
                    onClick={() => onDelete(task._id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {tasks.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No tasks yet. Create your first task!
        </div>
      )}
    </div>
  );
};

export default TaskList;