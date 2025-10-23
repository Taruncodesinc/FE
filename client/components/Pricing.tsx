import { motion } from "framer-motion";
import { Check, Heart, Sparkles } from "lucide-react";
import useScrollAnimation from "@/hooks/use-scroll-animation";

const pricingTiers = [
  {
    name: "Basic",
    price: "6 Lakhs",
    description: "Perfect for intimate ceremonies and small gatherings",
    features: [
      "Venue selection & booking",
      "Basic décor planning",
      "Guest list management",
      "Catering coordination",
      "Photography coverage (4 hours)",
      "Invitations (digital + printed)",
      "Day-of coordination",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "13 Lakhs",
    description: "Ideal for medium-sized weddings with personalized touch",
    features: [
      "Everything in Basic +",
      "Premium venue options",
      "Comprehensive décor design",
      "Floral arrangements",
      "Catering with menu design",
      "Professional photography (8 hours)",
      "Videography services",
      "DJ & music planning",
      "Pre-wedding events coordination",
      "Guest accommodations assistance",
      "Full wedding day management",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "20 Lakhs",
    description: "Complete luxury experience for your dream wedding",
    features: [
      "Everything in Standard +",
      "Destination wedding planning",
      "Luxury venue partnerships",
      "Custom décor & theming",
      "Celebrity florist collaboration",
      "Gourmet catering with chef selection",
      "Full videography & drone coverage",
      "Professional photography team (2 photographers)",
      "Entertainment & live performances",
      "Guest welcome packages",
      "Pre & post-wedding services",
      "Personal wedding planner (24/7)",
      "Luxury transportation",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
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
      id="pricing"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-love-pink/5 to-background relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-love-rose/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-love-purple/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 font-playfair">
            Our Wedding Packages
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-love-rose to-love-purple mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your special day. Each tier includes
            comprehensive services tailored to make your wedding unforgettable.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 lg:gap-6 mb-16"
        >
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={tier.highlighted ? { y: -15 } : { y: -8 }}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 group ${
                tier.highlighted
                  ? "md:scale-105 bg-gradient-to-br from-white dark:from-slate-800 to-white/50 dark:to-slate-800/50 border-2 border-love-rose shadow-2xl shadow-love-rose/30"
                  : "bg-gradient-to-br from-card to-card/50 border border-border hover:border-love-pink/50 hover:shadow-xl hover:shadow-love-rose/10"
              }`}
            >
              {/* Top accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-love-rose to-transparent ${!tier.highlighted && "opacity-0 group-hover:opacity-100"} transition-opacity duration-300`}
              ></div>

              {/* Popular Badge */}
              {tier.highlighted && (
                <motion.div
                  initial={{ y: -40 }}
                  animate={{ y: 0 }}
                  className="absolute top-0 left-0 right-0 bg-gradient-to-r from-love-rose to-love-pink text-white py-3 text-center font-bold flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  Most Popular
                  <Sparkles className="w-5 h-5" />
                </motion.div>
              )}

              <div className={`p-8 ${tier.highlighted ? "pt-20" : ""}`}>
                {/* Tier Name */}
                <h3 className="text-3xl font-bold text-foreground mb-2 font-playfair">
                  {tier.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-8">
                  {tier.description}
                </p>

                {/* Price */}
                <div className="mb-10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-love-rose">
                      ₹{tier.price}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    Complete wedding planning package
                  </p>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 px-4 rounded-xl font-bold transition-all duration-200 mb-10 flex items-center justify-center gap-2 ${
                    tier.highlighted
                      ? "bg-gradient-to-r from-love-rose to-love-pink text-white hover:shadow-xl hover:shadow-love-rose/40"
                      : "border-2 border-love-rose text-love-rose hover:bg-love-rose hover:text-white"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  Choose Package
                </motion.button>

                {/* Features */}
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Package includes:
                  </p>
                  {tier.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <Check className="w-5 h-5 text-love-rose flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Custom Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-love-rose/20 to-love-purple/20 border-2 border-love-pink/30 p-12 backdrop-blur-md"
        >
          {/* Background elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-love-rose/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-love-purple/10 rounded-full blur-3xl -z-10"></div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <Heart className="w-12 h-12 text-love-rose mx-auto mb-6 fill-current animate-pulse" />
            <h3 className="text-3xl font-bold text-foreground mb-4 font-playfair">
              Looking for Something Special?
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Every love story is unique. We offer custom quotations tailored to
              your vision and budget. Let's create something truly
              extraordinary.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-love-rose to-love-pink text-white font-bold rounded-xl hover:shadow-xl hover:shadow-love-rose/40 transition-all duration-300"
            >
              Request Custom Quote
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
