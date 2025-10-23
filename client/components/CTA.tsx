import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import useScrollAnimation from "@/hooks/use-scroll-animation";
import { siteConfig } from "@shared/config";

export default function CTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-love-rose/10 to-love-purple/10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Heart className="w-12 h-12 text-love-rose mx-auto mb-6 fill-current" />
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 font-playfair">
            Ready to Plan Your Perfect Wedding?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's create something magical together. Contact us today to discuss
            your vision and get a personalized quote for your special day.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-love-rose text-white font-semibold rounded-lg hover:bg-love-rose/90 transition-all duration-200 shadow-lg shadow-love-rose/30"
            >
              Book a Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-love-rose text-love-rose font-semibold rounded-lg hover:bg-love-rose hover:text-white transition-all duration-200"
            >
              Get Custom Quote
            </motion.button>
          </div>

          <p className="text-sm text-muted-foreground">
            📞 Call us: {siteConfig.contact.phone} | 📧 Email: {siteConfig.contact.email}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
