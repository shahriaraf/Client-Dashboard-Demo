import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import Chart from './components/Chart';
import RecentOrders from './components/RecentOrders';
import ActivityFeed from './components/ActivityFeed';
import TopProducts from './components/TopProducts';
import CalendarWidget from './components/CalendarWidget';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const stats = [
    {
      title: 'Total Revenue',
      value: '$84,254.00',
      change: '+14.5%',
      changeType: 'positive',
      icon: 'revenue',
      color: 'blue',
    },
    {
      title: 'Active Users',
      value: '12,847',
      change: '+8.2%',
      changeType: 'positive',
      icon: 'users',
      color: 'emerald',
    },
    {
      title: 'Pending Orders',
      value: '284',
      change: '-3.1%',
      changeType: 'negative',
      icon: 'orders',
      color: 'amber',
    },
    {
      title: 'Conversion Rate',
      value: '3.24%',
      change: '+2.4%',
      changeType: 'positive',
      icon: 'conversion',
      color: 'violet',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className={`${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'} transition-all duration-300`}>
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-4 lg:p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            <div className="lg:col-span-2">
              <Chart />
            </div>
            <div>
              <TopProducts />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            <div className="lg:col-span-2">
              <RecentOrders />
            </div>
            <div className="space-y-4 lg:space-y-6">
              <CalendarWidget />
              <ActivityFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;