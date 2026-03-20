import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function CatchCard({ name, description, imageUrl, price, availability }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group font-['Inter',sans-serif]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(34,78,115,0.15)] transition-all duration-500 ease-out ${
          isHovered ? 'scale-[1.02] shadow-[0_16px_48px_rgba(109,213,237,0.25)]' : ''
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#6DD5ED]/10 via-transparent to-[#224E73]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        
        <div className="relative h-48 overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/800x600/224E73/EFF7FA?text=Fresh+Catch';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#224E73]/60 via-transparent to-transparent" />
          
          <div className="absolute top-4 right-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border ${
                availability
                  ? 'bg-emerald-500/20 border-emerald-400/30 text-emerald-100'
                  : 'bg-red-500/20 border-red-400/30 text-red-100'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  availability ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'
                }`}
              />
              {availability ? 'Available' : 'Sold Out'}
            </span>
          </div>
          
          <div
            className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-700 ${
              isHovered ? 'translate-x-full' : ''
            }`}
          />
        </div>
        
        <div className="relative p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="font-['Playfair_Display',serif] text-xl font-semibold text-white tracking-wide">
              {name}
            </h3>
            <p className="text-sm text-[#CBF2FF]/80 leading-relaxed line-clamp-2">
              {description}
            </p>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-[#6DD5ED] font-['Playfair_Display',serif]">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </span>
              <span className="text-xs text-[#CBF2FF]/60">/serving</span>
            </div>
            
            <button
              className={`group/btn relative flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border transition-all duration-300 ${
                availability
                  ? 'bg-[#6DD5ED]/20 border-[#6DD5ED]/30 text-white hover:bg-[#6DD5ED]/30 hover:border-[#6DD5ED]/50 active:scale-95'
                  : 'bg-white/5 border-white/10 text-white/40 cursor-not-allowed'
              }`}
              disabled={!availability}
            >
              <Icon
                name="ShoppingBag"
                className={`w-4 h-4 transition-transform duration-300 ${
                  availability ? 'group-hover/btn:scale-110' : ''
                }`}
              />
              <span className="text-sm font-medium">
                {availability ? 'Add' : 'Unavailable'}
              </span>
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6DD5ED]/30 to-transparent" />
      </div>
      
      <div
        className={`absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#6DD5ED]/20 via-[#224E73]/20 to-[#CBF2FF]/20 blur-xl opacity-0 transition-opacity duration-500 -z-10 ${
          isHovered ? 'opacity-60' : ''
        }`}
      />
    </div>
  );
}

export default CatchCard;
