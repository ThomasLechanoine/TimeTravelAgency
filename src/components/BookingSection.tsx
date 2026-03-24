import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Users, MapPin, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const destinations = [
  { value: "paris-1889", label: "Paris, 1889 – Exposition Universelle" },
  { value: "cretaceous", label: "Crétacé – Ère des Dinosaures" },
  { value: "florence-1504", label: "Florence, 1504 – Renaissance" },
];

const BookingSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    destination: "",
    date: "",
    travelers: "1",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.destination || !form.date) {
      toast({
        title: "Champs requis",
        description: "Veuillez sélectionner une destination et une date.",
        variant: "destructive",
      });
      return;
    }

    // BACKEND INJECTION POINT: Send form data to your API here
    toast({
      title: "Réservation confirmée ! 🚀",
      description: `Votre voyage vers ${destinations.find((d) => d.value === form.destination)?.label} est en cours de préparation.`,
    });

    setForm({ destination: "", date: "", travelers: "1" });
  };

  return (
    <section id="booking" className="py-24 md:py-32 px-4">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3 glow-text-cyan">
            Réservation
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Préparez votre <span className="gradient-text">voyage</span>
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-8 space-y-6"
        >
          {/* Destination */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> Destination
            </label>
            <select
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50 appearance-none cursor-pointer"
            >
              <option value="">Choisir une époque...</option>
              {destinations.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-primary" /> Date de départ
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>

          {/* Travelers */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" /> Nombre de voyageurs
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={form.travelers}
              onChange={(e) => setForm({ ...form, travelers: e.target.value })}
              className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-semibold text-lg glow-cyan flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" /> Réserver mon voyage
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
