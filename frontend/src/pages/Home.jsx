import { lazy, Suspense, useState, useRef } from "react";
import * as Icons from "lucide-react";
import { faker } from "@faker-js/faker";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import LiquidBackground from "../components/LiquidBackground";
import CatchCard from "../components/CatchCard";
import TestimonialCard from "../components/TestimonialCard";
import SectionTitle from "../components/SectionTitle";

const GalleryGrid = lazy(() => import("../components/GalleryGrid"));
const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  firstName: () => faker.person?.firstName?.() || "Guest",
  lastName: () => faker.person?.lastName?.() || "User",
  paragraph: () => faker.lorem?.paragraph?.() || "An absolutely magical evening.",
  sentence: () => faker.lorem?.sentence?.() || "Delicious seafood experience.",
  pastDate: () => faker.date?.past?.()?.toISOString?.().split("T")[0] || "2024-03-15",
  price: () => parseFloat((Math.random() * 50 + 25).toFixed(2)),
};

const catchImages = [
  "https://images.pexels.com/photos/2042564/pexels-photo-2042564.jpeg",
  "https://images.pexels.com/photos/36593599/pexels-photo-36593599.jpeg",
  "https://images.pexels.com/photos/248455/pexels-photo-248455.jpeg",
  "https://images.pexels.com/photos/3645126/pexels-photo-3645126.jpeg",
];

const catchNames = ["Chilean Sea Bass", "Atlantic Salmon", "Maine Lobster", "Day Boat Scallops"];
const catchDescriptions = [
  "Pan-seared with lemon beurre blanc and capers",
  "Cedar plank grilled with honey glaze",
  "Classic thermidor with cognac cream",
  "Seared golden with truffle risotto",
];

const generateCatches = () => {
  return catchNames.map((name, i) => ({
    id: fake.uuid(),
    name,
    description: catchDescriptions[i],
    image_url: catchImages[i],
    price: fake.price(),
    availability: Math.random() > 0.2,
  }));
};

const testimonialPhotos = [
  "https://images.pexels.com/photos/7741572/pexels-photo-7741572.jpeg",
  "https://images.pexels.com/photos/6496072/pexels-photo-6496072.jpeg",
  "https://images.pexels.com/photos/5086777/pexels-photo-5086777.jpeg",
];

const generateTestimonials = () => {
  return Array.from({ length: 3 }, (_, i) => ({
    id: fake.uuid(),
    first_name: fake.firstName(),
    last_initial: fake.lastName().charAt(0),
    testimonial: fake.paragraph(),
    date: fake.pastDate(),
    photo_url: testimonialPhotos[i],
  }));
};

const galleryImages = [
  { id: "1", src: "https://images.pexels.com/photos/6783460/pexels-photo-6783460.jpeg", alt: "Signature Dish", category: "Dishes" },
  { id: "2", src: "https://images.pexels.com/photos/4063290/pexels-photo-4063290.jpeg", alt: "Ocean View", category: "Ambiance" },
  { id: "3", src: "https://images.pexels.com/photos/688802/pexels-photo-688802.jpeg", alt: "Lobster Bisque", category: "Dishes" },
  { id: "4", src: "https://images.pexels.com/photos/290524/pexels-photo-290524.jpeg", alt: "Table Setting", category: "Ambiance" },
  { id: "5", src: "https://images.pexels.com/photos/6953375/pexels-photo-6953375.jpeg", alt: "Fresh Oysters", category: "Dishes" },
  { id: "6", src: "https://images.pexels.com/photos/4063290/pexels-photo-4063290.jpeg", alt: "Sunset Dining", category: "Ambiance" },
];

function Home() {
  const [catches] = useState(() => generateCatches());
  const [testimonials] = useState(() => generateTestimonials());
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef(null);

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  const nextCatch = () => setCarouselIndex((prev) => (prev + 1) % catches.length);
  const prevCatch = () => setCarouselIndex((prev) => (prev - 1 + catches.length) % catches.length);

  return (
    <div className="min-h-screen font-['Inter',sans-serif]">
      <LiquidBackground intensity={1} />
      <Header />

      <section className="relative z-10 min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="font-['Playfair_Display',serif] text-5xl md:text-7xl lg:text-8xl font-bold text-[#224E73] mb-6 tracking-tight">
              Azure Catch
            </h1>
            <p className="text-xl md:text-2xl text-[#224E73]/70 max-w-2xl mx-auto mb-4 font-light">
              Where the ocean meets romance
            </p>
            <p className="text-lg text-[#224E73]/60 max-w-xl mx-auto mb-10">
              An ethereal coastal dining experience crafted for couples seeking unforgettable evenings by the sea
            </p>
            <Link
              to="/reservation"
              className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] text-[#224E73] font-semibold text-lg transition-all duration-300 hover:shadow-[0_12px_40px_rgba(109,213,237,0.4)] hover:scale-105 active:scale-95 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Icon name="Calendar" className="w-5 h-5" />
                Reserve Your Table
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#CBF2FF] to-[#6DD5ED] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16"
          >
            <Icon name="ChevronDown" className="w-8 h-8 text-[#6DD5ED] mx-auto animate-bounce" />
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <SectionTitle title="Today's Fresh Catches" subtitle="Sourced daily from local fishermen, prepared with passion" />
          </motion.div>

          <div className="relative">
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {catches.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <CatchCard
                    name={item.name}
                    description={item.description}
                    imageUrl={item.image_url}
                    price={item.price}
                    availability={item.availability}
                  />
                </motion.div>
              ))}
            </div>

            <div className="md:hidden">
              <motion.div
                key={carouselIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <CatchCard
                  name={catches[carouselIndex].name}
                  description={catches[carouselIndex].description}
                  imageUrl={catches[carouselIndex].image_url}
                  price={catches[carouselIndex].price}
                  availability={catches[carouselIndex].availability}
                />
              </motion.div>
              <div className="flex justify-center gap-4 mt-6">
                <button onClick={prevCatch} className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 flex items-center justify-center text-[#224E73] hover:bg-white/30 transition-all duration-300">
                  <Icon name="ChevronLeft" className="w-5 h-5" />
                </button>
                <button onClick={nextCatch} className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 flex items-center justify-center text-[#224E73] hover:bg-white/30 transition-all duration-300">
                  <Icon name="ChevronRight" className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(34,78,115,0.15)] p-3">
                <img
                  src="https://images.pexels.com/photos/791810/pexels-photo-791810.jpeg"
                  alt="Azure Catch Restaurant"
                  className="w-full h-80 md:h-96 object-cover rounded-2xl"
                  onError={(e) => (e.target.onerror = null, e.target.src = "https://placehold.co/800x600/224E73/EFF7FA?text=Azure+Catch")}
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <SectionTitle title="Our Story" subtitle="A passion for the sea, crafted for romance" />
              <p className="text-[#224E73]/70 mt-6 leading-relaxed">
                Nestled along the pristine coastline, Azure Catch was born from a dream to create the perfect setting for love to flourish. Our founders, a couple who met by the sea, envisioned a sanctuary where the freshest catches meet elegant ambiance.
              </p>
              <p className="text-[#224E73]/70 mt-4 leading-relaxed">
                Every dish tells a story of the ocean, prepared by chefs who understand that dining is an art form—especially when shared with someone special.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 mt-6 text-[#6DD5ED] font-medium hover:text-[#224E73] transition-colors duration-300"
              >
                Discover More <Icon name="ArrowRight" className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="flex justify-center p-8 text-[#224E73]">Loading...</div>}>
        <section className="relative z-10 py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <SectionTitle title="Visual Journey" subtitle="Glimpses of culinary artistry and coastal beauty" />
            </motion.div>
            <GalleryGrid images={galleryImages} />
            <div className="text-center mt-10">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 text-[#224E73] font-medium hover:bg-white/20 transition-all duration-300"
              >
                View Full Gallery <Icon name="Images" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative z-10 py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <SectionTitle title="Love Stories" subtitle="What couples say about their Azure Catch experience" />
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <TestimonialCard
                    firstName={item.first_name}
                    lastInitial={item.last_initial}
                    testimonial={item.testimonial}
                    date={item.date}
                    photoUrl={item.photo_url}
                  />
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 text-[#224E73] font-medium hover:bg-white/20 transition-all duration-300"
              >
                Read More Stories <Icon name="Heart" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </Suspense>
    </div>
  );
}

export default Home;
