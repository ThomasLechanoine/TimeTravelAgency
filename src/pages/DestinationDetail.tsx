import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getDestinationBySlug } from "@/lib/destinations";
import BookingModal from "@/components/BookingModal";
import Navbar from "@/components/Navbar";

const DestinationDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const destination = getDestinationBySlug(slug || "");
  const [bookingOpen, setBookingOpen] = useState(false);

  if (!destination) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-background relative">
      {/* Full-screen background */}
      <div className="fixed inset-0 z-0">
        <img
          src={destination.image}
          alt={destination.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <section className="pt-32 pb-24 px-4 min-h-screen flex flex-col justify-center">
          <div className="container mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-12"
            >
              <Link
                to="/#destinations"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm glass px-4 py-2 rounded-full"
              >
                <ArrowLeft className="w-4 h-4" /> Retour aux voyages
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3 glow-text-cyan">
                {destination.era}
              </p>
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                {destination.title}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-8 mb-8"
            >
              {destination.longDescription.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className="text-muted-foreground leading-relaxed mb-4 last:mb-0"
                >
                  {para}
                </p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setBookingOpen(true)}
                className="gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg glow-cyan inline-flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" /> Réserver ce voyage
              </motion.button>
            </motion.div>
          </div>
        </section>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultDestination={destination.bookingValue}
      />
    </div>
  );
};

export default DestinationDetail;
