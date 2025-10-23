import { motion } from "framer-motion";
import {
  Camera,
  Music,
  Utensils,
  Flower2,
  Users,
  Sparkles,
} from "lucide-react";
import useScrollAnimation from "@/hooks/use-scroll-animation";

const services = [
  {
    icon: Camera,
    title: "Photography & Videography",
    description:
      "Professional cinematography capturing every precious moment of your special day with artistic excellence.",
  },
  {
    icon: Flower2,
    title: "Floral Arrangements",
    description:
      "Stunning floral designs and installations that transform your venue into a garden of romance.",
  },
  {
    icon: Utensils,
    title: "Catering Services",
    description:
      "Gourmet menus crafted by expert chefs for an unforgettable culinary experience.",
  },
  {
    icon: Music,
    title: "Music & Entertainment",
    description:
      "Live performances and DJ services curated to keep your guests entertained throughout the celebration.",
  },
  {
    icon: Users,
    title: "Guest Coordination",
    description:
      "Seamless management of accommodations, travel, invitations, and guest engagement.",
  },
  {
    icon: Sparkles,
    title: "Décor & Theming",
    description:
      "Custom décor designs that transform venues into magical spaces reflecting your unique style.",
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-background via-love-purple/3 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-love-rose/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-love-purple/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 font-playfair">
            Our Services
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-love-rose to-love-purple mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From venue selection to the final dance, we meticulously handle
            every detail to ensure your wedding is nothing short of perfect.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-love-pink/20 hover:border-love-pink/50 hover:shadow-xl hover:shadow-love-rose/10 transition-all duration-300 overflow-hidden"
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-love-rose to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Icon container with enhanced styling */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-6 inline-flex p-4 bg-gradient-to-br from-love-rose/20 to-love-rose/10 rounded-xl group-hover:from-love-rose/30 group-hover:to-love-rose/20 transition-all duration-300 shadow-lg shadow-love-rose/10"
                >
                  <Icon className="w-7 h-7 text-love-rose" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-foreground mb-3 font-playfair">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-love-rose/5 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
