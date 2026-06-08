import React from 'react';

const VitalCard = ({ title, value, unit, icon: Icon, colorClass, status, trend }) => {
  const isRed = colorClass.includes('red');
  const isBlue = colorClass.includes('blue');
  const isYellow = colorClass.includes('yellow');
  const isOrange = colorClass.includes('orange');

  const bgGradient = isRed ? 'from-red-500/10 to-transparent' : 
                     isBlue ? 'from-blue-500/10 to-transparent' : 
                     isYellow ? 'from-yellow-500/10 to-transparent' : 
                     isOrange ? 'from-orange-500/10 to-transparent' : 'from-gray-500/10 to-transparent';

  const iconColor = isRed ? 'text-red-500' : isBlue ? 'text-blue-500' : isYellow ? 'text-yellow-600' : isOrange ? 'text-orange-500' : 'text-gray-500';
  const iconBg = isRed ? 'bg-red-100' : isBlue ? 'bg-blue-100' : isYellow ? 'bg-yellow-100' : isOrange ? 'bg-orange-100' : 'bg-gray-100';

  const animationClass = title.toLowerCase().includes('heart') ? 'animate-pulse' : 
                         title.toLowerCase().includes('blood') || title.toLowerCase().includes('pressure') ? 'animate-bounce' : ''; 

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${bgGradient} bg-white rounded-[2rem] border border-white shadow-lg flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-${isRed?'red':isBlue?'blue':isYellow?'yellow':'orange'}-500/20 group p-6`}>
      
      {/* Background massive decorative symbol */}
      <Icon className={`absolute -bottom-4 -right-4 w-36 h-36 opacity-[0.04] transform group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-700 ${iconColor}`} />

      {/* Glassmorphism subtle overlay */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>

      <div className="flex justify-between items-start mb-2 relative z-10">
        <div className={`p-4 rounded-2xl ${iconBg} shadow-sm border border-white/50 backdrop-blur-md`}>
          <Icon className={`w-8 h-8 ${iconColor} ${animationClass}`} />
        </div>
        <div>
           {trend > 0 ? (
               <div className="flex flex-col items-end">
                   <span className="text-xs font-black text-rose-600 bg-rose-100/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 border border-rose-200">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                      +{trend}%
                   </span>
               </div>
           ) : (
               <div className="flex flex-col items-end">
                   <span className="text-xs font-black text-emerald-600 bg-emerald-100/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 border border-emerald-200">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>
                      {trend}%
                   </span>
               </div>
           )}
        </div>
      </div>
      
      <div className="relative z-10 mt-6">
        <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className={`text-4xl sm:text-5xl font-black tracking-tighter text-gray-800 drop-shadow-sm`}>{value}</span>
          <span className="text-gray-500 font-bold tracking-tight">{unit}</span>
        </div>
        
        <div className="mt-5 flex items-center bg-white/50 w-fit px-3 py-1.5 rounded-full border border-gray-100 shadow-sm backdrop-blur-sm">
             <div className="relative flex h-2.5 w-2.5 mr-2">
                 <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${status === 'Normal' ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
                 <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${status === 'Normal' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
             </div>
             <p className={`text-xs font-bold uppercase tracking-wider ${status === 'Normal' ? 'text-emerald-700' : 'text-rose-700'}`}>
               {status}
             </p>
        </div>
      </div>
    </div>
  );
};

export default VitalCard;
