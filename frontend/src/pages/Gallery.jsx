import { lazy, Suspense, useState } from "react";
import * as Icons from "lucide-react";
import { faker } from "@faker-js/faker";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";
import LiquidBackground from "../components/LiquidBackground";

const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || "A beautiful moment captured.",
};

const galleryImageSources = [
  { src: "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg", caption: "Our signature seafood platter", category: "Dishes" },
  { src: "https://images.pexels.com/photos/5769594/pexels-photo-5769594.jpeg", caption: "Breathtaking ocean views", category: "Ambiance" },
  { src: "https://images.pexels.com/photos/6510297/pexels-photo-6510297.jpeg", caption: "Grilled lobster with garlic butter", category: "Dishes" },
  { src: "https://images.pexels.com/photos/6848270/pexels-photo-6848270.jpeg", caption: "Intimate candlelit setting", category: "Ambiance" },
  { src: "https://images.pexels.com/photos/6953375/pexels-photo-6953375.jpeg", caption: "Fresh oysters on ice", category: "Dishes" },
  { src: "https://images.pexels.com/photos/5769594/pexels-photo-5769594.jpeg", caption: "Elegant coastal interior", category: "Ambiance" },
  { src: "https://images.pexels.com/photos/6424962/pexels-photo-6424962.jpeg", caption: "Pan-seared tuna perfection", category: "Dishes" },
  { src: "https://images.pexels.com/photos/36129264/pexels-photo-36129264.jpeg", caption: "Sunset dining experience", category: "Ambiance" },
  { src: "https://images.pexels.com/photos/921374/pexels-photo-921374.jpeg", caption: "Seafood linguine special", category: "Dishes" },
  { src: "https://images.pexels.com/photos/5834593/pexels-photo-5834593.jpeg", caption: "Romance by the sea", category: "Ambiance" },
  { src: "https://images.pexels.com/photos/3640448/pexels-photo-3640448.jpeg", caption: "King crab legs feast", category: "Dishes" },
  { src: "https://images.pexels.com/photos/1546367/pexels-photo-1546367.jpeg", caption: "Evening atmosphere", category: "Ambiance" },
];

const generateGalleryImages = () => {
  return galleryImageSources.map((item, index) => ({
    id: fake.uuid(),
    image_url: item.src,
    caption: item.caption,
    category: item.category,
  }));
};

function Gallery() {
  const [images] = useState(() => generateGalleryImages());
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  const filteredImages = filter === "All" ? images : images.filter((img) => img.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <div className="min-h-screen font-['Inter',sans-serif]">
      <LiquidBackground intensity={0.7} />
      <Header />
      <main className="relative z-10 pt-28 pb-12">
        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <SectionTitle
              title="Our Gallery"
              subtitle="A visual journey through culinary artistry and coastal elegance at Azure Catch"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-center gap-3 mb-12"
          >
            {["All", "Dishes", "Ambiance"].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? "bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] text-[#224E73] shadow-[0_4px_16px_rgba(109,213,237,0.3)]"
                    : "backdrop-blur-xl bg-white/10 border border-white/20 text-[#224E73] hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(34,78,115,0.15)] p-2">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                    <img
                      src={image.image_url}
                      alt={image.caption}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      onError={(e) => (e.target.onerror = null, e.target.src = "https://placehold.co/800x600/224E73/EFF7FA?text=Gallery")}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#224E73]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-14 h-14 rounded-full backdrop-blur-md bg-white/30 border border-white/50 flex items-center justify-center">
                        <Icon name="Expand" className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-white/30 text-white border border-white/30 mb-2">
                        {image.category}
                      </span>
                      <p className="font-['Playfair_Display',serif] text-white text-sm drop-shadow-lg">
                        {image.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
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
                    src={selectedImage.image_url}
                    alt={selectedImage.caption}
                    className="w-full h-auto rounded-2xl object-contain max-h-[80vh]"
                    onError={(e) => (e.target.onerror = null, e.target.src = "https://placehold.co/1200x800/224E73/EFF7FA?text=Gallery")}
                  />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="backdrop-blur-md bg-white/20 rounded-2xl p-4 border border-white/30">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-[#6DD5ED]/30 text-white border border-white/30 mb-2">
                        {selectedImage.category}
                      </span>
                      <h3 className="font-['Playfair_Display',serif] text-xl md:text-2xl text-white">
                        {selectedImage.caption}
                      </h3>
                    </div>
                  </div>
                </div>
                <button
                  className="absolute -top-4 -right-4 w-12 h-12 rounded-full backdrop-blur-md bg-white/20 border border-white/40 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110 active:scale-95"
                  onClick={() => setSelectedImage(null)}
                >
                  <Icon name="X" className="w-6 h-6" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Suspense fallback={<div className="flex justify-center p-8 text-[#224E73]">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Gallery;
