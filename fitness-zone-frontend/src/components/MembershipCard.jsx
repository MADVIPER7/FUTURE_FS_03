import React from 'react';
import { Check, Edit, Trash2 } from 'lucide-react';

const MembershipCard = ({ plan, onEdit, onDelete, isAdminView = false }) => {
  const isPopular = plan.plan_name.toLowerCase().includes('premium') || plan.plan_name.toLowerCase().includes('popular');

  // Convert features to array if stored as string or JSON
  const featuresList = Array.isArray(plan.features) 
    ? plan.features 
    : typeof plan.features === 'string'
      ? JSON.parse(plan.features)
      : [];

  return (
    <div className={`relative flex flex-col h-full rounded-2xl transition-all duration-300 ${
      isPopular 
        ? 'bg-gradient-to-b from-gymRed/20 via-gymGray-800 to-gymGray-800 border-2 border-gymRed scale-105 shadow-2xl shadow-gymRed/10 z-10' 
        : 'bg-gymGray-800 border border-gymGray-700/50 hover:border-gymGray-600/50'
    } p-8`}>
      
      {isPopular && (
        <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gymRed text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
          Most Popular
        </span>
      )}

      {/* Plan Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-2">{plan.plan_name}</h3>
        <p className="text-gray-400 text-sm h-12 overflow-hidden line-clamp-2">{plan.description}</p>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-8">
        <span className="text-4xl font-extrabold text-white">₹{plan.price}</span>
        <span className="text-gray-400 text-sm font-medium">/ {plan.duration}</span>
      </div>

      {/* Features List */}
      <ul className="space-y-4 mb-8 flex-grow">
        {featuresList.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm">
            <Check className="text-gymRed h-5 w-5 shrink-0" />
            <span className="text-gray-300 leading-tight">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="mt-auto">
        {isAdminView ? (
          <div className="flex gap-3">
            <button
              onClick={() => onEdit(plan)}
              className="flex-1 flex items-center justify-center gap-1.5 bg-gymGray-700 hover:bg-gymGray-600 text-white py-2 rounded-md font-semibold text-sm transition-colors"
            >
              <Edit size={14} /> Edit
            </button>
            <button
              onClick={() => onDelete(plan.id)}
              className="flex-1 flex items-center justify-center gap-1.5 bg-gymRed/10 hover:bg-gymRed text-gymRed hover:text-white py-2 rounded-md font-semibold text-sm transition-colors border border-gymRed/30"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        ) : (
          <a
            href={`https://wa.me/919876543210?text=I%20am%20interested%20in%20joining%20the%20${encodeURIComponent(plan.plan_name)}%20plan.`}
            target="_blank"
            rel="noopener noreferrer"
            className={`block w-full text-center py-3 rounded-lg font-bold transition-all ${
              isPopular
                ? 'bg-gymRed hover:bg-gymRed-hover text-white shadow-lg shadow-gymRed/25'
                : 'bg-gymGray-700 hover:bg-gymGray-600 text-white'
            }`}
          >
            Enquire Now
          </a>
        )}
      </div>
    </div>
  );
};

export default MembershipCard;
