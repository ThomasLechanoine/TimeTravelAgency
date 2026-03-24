import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <ParticleBackground />

    {/* Radial gradient overlay */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_70%)]" />

    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-primary text-sm md:text-base tracking-[0.3em] uppercase mb-6 glow-text-cyan"
      >
        Agence de Voyage Temporel
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
      >
        <span className="gradient-text">TimeTravel Agency</span>
        <br />
        <span className="text-foreground">Votre Agence de</span>
        <br />
        <span className="font-display italic text-foreground">Voyage Temporel</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto"
      >
        Explorez l'histoire! Vivez des moments légendaires comme si vous y étiez.
      </motion.p>

      <motion.a
        href="#destinations"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="inline-block gradient-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold glow-cyan cursor-pointer"
      >
        Explorer les Destinations
      </motion.a>
    </div>

    {/* Bottom fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default HeroSection;
