import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { io } from 'socket.io-client';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useGetAnalyticsQuery } from '../features/analytics/analyticsSlice';
import { logout } from '../features/auth/authSlice';
import { useCreateTaskMutation, useDeleteTaskMutation, useGetTasksQuery, useUpdateTaskMutation } from '../features/tasks/tasksSlice';

const socket = io('https://saas-t8po.onrender.com/');

const Dashboard = () => {
  const dispatch = useDispatch();
  const { data: tasks = [], refetch: refetchTasks } = useGetTasksQuery();
  const { data: analytics, refetch: refetchAnalytics } = useGetAnalyticsQuery();
  const [createTask] = useCreateTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();
  const [showTaskForm, setShowTaskForm] = useState(false);

  useEffect(() => {
    socket.on('task_created', () => {
      refetchTasks();
      refetchAnalytics();
      toast.info('New task created!');
    });

    socket.on('task_updated', () => {
      refetchTasks();
      refetchAnalytics();
      toast.info('Task updated!');
    });

    socket.on('task_deleted', () => {
      refetchTasks();
      refetchAnalytics();
      toast.info('Task deleted!');
    });

    socket.on('priorities_recalculated', () => {
      refetchTasks();
      refetchAnalytics();
      toast.info('Task priorities updated!');
    });

    return () => {
      socket.off('task_created');
      socket.off('task_updated');
      socket.off('task_deleted');
      socket.off('priorities_recalculated');
    };
  }, [refetchTasks]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData).unwrap();
      setShowTaskForm(false);
      toast.success('Task created successfully!');
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      await updateTask({ id, ...updates }).unwrap();
      toast.success('Task updated successfully!');
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id).unwrap();
      toast.success('Task deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Productivity Dashboard</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowTaskForm(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Add Task
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <AnalyticsDashboard analytics={analytics} />
          
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Tasks</h2>
            <TaskList 
              tasks={tasks} 
              onUpdate={handleUpdateTask} 
              onDelete={handleDeleteTask} 
            />
          </div>
        </div>
      </main>

      {showTaskForm && (
        <TaskForm 
          onSubmit={handleCreateTask} 
          onCancel={() => setShowTaskForm(false)} 
        />
      )}
    </div>
  );
};

export default Dashboard;