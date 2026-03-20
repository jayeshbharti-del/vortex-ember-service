import React from 'react';

function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center space-y-4 font-['Playfair_Display',serif]">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#224E73] tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-[#224E73]/70 font-['Inter',sans-serif] font-light max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 pt-2">
        <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#6DD5ED]"></span>
        <span className="w-2 h-2 rounded-full bg-[#6DD5ED] shadow-[0_0_8px_rgba(109,213,237,0.6)]"></span>
        <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#6DD5ED]"></span>
      </div>
    </div>
  );
}

export default SectionTitle;
