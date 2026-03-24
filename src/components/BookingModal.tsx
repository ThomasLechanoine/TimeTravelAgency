import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Users, MapPin, Sparkles, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const destinations = [
  { value: "paris-1889", label: "Paris, 1889 – Exposition Universelle" },
  { value: "cretaceous", label: "Crétacé – Ère des Dinosaures" },
  { value: "florence-1504", label: "Florence, 1504 – Renaissance" },
];

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  defaultDestination?: string;
}

const BookingModal = ({ open, onClose, defaultDestination = "" }: BookingModalProps) => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    destination: defaultDestination,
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
    setForm({ destination: defaultDestination, date: "", travelers: "1" });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative glass rounded-2xl p-8 w-full max-w-lg space-y-6 z-10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2 glow-text-cyan">
                Réservation
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Préparez votre <span className="gradient-text">voyage</span>
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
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
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>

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
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
