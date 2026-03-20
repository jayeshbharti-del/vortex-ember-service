import { lazy, Suspense, useState } from "react";
import * as Icons from "lucide-react";
import { faker } from "@faker-js/faker";
import { motion } from "framer-motion";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";
import TestimonialCard from "../components/TestimonialCard";
import LiquidBackground from "../components/LiquidBackground";

const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  firstName: () => faker.person?.firstName?.() || "Guest",
  lastName: () => faker.person?.lastName?.() || "User",
  paragraph: () => faker.lorem?.paragraph?.() || "An absolutely magical evening by the sea.",
  pastDate: () => faker.date?.past?.()?.toISOString?.().split("T")[0] || "2024-03-15",
};

const testimonialImages = [
  "https://images.pexels.com/photos/36213027/pexels-photo-36213027.jpeg",
  "https://images.pexels.com/photos/6839649/pexels-photo-6839649.jpeg",
  "https://images.pexels.com/photos/4255402/pexels-photo-4255402.jpeg",
  "https://images.pexels.com/photos/3171204/pexels-photo-3171204.jpeg",
  "https://images.pexels.com/photos/1002545/pexels-photo-1002545.jpeg",
  "https://images.pexels.com/photos/6579318/pexels-photo-6579318.jpeg",
];

const generateTestimonials = (count = 6) => {
  return Array.from({ length: count }, (_, i) => ({
    id: fake.uuid(),
    first_name: fake.firstName(),
    last_initial: fake.lastName().charAt(0),
    testimonial: fake.paragraph(),
    date: fake.pastDate(),
    photo_url: testimonialImages[i % testimonialImages.length],
  }));
};

function Testimonials() {
  const [testimonials] = useState(() => generateTestimonials(6));
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  return (
    <div className="min-h-screen font-['Inter',sans-serif]">
      <LiquidBackground intensity={0.8} />
      <Header />
      <main className="relative z-10 pt-28 pb-12">
        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <SectionTitle
              title="Love Stories"
              subtitle="Heartfelt experiences from couples who have shared magical evenings at Azure Catch"
            />
          </motion.div>

          <div className="hidden md:block">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <TestimonialCard
                    firstName={testimonial.first_name}
                    lastInitial={testimonial.last_initial}
                    testimonial={testimonial.testimonial}
                    date={testimonial.date}
                    photoUrl={testimonial.photo_url}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="md:hidden">
            <div className="relative">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <TestimonialCard
                  firstName={testimonials[activeIndex].first_name}
                  lastInitial={testimonials[activeIndex].last_initial}
                  testimonial={testimonials[activeIndex].testimonial}
                  date={testimonials[activeIndex].date}
                  photoUrl={testimonials[activeIndex].photo_url}
                />
              </motion.div>

              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 flex items-center justify-center text-[#224E73] hover:bg-white/30 transition-all duration-300 hover:scale-110 active:scale-95"
                >
                  <Icon name="ChevronLeft" className="w-6 h-6" />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "bg-[#6DD5ED] w-8 shadow-[0_0_12px_rgba(109,213,237,0.6)]"
                          : "bg-[#224E73]/30 hover:bg-[#224E73]/50"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 flex items-center justify-center text-[#224E73] hover:bg-white/30 transition-all duration-300 hover:scale-110 active:scale-95"
                >
                  <Icon name="ChevronRight" className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-20 text-center"
          >
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 max-w-2xl mx-auto shadow-[0_8px_32px_rgba(34,78,115,0.15)]">
              <Icon name="Heart" className="w-12 h-12 text-[#6DD5ED] mx-auto mb-6" />
              <h3 className="font-['Playfair_Display',serif] text-2xl md:text-3xl text-[#224E73] mb-4">
                Share Your Story
              </h3>
              <p className="text-[#224E73]/70 mb-6 leading-relaxed">
                We would love to hear about your experience at Azure Catch. Your memories inspire us to create even more magical evenings.
              </p>
              <button className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] text-[#224E73] font-semibold transition-all duration-300 hover:shadow-[0_8px_24px_rgba(109,213,237,0.4)] hover:scale-105 active:scale-95 overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Write a Review
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#CBF2FF] to-[#6DD5ED] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </motion.div>
        </section>
      </main>
      <Suspense fallback={<div className="flex justify-center p-8 text-[#224E73]">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Testimonials;
