import React from 'react';
import { Dumbbell, ShieldAlert, Award, Star, Trash2 } from 'lucide-react';

const TrainerCard = ({ trainer, onDelete, isAdminView = false }) => {
  const imageUrl = trainer.image 
    ? `http://localhost:5000${trainer.image}` 
    : 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop'; // fallback premium gym trainer avatar

  return (
    <div className="bg-gymGray-800 border border-gymGray-700/50 rounded-xl overflow-hidden shadow-xl hover:shadow-gymRed/5 transition-all duration-300 group flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gymGray-900 shrink-0">
        <img
          src={imageUrl}
          alt={trainer.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            // fallback if loaded path fails
            e.target.src = 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop';
          }}
        />
        
        {/* Experience Tag */}
        {trainer.experience && (
          <div className="absolute top-4 left-4 bg-gymRed text-white text-xs font-bold px-3 py-1 rounded-md shadow-md uppercase tracking-wider flex items-center gap-1.5">
            <Award size={12} />
            {trainer.experience} Exp
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-gymGray-900 via-transparent to-transparent opacity-60"></div>
      </div>

      {/* Info Container */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-1">
            {trainer.specialization || 'Fitness Expert'}
          </span>
          <h3 className="text-xl font-bold text-white uppercase tracking-wide group-hover:text-gymRed transition-colors">
            {trainer.name}
          </h3>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
          {trainer.bio || 'Professional fitness coach dedicated to guiding you through custom workouts, nutrition tracking, and active form correction.'}
        </p>

        {isAdminView ? (
          <button
            onClick={() => onDelete(trainer.id)}
            className="w-full flex items-center justify-center gap-1.5 bg-gymRed/10 hover:bg-gymRed text-gymRed hover:text-white py-2 rounded-md font-semibold text-sm transition-colors border border-gymRed/30"
          >
            <Trash2 size={14} /> Remove Trainer
          </button>
        ) : (
          <a
            href={`https://wa.me/919876543210?text=I%20want%20to%20consult%20with%20trainer%20${encodeURIComponent(trainer.name)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center bg-gymGray-700 hover:bg-gymRed text-white hover:text-white py-2.5 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2 group-hover:bg-gymGray-700/80"
          >
            <Dumbbell size={16} /> Consult Trainer
          </a>
        )}
      </div>
    </div>
  );
};

export default TrainerCard;
