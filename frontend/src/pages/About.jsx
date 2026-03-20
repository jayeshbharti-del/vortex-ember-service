import { lazy, Suspense } from "react";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";
import LiquidBackground from "../components/LiquidBackground";

const Footer = lazy(() => import("../components/Footer"));

const timelineEvents = [
  { year: "2015", title: "The Dream Begins", description: "Founders Marina and James, high school sweethearts who reconnected by the sea, envisioned a restaurant where romance and fine dining unite.", icon: "Sparkles" },
  { year: "2017", title: "Finding Our Shore", description: "After searching the entire coastline, we discovered our perfect location—a historic waterfront property with breathtaking ocean views.", icon: "MapPin" },
  { year: "2018", title: "Grand Opening", description: "Azure Catch opened its doors on Valentine's Day, welcoming couples to experience our vision of coastal elegance and culinary excellence.", icon: "Heart" },
  { year: "2020", title: "Culinary Recognition", description: "Awarded 'Most Romantic Restaurant' and recognized for sustainable seafood practices, cementing our commitment to love and the ocean.", icon: "Award" },
  { year: "2023", title: "Expanding the Dream", description: "Opened our sunset terrace and private dining rooms, creating even more intimate spaces for couples to celebrate their love.", icon: "Sunrise" },
];

function About() {
  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  return (
    <div className="min-h-screen font-['Inter',sans-serif]">
      <LiquidBackground intensity={0.6} />
      <Header />

      <main className="relative z-10 pt-28 pb-12">
        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              title="Our Story"
              subtitle="Where coastal elegance meets heartfelt passion for creating unforgettable romantic experiences"
            />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-[#224E73]/80 text-lg leading-relaxed">
                Azure Catch was born from a simple yet profound belief: that the most cherished memories are made when exceptional food, breathtaking surroundings, and the company of someone special come together.
              </p>
              <p className="text-[#224E73]/70 leading-relaxed">
                Founded by Marina and James—two souls who found each other again after years apart, standing on the very shore where our restaurant now sits—Azure Catch embodies the magic of second chances and the timeless allure of the sea.
              </p>
              <p className="text-[#224E73]/70 leading-relaxed">
                Every element of our restaurant has been thoughtfully designed to kindle romance: from the soft glow of candlelight reflecting off the waves to the carefully curated playlist that accompanies your evening.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(34,78,115,0.15)] p-3">
                <img
                  src="https://images.pexels.com/photos/4255402/pexels-photo-4255402.jpeg"
                  alt="Founders Marina and James"
                  className="w-full h-80 object-cover rounded-2xl"
                  onError={(e) => (e.target.onerror = null, e.target.src = "https://placehold.co/800x600/224E73/EFF7FA?text=Our+Founders")}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 flex items-center justify-center">
                <Icon name="Heart" className="w-12 h-12 text-[#6DD5ED]" />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <SectionTitle title="Our Journey" subtitle="Milestones that shaped Azure Catch" />
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-[#6DD5ED]/50 via-[#224E73]/30 to-transparent hidden md:block" />
            <div className="space-y-12 md:space-y-0">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative md:flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:mb-16`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-[0_8px_32px_rgba(34,78,115,0.15)] hover:bg-white/15 transition-all duration-300">
                      <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#6DD5ED]/30 to-[#CBF2FF]/30 text-[#224E73] font-semibold text-sm mb-3">
                        {event.year}
                      </span>
                      <h3 className="font-['Playfair_Display',serif] text-xl text-[#224E73] mb-2">
                        {event.title}
                      </h3>
                      <p className="text-[#224E73]/70 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-16 h-16 rounded-full backdrop-blur-xl bg-gradient-to-br from-[#6DD5ED] to-[#224E73] items-center justify-center flex-shrink-0 shadow-[0_8px_24px_rgba(109,213,237,0.3)] z-10">
                    <Icon name={event.icon} className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 md:p-14 shadow-[0_12px_40px_rgba(34,78,115,0.15)]">
              <Icon name="Quote" className="w-12 h-12 text-[#6DD5ED]/40 mx-auto mb-6" />
              <p className="font-['Playfair_Display',serif] text-2xl md:text-3xl text-[#224E73] italic leading-relaxed mb-6">
                "Our mission is simple: to create a sanctuary where love is celebrated, the ocean is honored, and every meal becomes a cherished memory."
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#6DD5ED]/30">
                  <img
                    src="https://images.pexels.com/photos/5737834/pexels-photo-5737834.jpeg"
                    alt="Marina"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.onerror = null, e.target.src = "https://placehold.co/150x150/224E73/EFF7FA?text=M")}
                  />
                </div>
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#6DD5ED]/30">
                  <img
                    src="https://images.pexels.com/photos/4253298/pexels-photo-4253298.jpeg"
                    alt="James"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.onerror = null, e.target.src = "https://placehold.co/150x150/224E73/EFF7FA?text=J")}
                  />
                </div>
                <div className="text-left">
                  <p className="text-[#224E73] font-semibold">Marina & James</p>
                  <p className="text-[#224E73]/60 text-sm">Founders, Azure Catch</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Sustainable Sourcing", description: "We partner with local fishermen who share our commitment to ocean conservation.", icon: "Fish" },
              { title: "Romantic Ambiance", description: "Every detail crafted to create the perfect atmosphere for love to flourish.", icon: "Heart" },
              { title: "Culinary Excellence", description: "Our chefs transform the freshest catches into unforgettable culinary experiences.", icon: "ChefHat" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 text-center hover:bg-white/15 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6DD5ED]/30 to-[#224E73]/30 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={item.icon} className="w-8 h-8 text-[#6DD5ED]" />
                </div>
                <h3 className="font-['Playfair_Display',serif] text-xl text-[#224E73] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#224E73]/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="flex justify-center p-8 text-[#224E73]">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default About;
