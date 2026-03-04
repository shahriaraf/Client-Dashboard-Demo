import React from 'react';

const activities = [
  {
    id: 1,
    type: 'order',
    title: 'New order placed',
    description: 'Sarah Johnson ordered MacBook Pro',
    time: '2 minutes ago',
    icon: '🛒',
  },
  {
    id: 2,
    type: 'user',
    title: 'New user registered',
    description: 'Michael Brown created an account',
    time: '15 minutes ago',
    icon: '👤',
  },
  {
    id: 3,
    type: 'payment',
    title: 'Payment received',
    description: '$2,450.00 from Emily Davis',
    time: '1 hour ago',
    icon: '💰',
  },
  {
    id: 4,
    type: 'review',
    title: 'New review submitted',
    description: '5-star rating on iPhone 15 Pro',
    time: '3 hours ago',
    icon: '⭐',
  },
];

const ActivityFeed = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800">Recent Activity</h2>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-lg">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800">{activity.title}</p>
              <p className="text-sm text-slate-500 truncate">{activity.description}</p>
              <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;