import { lazy, Suspense, useState } from "react";
import * as Icons from "lucide-react";
import { faker } from "@faker-js/faker";
import { motion } from "framer-motion";
import Header from "../components/Header";
import LiquidBackground from "../components/LiquidBackground";
import ReservationForm from "../components/ReservationForm";
import SectionTitle from "../components/SectionTitle";

const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  alphaNumeric: () => faker.string?.alphanumeric?.(8)?.toUpperCase?.() || "AZC" + Math.random().toString(36).slice(2, 8).toUpperCase(),
};

function Reservation() {
  const [isLoading, setIsLoading] = useState(false);
  const [confirmationData, setConfirmationData] = useState(null);

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setConfirmationData({
      reservation_id: fake.uuid(),
      status: "confirmed",
      confirmation_code: "AZC-" + fake.alphaNumeric(),
      ...formData,
    });
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen font-['Inter',sans-serif]">
      <LiquidBackground intensity={0.9} />
      <Header />

      <main className="relative z-10 pt-28 pb-12">
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 mb-6">
              <Icon name="Waves" className="w-4 h-4 text-[#6DD5ED]" />
              <span className="text-sm text-[#224E73]">Coastal Dining Experience</span>
            </div>
            <h1 className="font-['Playfair_Display',serif] text-4xl md:text-5xl lg:text-6xl font-bold text-[#224E73] mb-4">
              Reserve Your Table
            </h1>
            <p className="text-lg md:text-xl text-[#224E73]/70 max-w-2xl mx-auto">
              Begin your romantic evening by the sea. Secure your perfect moment at Azure Catch.
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ReservationForm onSubmit={handleSubmit} loading={isLoading} />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: "Clock", title: "Dining Hours", info: "5:00 PM - 10:00 PM Daily" },
              { icon: "Phone", title: "Call Us", info: "+1 (555) 234-5678" },
              { icon: "MapPin", title: "Location", info: "123 Ocean Drive, Coastal Bay" },
            ].map((item, index) => (
              <div
                key={item.title}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 text-center hover:bg-white/15 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6DD5ED]/30 to-[#224E73]/30 flex items-center justify-center mx-auto mb-4">
                  <Icon name={item.icon} className="w-6 h-6 text-[#6DD5ED]" />
                </div>
                <h3 className="font-['Playfair_Display',serif] text-lg text-[#224E73] mb-1">
                  {item.title}
                </h3>
                <p className="text-[#224E73]/70 text-sm">{item.info}</p>
              </div>
            ))}
          </motion.div>
        </section>
      </main>

      <Suspense fallback={<div className="flex justify-center p-8 text-[#224E73]">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Reservation;
