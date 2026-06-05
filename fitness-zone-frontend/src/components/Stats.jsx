import React from 'react';
import { Users, Award, Shield, CheckCircle } from 'lucide-react';

const Stats = () => {
  const stats = [
    { id: 1, name: 'Happy Members', value: '500+', icon: Users, desc: 'Active fitness enthusiasts' },
    { id: 2, name: 'Certified Trainers', value: '10+', icon: Award, desc: 'Expert workout guides' },
    { id: 3, name: 'Modern Equipments', value: '50+', icon: Shield, desc: 'Premium fitness machines' },
    { id: 4, name: 'Years of Trust', value: '6+', icon: CheckCircle, desc: 'Pioneers in Kovaipudur' },
  ];

  return (
    <section className="bg-gymGray-900 border-y border-gymGray-850 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="text-center group p-4 rounded-xl hover:bg-gymGray-800/20 transition-colors">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-lg bg-gymRed/10 text-gymRed mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-1">{stat.value}</p>
                <p className="text-sm font-semibold uppercase text-gray-200 tracking-wider mb-0.5">{stat.name}</p>
                <p className="text-xs text-gray-500">{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
