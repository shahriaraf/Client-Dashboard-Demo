import React, { useState } from 'react';

const CalendarWidget = () => {
  const [currentDate] = useState(new Date());
  
  const events = [
    { date: 15, title: 'Team Meeting', time: '10:00 AM', color: 'bg-blue-500' },
    { date: 18, title: 'Product Launch', time: '2:00 PM', color: 'bg-emerald-500' },
    { date: 22, title: 'Review Session', time: '11:30 AM', color: 'bg-violet-500' },
  ];

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];

  const renderDays = () => {
    const dayElements = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      dayElements.push(<div key={`empty-${i}`} className="h-8"></div>);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const hasEvent = events.some(e => e.date === day);
      const isToday = day === currentDate.getDate();
      
      dayElements.push(
        <div
          key={day}
          className={`
            h-8 w-8 flex items-center justify-center rounded-full text-sm cursor-pointer
            transition-colors relative
            ${isToday ? 'bg-blue-600 text-white font-semibold' : 'hover:bg-slate-100 text-slate-700'}
          `}
        >
          {day}
          {hasEvent && !isToday && (
            <span className="absolute bottom-0.5 w-1 h-1 bg-blue-500 rounded-full"></span>
          )}
        </div>
      );
    }
    
    return dayElements;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex items-center space-x-2">
          <button className="p-1 hover:bg-slate-100 rounded">
            <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="p-1 hover:bg-slate-100 rounded">
            <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Days header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map(day => (
          <div key={day} className="h-8 flex items-center justify-center text-xs font-medium text-slate-400">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {renderDays()}
      </div>

      {/* Upcoming Events */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <h3 className="text-sm font-medium text-slate-700 mb-3">Upcoming</h3>
        <div className="space-y-2">
          {events.slice(0, 2).map((event, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className={`w-1 h-8 rounded-full ${event.color}`}></div>
              <div>
                <p className="text-sm font-medium text-slate-700">{event.title}</p>
                <p className="text-xs text-slate-400">Dec {event.date} • {event.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarWidget;