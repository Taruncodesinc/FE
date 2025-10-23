import { motion } from "framer-motion";
import {
  Users,
  Clock,
  Sparkles,
  Shield,
  HeartHandshake,
  CheckCircle,
} from "lucide-react";
import useScrollAnimation from "@/hooks/use-scroll-animation";

const reasons = [
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Over 15+ years of combined experience in creating magical wedding moments.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description:
      "Dedicated support available around the clock to ensure your wedding day is perfect.",
  },
  {
    icon: Sparkles,
    title: "Creative Vision",
    description:
      "Innovative and personalized designs that bring your unique love story to life.",
  },
  {
    icon: Shield,
    title: "Guaranteed Quality",
    description:
      "We stand behind our work with a quality guarantee and contingency plans.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Service",
    description:
      "Your vision is our priority. We create bespoke experiences tailored to your dreams.",
  },
  {
    icon: CheckCircle,
    title: "Attention to Detail",
    description:
      "Every element is carefully planned and executed to perfection for your day.",
  },
];

export default function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      id="why-choose-us"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-love-purple/5 to-background relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-10 w-72 h-72 bg-love-rose/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-love-purple/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 font-playfair">
            Why Choose Eternal Vows?
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-love-rose to-love-purple mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We're not just wedding planners—we're dream makers dedicated to
            creating the most beautiful and memorable wedding experience of your
            life.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px rgba(234, 51, 102, 0.15)",
                }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-love-pink/20 hover:border-love-pink/50 transition-all duration-300 backdrop-blur-sm"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-love-rose to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"></div>

                {/* Icon container with gradient */}
                <div className="relative mb-6 inline-flex p-4 bg-gradient-to-br from-love-rose/20 to-love-rose/10 rounded-xl group-hover:from-love-rose/30 group-hover:to-love-rose/20 transition-all duration-300 shadow-lg shadow-love-rose/10">
                  <Icon className="w-7 h-7 text-love-rose" />
                </div>

                {/* Content */}
                <h3 className="relative text-2xl font-bold text-foreground mb-3 font-playfair">
                  {reason.title}
                </h3>
                <p className="relative text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-love-rose/5 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-love-rose/20 to-love-purple/20 border border-love-pink/30 p-12 backdrop-blur-md"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-40 h-40 bg-love-rose rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-love-purple rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-playfair">
              Your Love Story, Beautifully Executed
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every couple's journey is unique and special. We take the time to
              understand your vision, your values, and your dreams, transforming
              them into an unforgettable celebration of love that reflects who
              you are as a couple.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-love-rose to-love-pink text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-love-rose/40 transition-all duration-300"
            >
              Start Your Journey With Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
