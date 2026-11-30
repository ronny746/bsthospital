'use client';

import React from 'react';

export default function StatsCounterBar() {
  const stats = [
    {
      value: '650+',
      label: 'Bed Capacity',
      color: 'text-[#10b981]', // Emerald Green
    },
    {
      value: '20+',
      label: 'Specialities',
      color: 'text-[#0284c7]', // Sky Blue
    },
    {
      value: '250+',
      label: 'Medical Faculties',
      color: 'text-[#eab308]', // Gold/Amber
    },
    {
      value: '9',
      label: 'OTs',
      color: 'text-[#ef4444]', // Red
    },
  ];

  return (
    <section className="py-6 sm:py-8 bg-white relative z-10 border-b border-slate-100">
      <div className="w-full max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1760px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col items-center justify-center text-center p-3 sm:p-4 ${
                  idx % 2 === 1 && 'max-md:border-l max-md:border-slate-100'
                }`}
              >
                <span className={`text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight ${stat.color}`}>
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mt-1 sm:mt-1.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
