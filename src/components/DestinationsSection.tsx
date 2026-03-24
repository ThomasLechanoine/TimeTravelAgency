import { motion } from "framer-motion";
import DestinationCard from "./DestinationCard";
import { destinations } from "@/lib/destinations";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const DestinationsSection = () => (
  <section id="destinations" className="py-24 md:py-32 px-4">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3 glow-text-cyan">
          Nos Destinations
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground">
          Voyagez à travers <span className="gradient-text">le temps</span>
        </h2>
      </motion.div>

      <div className="flex justify-center w-full px-4 md:px-12">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-sm md:max-w-2xl lg:max-w-5xl"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {destinations.map((dest, i) => (
              <CarouselItem key={dest.slug} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="h-full p-1">
                  <DestinationCard {...dest} index={i} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 border-primary/50 text-primary hover:bg-primary/20 hover:text-primary" />
          <CarouselNext className="hidden md:flex -right-12 border-primary/50 text-primary hover:bg-primary/20 hover:text-primary" />
        </Carousel>
      </div>
    </div>
  </section>
);

export default DestinationsSection;
