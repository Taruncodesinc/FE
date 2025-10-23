import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import useScrollAnimation from "@/hooks/use-scroll-animation";

const faqs = [
  {
    id: 1,
    question: "How far in advance should we book your services?",
    answer:
      "We recommend booking at least 6-12 months in advance for premium packages. However, we can accommodate bookings with shorter notice depending on availability. The earlier you book, the more options you have for venue selection and date availability.",
  },
  {
    id: 2,
    question: "Do you offer destination wedding planning?",
    answer:
      "Yes! Our Premium package includes comprehensive destination wedding planning. We have experience organizing weddings across India and internationally. We handle everything from venue scouting to guest accommodations and logistics.",
  },
  {
    id: 3,
    question: "Can we customize our package?",
    answer:
      "Absolutely! We understand that every couple is unique. We offer custom quotations tailored to your specific needs and budget. We can mix and match services from different packages or create entirely bespoke solutions.",
  },
  {
    id: 4,
    question: "What's included in the photography services?",
    answer:
      "Our photography varies by package. Basic includes 4 hours of coverage, Standard includes 8 hours with videography, and Premium includes two photographers, drone coverage, and full cinematography services.",
  },
  {
    id: 5,
    question:
      "Do you provide catering services, or do we need a separate caterer?",
    answer:
      "All our packages include catering coordination. We have partnerships with top caterers and can help you select menus. Premium packages include consultation with our recommended gourmet chefs.",
  },
  {
    id: 6,
    question: "What happens if there's an emergency on the wedding day?",
    answer:
      "Our dedicated wedding day coordination team is available 24/7. We have contingency plans for common issues and our on-site manager will be present throughout the event to handle any emergencies instantly.",
  },
  {
    id: 7,
    question: "Do you provide payment plans or installments?",
    answer:
      "Yes! We offer flexible payment plans. Typically, we require a 40% advance at booking, 35% at 3 months before the wedding, and the remaining 25% two weeks before the event.",
  },
  {
    id: 8,
    question: "Can we have a consultation before booking?",
    answer:
      "Of course! We offer a complimentary initial consultation where we discuss your vision, answer your questions, and understand your needs. This helps us create the perfect proposal for your wedding.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section ref={ref} id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 font-playfair">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our wedding planning
            services.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="space-y-4"
        >
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              variants={itemVariants}
              className="border border-border rounded-lg overflow-hidden hover:border-love-pink/50 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-foreground text-left">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4"
                >
                  <ChevronDown className="w-5 h-5 text-love-rose" />
                </motion.div>
              </button>

              {/* Answer */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openId === faq.id ? "auto" : 0,
                  opacity: openId === faq.id ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 py-4 text-muted-foreground bg-muted/20 border-t border-border">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center p-8 bg-gradient-to-r from-love-rose/10 to-love-purple/10 rounded-xl border border-love-pink/20"
        >
          <p className="text-foreground mb-3">
            Still have questions? We're here to help!
          </p>
          <a
            href="#contact"
            className="inline-block px-6 py-2 bg-love-rose text-white font-semibold rounded-lg hover:bg-love-rose/90 transition-all duration-200"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
