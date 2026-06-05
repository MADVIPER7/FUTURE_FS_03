import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import api from '../services/api';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(null);

  // Default premium gym images if database is empty/fresh
  const defaultImages = [
    { id: 'd1', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800', caption: 'Cardio Training Zone' },
    { id: 'd2', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800', caption: 'Heavy Weights & Dumbbells Setup' },
    { id: 'd3', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800', caption: 'Leg Press Conditioning Area' },
    { id: 'd4', image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800', caption: 'Powerlifting Squat Cages' },
    { id: 'd5', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800', caption: 'Dumbbell Hypertrophy Bench Row' },
    { id: 'd6', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800', caption: 'Olympic Barbell Clean Setup' },
  ];

  useEffect(() => {
    api.get('/gallery')
      .then((res) => {
        // If there are uploaded images, use them. Otherwise fall back to defaults.
        setImages(res.data.length > 0 ? res.data : defaultImages);
      })
      .catch((err) => {
        console.error("Error loading gallery:", err);
        setImages(defaultImages);
      })
      .finally(() => setLoading(false));
  }, []);

  const getImgUrl = (img) => {
    if (typeof img.id === 'string' && img.id.startsWith('d')) {
      return img.image; // default unsplash URLs
    }
    return `http://localhost:5000${img.image}`; // backend uploads
  };

  return (
    <div className="pt-20">
      
      {/* Banner / Header */}
      <section className="relative py-24 bg-gymGray-900 overflow-hidden border-b border-gymGray-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop"
            alt="Gallery Banner"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Showcase</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Fitness Zone Gallery</h1>
          <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
        </div>
      </section>

      {/* Grid of Images */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gymRed mx-auto"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setActiveImage(img)}
                  className="group relative cursor-pointer overflow-hidden rounded-xl bg-gymGray-800 border border-gymGray-700/40 aspect-[4/3]"
                >
                  <img
                    src={getImgUrl(img)}
                    alt={img.caption || 'Gym Workouts'}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gymGray-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-gymRed font-bold uppercase tracking-widest mb-1">Fitness Zone</p>
                        <h4 className="text-white text-sm font-semibold tracking-wide uppercase">
                          {img.caption || 'Strength training setup'}
                        </h4>
                      </div>
                      <div className="bg-gymRed p-2 rounded-full text-white">
                        <ZoomIn size={16} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 text-white hover:text-gymRed bg-gymGray-800 p-2.5 rounded-full transition-colors focus:outline-none"
          >
            <X size={24} />
          </button>
          
          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={getImgUrl(activeImage)}
              alt={activeImage.caption || 'Expanded Gym Photo'}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
            />
            {activeImage.caption && (
              <p className="text-white text-sm font-medium uppercase tracking-wider mt-4 text-center max-w-lg bg-gymGray-800/80 px-6 py-2.5 rounded-full border border-gymGray-700/50">
                {activeImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default Gallery;
