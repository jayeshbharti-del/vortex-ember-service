import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function GalleryGrid({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const defaultImages = [
    { id: 1, src: "https://images.pexels.com/photos/3903587/pexels-photo-3903587.jpeg", alt: "Fresh Seafood Platter", category: "Dishes" },
    { id: 2, src: "https://images.pexels.com/photos/5769594/pexels-photo-5769594.jpeg", alt: "Ocean View Dining", category: "Ambiance" },
    { id: 3, src: "https://images.pexels.com/photos/6510301/pexels-photo-6510301.jpeg", alt: "Grilled Lobster", category: "Dishes" },
    { id: 4, src: "https://images.pexels.com/photos/6848270/pexels-photo-6848270.jpeg", alt: "Romantic Evening", category: "Ambiance" },
    { id: 5, src: "https://images.pexels.com/photos/36627097/pexels-photo-36627097.jpeg", alt: "Sushi Selection", category: "Dishes" },
    { id: 6, src: "https://images.pexels.com/photos/5769594/pexels-photo-5769594.jpeg", alt: "Restaurant Interior", category: "Ambiance" },
    { id: 7, src: "https://images.pexels.com/photos/6953375/pexels-photo-6953375.jpeg", alt: "Fresh Oysters", category: "Dishes" },
    { id: 8, src: "https://images.pexels.com/photos/7182512/pexels-photo-7182512.jpeg", alt: "Sunset Dining", category: "Ambiance" },
    { id: 9, src: "https://images.pexels.com/photos/921374/pexels-photo-921374.jpeg", alt: "Seafood Pasta", category: "Dishes" }
  ];

  const galleryImages = images.length > 0 ? images : defaultImages;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 30
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6
      }
    }
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section className="py-16 md:py-24 font-['Inter',sans-serif]">
      <motion.div
        className="container mx-auto px-4 md:px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-['Playfair_Display',serif] text-4xl md:text-5xl lg:text-6xl text-[#224E73] mb-4">
            Our Gallery
          </h2>
          <p className="text-[#224E73]/70 text-lg md:text-xl max-w-2xl mx-auto">
            A visual journey through our culinary artistry and serene coastal ambiance
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id || index}
              className="relative group cursor-pointer"
              variants={itemVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleImageClick(image)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-[0_8px_32px_rgba(34,78,115,0.15)] p-2">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:blur-[1px]"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/224E73/EFF7FA?text=Azure+Catch';
                    }}
                  />
                  
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-[#224E73]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  />
                  
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ 
                      opacity: hoveredIndex === index ? 1 : 0,
                      scale: hoveredIndex === index ? 1 : 0.5
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-14 h-14 rounded-full backdrop-blur-md bg-white/30 border border-white/50 flex items-center justify-center shadow-lg">
                      <Icon name="Expand" className="w-6 h-6 text-white" />
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: hoveredIndex === index ? 1 : 0,
                      y: hoveredIndex === index ? 0 : 20
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-white/30 text-white border border-white/30 mb-2">
                      {image.category}
                    </span>
                    <h3 className="font-['Playfair_Display',serif] text-lg text-white drop-shadow-lg">
                      {image.alt}
                    </h3>
                  </motion.div>
                </div>

                <motion.div
                  className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#6DD5ED]/30 via-[#CBF2FF]/20 to-[#6DD5ED]/30 opacity-0 group-hover:opacity-100 -z-10 blur-xl"
                  animate={{
                    opacity: hoveredIndex === index ? [0.3, 0.5, 0.3] : 0
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <div className="absolute inset-0 backdrop-blur-xl bg-[#224E73]/80" />
          
          <motion.div
            className="relative max-w-5xl w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/30 shadow-[0_25px_50px_-12px_rgba(34,78,115,0.5)] p-3">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-2xl object-contain max-h-[80vh]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/1200x800/224E73/EFF7FA?text=Azure+Catch';
                }}
              />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="backdrop-blur-md bg-white/20 rounded-2xl p-4 border border-white/30">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-[#6DD5ED]/30 text-white border border-white/30 mb-2">
                    {selectedImage.category}
                  </span>
                  <h3 className="font-['Playfair_Display',serif] text-xl md:text-2xl text-white">
                    {selectedImage.alt}
                  </h3>
                </div>
              </div>
            </div>
            
            <button
              className="absolute -top-4 -right-4 w-12 h-12 rounded-full backdrop-blur-md bg-white/20 border border-white/40 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              onClick={closeLightbox}
            >
              <Icon name="X" className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

export default GalleryGrid;
