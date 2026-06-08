import React from 'react';
import { Activity, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const RecentActivity = ({ activities }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Activity & Alerts</h3>
      <div className="space-y-6">
        {activities.map((item, idx) => (
          <div key={idx} className="flex gap-4 items-start relative">
            {/* Timeline line */}
            {idx !== activities.length - 1 && (
              <div className="absolute top-8 left-4 bottom-[-24px] w-0.5 bg-gray-100" />
            )}
            
            <div className="relative z-10 shrink-0">
              {item.type === 'alert' && <AlertCircle className="w-8 h-8 text-red-500 bg-white p-1 rounded-full" />}
              {item.type === 'check' && <CheckCircle2 className="w-8 h-8 text-green-500 bg-white p-1 rounded-full" />}
              {item.type === 'record' && <Activity className="w-8 h-8 text-blue-500 bg-white p-1 rounded-full" />}
            </div>
            
            <div className="flex-1 pb-1">
              <div className="flex justify-between items-start mb-1">
                <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                <div className="flex items-center text-xs text-gray-400 gap-1 shrink-0">
                  <Clock className="w-3 h-3" />
                  <span>{item.time}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
