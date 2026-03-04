import React, { useState } from 'react';

const Chart = () => {
  const [period, setPeriod] = useState('weekly');

  const data = {
    weekly: [65, 78, 52, 90, 75, 88, 95],
    monthly: [45, 62, 78, 55, 82, 70, 88, 92, 68, 75, 85, 95],
  };

  const labels = {
    weekly: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    monthly: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  };

  const currentData = data[period];
  const currentLabels = labels[period];
  const maxValue = Math.max(...currentData);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Revenue Overview</h2>
          <p className="text-sm text-slate-500 mt-1">Track your earnings over time</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => setPeriod('weekly')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              period === 'weekly'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('monthly')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              period === 'monthly'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="relative h-64">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-6 w-12 flex flex-col justify-between text-xs text-slate-400">
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>

        {/* Chart */}
        <div className="absolute left-14 right-0 top-0 bottom-0">
          {/* Grid lines */}
          <div className="absolute inset-0 bottom-6 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="border-t border-slate-100"></div>
            ))}
          </div>

          {/* Bars */}
          <div className="absolute inset-0 bottom-6 flex items-end justify-around px-2">
            {currentData.map((value, index) => (
              <div key={index} className="flex flex-col items-center group flex-1 max-w-16">
                <div className="relative w-full flex justify-center">
                  {/* Tooltip */}
                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs px-2 py-1 rounded">
                    {value}%
                  </div>
                  <div
                    className="w-8 sm:w-10 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg hover:from-blue-700 hover:to-blue-500 transition-all cursor-pointer"
                    style={{ height: `${(value / maxValue) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 h-6 flex justify-around px-2">
            {currentLabels.map((label, index) => (
              <span key={index} className="text-xs text-slate-400 flex-1 text-center max-w-16">
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-8 mt-6 pt-6 border-t border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-sm text-slate-600">Revenue</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-slate-800">$84,254</span>
          <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+14.5%</span>
        </div>
      </div>
    </div>
  );
};

export default Chart;