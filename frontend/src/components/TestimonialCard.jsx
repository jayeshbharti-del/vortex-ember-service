import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function TestimonialCard({ firstName, lastInitial, testimonial, date, photoUrl }) {
  const displayName = `${firstName} ${lastInitial}.`;
  
  const formattedDate = (() => {
    try {
      const dateObj = new Date(date);
      return dateObj.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
      });
    } catch {
      return date;
    }
  })();

  return (
    <div className="relative group font-['Inter',sans-serif]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6DD5ED]/20 to-[#224E73]/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-[0_8px_32px_rgba(34,78,115,0.15)] hover:shadow-[0_12px_48px_rgba(109,213,237,0.25)] transition-all duration-500 hover:scale-[1.02] hover:bg-white/15">
        <div className="absolute top-6 right-6 opacity-20">
          <Icon name="Quote" className="w-12 h-12 text-[#6DD5ED]" />
        </div>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6DD5ED] to-[#224E73] rounded-full blur-sm opacity-60" />
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/30 shadow-lg">
              <img
                src={photoUrl}
                alt={displayName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/150x150/224E73/EFF7FA?text=' + firstName.charAt(0);
                }}
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-[#6DD5ED] to-[#CBF2FF] rounded-full flex items-center justify-center border-2 border-white/50 shadow-md">
              <Icon name="Heart" className="w-3 h-3 text-[#224E73] fill-current" />
            </div>
          </div>
          
          <div>
            <h3 className="font-['Playfair_Display',serif] text-xl font-semibold text-[#EFF7FA] tracking-wide">
              {displayName}
            </h3>
            <p className="text-[#CBF2FF]/70 text-sm flex items-center gap-1.5">
              <Icon name="Calendar" className="w-3.5 h-3.5" />
              {formattedDate}
            </p>
          </div>
        </div>
        
        <div className="relative">
          <p className="text-[#EFF7FA]/90 text-base leading-relaxed italic">
            "{testimonial}"
          </p>
        </div>
        
        <div className="flex items-center gap-1 mt-6 pt-4 border-t border-white/10">
          {[...Array(5)].map((_, i) => (
            <Icon 
              key={i} 
              name="Star" 
              className="w-4 h-4 text-[#6DD5ED] fill-current" 
            />
          ))}
          <span className="ml-2 text-[#CBF2FF]/60 text-sm">Romantic Dining Experience</span>
        </div>
        
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-[#6DD5ED]/50 to-transparent rounded-full" />
      </div>
    </div>
  );
}

export default TestimonialCard;
