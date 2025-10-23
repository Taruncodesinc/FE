import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Star = ({
  delay,
  duration,
  size,
  left,
  opacity,
}: {
  delay: number;
  duration: number;
  size: number;
  left: string;
  opacity: number;
}) => (
  <motion.div
    className="absolute rounded-full bg-white"
    style={{
      width: size,
      height: size,
      left,
      top: "-10px",
      opacity,
      boxShadow: `0 0 ${size * 2}px rgba(255, 255, 255, ${opacity})`,
    }}
    animate={{
      y: window.innerHeight + 100,
      opacity: [opacity, opacity, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  />
);

export default function Hero() {
  const stars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    delay: (i % 10) * 0.5,
    duration: 8 + Math.random() * 6,
    size: Math.random() * 2 + 0.5,
    left: Math.random() * 100 + "%",
    opacity: Math.random() * 0.7 + 0.3,
  }));

  return (
    <div id="home" className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-900 via-love-purple to-slate-900">
      {/* Animated falling stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <Star
            key={star.id}
            delay={star.delay}
            duration={star.duration}
            size={star.size}
            left={star.left}
            opacity={star.opacity}
          />
        ))}
      </div>

      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
          style={{ filter: "brightness(0.6)" }}
        >
          <source
            src="https://videos.pexels.com/video-files/3374696/3374696-sd_640_360_25fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/50 dark:from-black/40 dark:via-black/60 dark:to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Decorative line above title */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="h-1 w-20 bg-gradient-to-r from-love-rose to-love-pink mx-auto mb-6 rounded-full"
        ></motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 font-playfair drop-shadow-2xl"
        >
          Eternal Vows
        </motion.h1>

        {/* Decorative line below title */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="h-1 w-20 bg-gradient-to-r from-love-pink to-love-rose mx-auto mb-8 rounded-full"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="text-lg sm:text-xl text-white/95 mb-10 max-w-2xl mx-auto drop-shadow-lg leading-relaxed"
        >
          Create the wedding of your dreams with our comprehensive planning
          services. From intimate ceremonies to grand celebrations, we make your
          special day unforgettable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#pricing"
            className="px-8 py-4 bg-gradient-to-r from-love-rose to-love-pink text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-love-rose/50 transition-all duration-300"
          >
            Explore Packages
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white/70 backdrop-blur-sm transition-all duration-300"
          >
            Get Custom Quote
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <ArrowDown className="w-6 h-6 text-white/70" />
      </motion.div>
    </div>
  );
}
