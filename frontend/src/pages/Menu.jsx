import { lazy, Suspense, useState } from "react";
import * as Icons from "lucide-react";
import { faker } from "@faker-js/faker";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import LiquidBackground from "../components/LiquidBackground";
import CatchCard from "../components/CatchCard";
import SectionTitle from "../components/SectionTitle";

const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  price: () => parseFloat((Math.random() * 40 + 28).toFixed(2)),
};

const menuItems = [
  { name: "Chilean Sea Bass", description: "Pan-seared with lemon beurre blanc, capers, and seasonal vegetables", image: "https://images.pexels.com/photos/5713767/pexels-photo-5713767.jpeg", category: "Signature" },
  { name: "Maine Lobster", description: "Classic thermidor preparation with cognac cream and gruyère", image: "https://images.pexels.com/photos/6730114/pexels-photo-6730114.jpeg", category: "Signature" },
  { name: "Atlantic Salmon", description: "Cedar plank grilled with honey glaze and dill cream sauce", image: "https://images.pexels.com/photos/3763847/pexels-photo-3763847.jpeg", category: "Ocean" },
  { name: "Day Boat Scallops", description: "Seared golden with truffle risotto and micro greens", image: "https://images.pexels.com/photos/3645126/pexels-photo-3645126.jpeg", category: "Signature" },
  { name: "Alaskan King Crab", description: "Steamed with drawn butter, lemon, and fresh herbs", image: "https://images.pexels.com/photos/179834/pexels-photo-179834.jpeg", category: "Shellfish" },
  { name: "Ahi Tuna", description: "Sesame crusted rare with wasabi aioli and pickled ginger", image: "https://images.pexels.com/photos/6439345/pexels-photo-6439345.jpeg", category: "Ocean" },
  { name: "Oysters Rockefeller", description: "Baked with spinach, herbs, and parmesan gratinée", image: "https://images.pexels.com/photos/5038913/pexels-photo-5038913.jpeg", category: "Shellfish" },
  { name: "Mediterranean Branzino", description: "Whole roasted with olive tapenade and roasted vegetables", image: "https://images.pexels.com/photos/36378585/pexels-photo-36378585.jpeg", category: "Ocean" },
  { name: "Jumbo Shrimp", description: "Garlic butter sautéed with white wine and fresh parsley", image: "https://images.pexels.com/photos/7111475/pexels-photo-7111475.jpeg", category: "Shellfish" },
  { name: "Miso Glazed Black Cod", description: "Marinated 48 hours, broiled with bok choy and sesame", image: "https://images.pexels.com/photos/7474164/pexels-photo-7474164.jpeg", category: "Signature" },
  { name: "Seafood Tower", description: "Oysters, clams, shrimp, crab, and lobster on ice", image: "https://images.pexels.com/photos/35981921/pexels-photo-35981921.jpeg", category: "Sharing" },
  { name: "Cioppino", description: "San Francisco style seafood stew with sourdough", image: "https://images.pexels.com/photos/1618913/pexels-photo-1618913.jpeg", category: "Sharing" },
];

const generateMenuItems = () => {
  return menuItems.map((item) => ({
    id: fake.uuid(),
    name: item.name,
    description: item.description,
    image_url: item.image,
    price: fake.price(),
    availability: Math.random() > 0.15,
    category: item.category,
  }));
};

function Menu() {
  const [catches] = useState(() => generateMenuItems());
  const [filter, setFilter] = useState("All");

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  const categories = ["All", "Signature", "Ocean", "Shellfish", "Sharing"];
  const filteredCatches = filter === "All" ? catches : catches.filter((c) => c.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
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
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 mb-6">
              <Icon name="Fish" className="w-4 h-4 text-[#6DD5ED]" />
              <span className="text-sm text-[#224E73]">Fresh Daily Selections</span>
            </div>
            <SectionTitle
              title="Our Menu"
              subtitle="The freshest catches from local waters, prepared with passion and served with love"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredCatches.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <CatchCard
                  name={item.name}
                  description={item.description}
                  imageUrl={item.image_url}
                  price={item.price}
                  availability={item.availability}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 text-center"
          >
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 md:p-14 max-w-2xl mx-auto shadow-[0_8px_32px_rgba(34,78,115,0.15)]">
              <Icon name="Heart" className="w-12 h-12 text-[#6DD5ED] mx-auto mb-6" />
              <h3 className="font-['Playfair_Display',serif] text-2xl md:text-3xl text-[#224E73] mb-4">
                Ready for Romance?
              </h3>
              <p className="text-[#224E73]/70 mb-8 leading-relaxed">
                Reserve your table and let us create an unforgettable evening for you and your special someone.
              </p>
              <Link
                to="/reservation"
                className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] text-[#224E73] font-semibold text-lg transition-all duration-300 hover:shadow-[0_12px_40px_rgba(109,213,237,0.4)] hover:scale-105 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Icon name="Calendar" className="w-5 h-5" />
                  Reserve a Table
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#CBF2FF] to-[#6DD5ED] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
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

export default Menu;
