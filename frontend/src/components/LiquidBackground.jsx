import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const defaultColorPalette = {
  primary: '#224E73',
  secondary: '#6DD5ED',
  accent: '#CBF2FF',
  pearl: '#EFF7FA'
};

function LiquidBackground({ intensity = 1, colorPalette = defaultColorPalette }) {
  const colors = { ...defaultColorPalette, ...colorPalette };
  const intensityScale = Math.max(0.1, Math.min(2, intensity));

  const blobVariants = {
    animate: (custom) => ({
      x: [
        custom.startX,
        custom.startX + 100 * intensityScale,
        custom.startX - 50 * intensityScale,
        custom.startX + 75 * intensityScale,
        custom.startX
      ],
      y: [
        custom.startY,
        custom.startY - 80 * intensityScale,
        custom.startY + 60 * intensityScale,
        custom.startY - 40 * intensityScale,
        custom.startY
      ],
      scale: [
        1,
        1.1 * intensityScale,
        0.95,
        1.05 * intensityScale,
        1
      ],
      rotate: [0, 45 * intensityScale, -30 * intensityScale, 15, 0],
      transition: {
        duration: custom.duration,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    })
  };

  const waveVariants = {
    animate: (custom) => ({
      d: custom.paths,
      transition: {
        duration: custom.duration,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    })
  };

  const blobs = [
    {
      startX: -100,
      startY: -50,
      duration: 20 / intensityScale,
      size: 600,
      color: colors.primary,
      opacity: 0.6
    },
    {
      startX: 200,
      startY: 100,
      duration: 25 / intensityScale,
      size: 500,
      color: colors.secondary,
      opacity: 0.5
    },
    {
      startX: -50,
      startY: 300,
      duration: 18 / intensityScale,
      size: 450,
      color: colors.accent,
      opacity: 0.4
    },
    {
      startX: 300,
      startY: -100,
      duration: 22 / intensityScale,
      size: 550,
      color: colors.primary,
      opacity: 0.35
    },
    {
      startX: 150,
      startY: 250,
      duration: 28 / intensityScale,
      size: 400,
      color: colors.secondary,
      opacity: 0.45
    }
  ];

  const wavePaths = [
    {
      paths: [
        'M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
        'M0,160L48,186.7C96,213,192,267,288,261.3C384,256,480,192,576,165.3C672,139,768,149,864,176C960,203,1056,245,1152,245.3C1248,245,1344,203,1392,181.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
        'M0,224L48,213.3C96,203,192,181,288,192C384,203,480,245,576,261.3C672,277,768,267,864,234.7C960,203,1056,149,1152,138.7C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'
      ],
      duration: 12 / intensityScale,
      color: colors.primary,
      opacity: 0.3
    },
    {
      paths: [
        'M0,256L48,240C96,224,192,192,288,197.3C384,203,480,245,576,261.3C672,277,768,267,864,240C960,213,1056,171,1152,165.3C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
        'M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,234.7C672,256,768,288,864,282.7C960,277,1056,235,1152,213.3C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
        'M0,224L48,234.7C96,245,192,267,288,272C384,277,480,267,576,250.7C672,235,768,213,864,218.7C960,224,1056,256,1152,266.7C1248,277,1344,267,1392,261.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'
      ],
      duration: 15 / intensityScale,
      color: colors.secondary,
      opacity: 0.25
    }
  ];

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10" style={{ backgroundColor: colors.pearl }}>
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: `linear-gradient(135deg, ${colors.pearl} 0%, ${colors.accent}40 30%, ${colors.secondary}30 60%, ${colors.primary}20 100%)`
        }}
      />

      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {blobs.map((blob, index) => (
          <motion.div
            key={index}
            custom={blob}
            variants={blobVariants}
            animate="animate"
            className="absolute rounded-full blur-3xl"
            style={{
              width: blob.size,
              height: blob.size,
              backgroundColor: blob.color,
              opacity: blob.opacity,
              left: `${(index * 20) % 80}%`,
              top: `${(index * 15) % 70}%`,
              filter: 'blur(80px)'
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 w-full h-full">
        {[...Array(3)].map((_, layerIndex) => (
          <motion.div
            key={layerIndex}
            className="absolute w-full h-full"
            animate={{
              opacity: [0.1 + layerIndex * 0.05, 0.2 + layerIndex * 0.05, 0.1 + layerIndex * 0.05]
            }}
            transition={{
              duration: 8 + layerIndex * 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{
              background: `radial-gradient(ellipse at ${30 + layerIndex * 20}% ${40 + layerIndex * 10}%, ${colors.secondary}30 0%, transparent 50%)`,
            }}
          />
        ))}
      </div>

      <svg
        className="absolute bottom-0 left-0 w-full h-1/3"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        {wavePaths.map((wave, index) => (
          <motion.path
            key={index}
            custom={wave}
            variants={waveVariants}
            animate="animate"
            fill={wave.color}
            fillOpacity={wave.opacity}
          />
        ))}
      </svg>

      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, ${colors.accent}20 0%, transparent 25%),
            radial-gradient(circle at 80% 20%, ${colors.secondary}15 0%, transparent 30%),
            radial-gradient(circle at 50% 50%, ${colors.primary}10 0%, transparent 40%)
          `
        }}
      />

      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{
          background: [
            `radial-gradient(ellipse at 0% 0%, ${colors.accent}15 0%, transparent 50%)`,
            `radial-gradient(ellipse at 100% 100%, ${colors.accent}15 0%, transparent 50%)`,
            `radial-gradient(ellipse at 100% 0%, ${colors.accent}15 0%, transparent 50%)`,
            `radial-gradient(ellipse at 0% 100%, ${colors.accent}15 0%, transparent 50%)`,
            `radial-gradient(ellipse at 0% 0%, ${colors.accent}15 0%, transparent 50%)`
          ]
        }}
        transition={{
          duration: 30 / intensityScale,
          repeat: Infinity,
          ease: 'linear'
        }}
      />

      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          backdropFilter: 'blur(0.5px)',
          background: `linear-gradient(180deg, transparent 0%, ${colors.pearl}10 100%)`
        }}
      />

      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 4 + Math.random() * 8,
              height: 4 + Math.random() * 8,
              backgroundColor: colors.pearl,
              left: `${10 + i * 15}%`,
              bottom: '-10px',
              opacity: 0.6
            }}
            animate={{
              y: [0, -window.innerHeight - 100],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0.6, 0.3, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 1.5,
              ease: 'easeOut'
            }}
          />
        ))}
      </div>

      <motion.div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: `linear-gradient(45deg, transparent 40%, ${colors.pearl}08 50%, transparent 60%)`
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%']
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
    </div>
  );
}

export default LiquidBackground;