import React from 'react';

const AnalyticsDashboard = ({ analytics }) => {
  if (!analytics) {
    return <div className="text-center py-8">Loading analytics...</div>;
  }

  const {
    totalTasks,
    completedTasks,
    pendingTasks,
    inProgressTasks,
    tasksCompletedToday,
    mostActiveCategory,
    categoryDistribution,
    activityByDay
  } = analytics;

  return (
    <div className="space-y-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard label="Total Tasks" value={totalTasks} icon="T" color="bg-indigo-500" />
        <StatCard label="Completed" value={completedTasks} icon="C" color="bg-green-500" />
        <StatCard label="Pending" value={pendingTasks} icon="P" color="bg-yellow-500" />
        <StatCard label="In Progress" value={inProgressTasks} icon="I" color="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Activity</h3>
          <div className="space-y-3">
            {activityByDay.length > 0 ? (
              activityByDay.map((item) => (
                <div key={item.date} className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-sm text-gray-600">{item.date}</span>
                  <span className="text-lg font-semibold text-gray-900">{item.count}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No activity recorded today yet.</p>
            )}
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6 space-y-4">
          <div>
            <p className="text-sm text-gray-500">You completed</p>
            <p className="text-3xl font-bold text-gray-900">{tasksCompletedToday}</p>
            <p className="text-sm text-gray-500">tasks today</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Most active category</p>
            <p className="text-2xl font-bold text-gray-900">{mostActiveCategory}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Category distribution</p>
            <div className="space-y-2">
              {categoryDistribution.length > 0 ? (
                categoryDistribution.map((item) => (
                  <div key={item.category} className="flex items-center justify-between text-sm text-gray-700">
                    <span>{item.category}</span>
                    <span>{item.count}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No categories available yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => (
  <div className="bg-white shadow rounded-lg overflow-hidden">
    <div className="p-5 flex items-center">
      <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-lg font-bold`}>
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

export default AnalyticsDashboard;