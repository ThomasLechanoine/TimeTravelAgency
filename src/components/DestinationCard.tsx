import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface DestinationCardProps {
  slug: string;
  title: string;
  era: string;
  description: string;
  image: string;
  index: number;
}

const DestinationCard = ({ slug, title, era, description, image, index }: DestinationCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: index * 0.15, duration: 0.6 }}
    className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card cursor-pointer"
  >
    <div className="relative h-80 md:h-96 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-primary text-xs tracking-[0.2em] uppercase mb-1 glow-text-cyan">
          {era}
        </p>
        <h3 className="font-display text-2xl md:text-3xl text-foreground font-bold mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {description}
        </p>

        <Link
          to={`/destination/${slug}`}
          className="mt-4 inline-block text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 hover:underline"
        >
          Découvrir →
        </Link>
      </div>
    </div>
  </motion.div>
);

export default DestinationCard;
