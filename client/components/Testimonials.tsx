import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import useScrollAnimation from "@/hooks/use-scroll-animation";

const testimonials = [
  {
    id: 1,
    name: "Priya & Arjun",
    role: "Married June 2024",
    content:
      "Eternal Vows made our wedding day absolutely magical. From the first consultation to the last dance, every detail was perfect. Their team's attention to detail and creativity exceeded our expectations.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Neha & Vikram",
    role: "Married March 2024",
    content:
      "What a fantastic experience working with Eternal Vows! They transformed our vision into reality. The coordination, the décor, the catering - everything was flawless. Our guests were enchanted.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Anjali & Rohan",
    role: "Married January 2024",
    content:
      "We can't thank Eternal Vows enough for creating the wedding of our dreams. Despite some last-minute changes, they handled everything with grace and professionalism. Truly outstanding.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    name: "Divya & Aditya",
    role: "Married May 2024",
    content:
      "Working with Eternal Vows was a dream come true. They listened to every wish and brought our unique vision to life. The photographer captured such beautiful moments, perfectly orchestrated.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-muted/30 via-background to-muted/30 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-love-pink/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-20 w-80 h-80 bg-love-purple/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 font-playfair">
            Loved by Couples
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-love-rose to-love-purple mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from real couples who trusted us with their most
            special moment. Hear what they have to say about their experience.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white dark:from-slate-800 to-white/50 dark:to-slate-800/50 border border-love-pink/20 hover:border-love-pink/50 hover:shadow-xl hover:shadow-love-rose/10 transition-all duration-300 backdrop-blur-sm"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-love-rose/20 group-hover:text-love-rose/40 transition-colors duration-300">
                <Quote className="w-10 h-10" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4 relative z-10">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Star className="w-5 h-5 text-love-gold fill-love-gold" />
                  </motion.div>
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed text-lg relative z-10">
                "{testimonial.content}"
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-love-pink/30 to-transparent mb-6"></div>

              {/* Author */}
              <div className="flex items-center gap-4 relative z-10">
                <motion.img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-love-rose/30"
                  whileHover={{ scale: 1.1 }}
                />
                <div>
                  <p className="font-bold text-foreground text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-love-rose font-medium">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Background accent */}
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-love-rose/5 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
