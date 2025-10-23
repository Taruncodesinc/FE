import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import useScrollAnimation from "@/hooks/use-scroll-animation";

const galleryItems = [
  {
    id: 1,
    title: "Poolside view",
    image:
      "https://res.cloudinary.com/douxi3vxs/image/upload/v1761201999/imgPool_vik6fx.jpg",
    type: "image",
  },
  {
    id: 2,
    title: "Catering Highlights",
    image:
      "https://res.cloudinary.com/douxi3vxs/image/upload/v1761202001/imgcatering_q7rmos.jpg",
    type: "image",
  },
  {
    id: 3,
    title: "Floral Arrangements",
    image:
      "https://res.cloudinary.com/douxi3vxs/image/upload/v1761202847/imgfloral_kperz8.jpg",
    type: "image",
  },
  {
    id: 4,
    title: "Arrangements",
    image:
      "https://res.cloudinary.com/douxi3vxs/video/upload/v1761203961/camp_avqpqz.mp4",
    type: "video",
  },
  {
    id: 5,
    title: "Lighting Setup",
    image:
      "https://res.cloudinary.com/douxi3vxs/image/upload/v1761204855/lightning_vxytej.jpg",
    type: "image",
  },
  {
    id: 6,
    title: "Ceremony Moments",
    image:
      "https://res.cloudinary.com/douxi3vxs/video/upload/v1761204630/ballon_jvodam.mp4",
    type: "video",
  },
];

export default function Gallery() {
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

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section ref={ref} id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 font-playfair">
            Recent Weddings
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse of the beautiful ceremonies we've created for our couples.
            Explore photos and videos from our latest events.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryItems.map((item) => (
            <GalleryItem key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Separate component for each gallery item
function GalleryItem({ item }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = (e) => {
    e.stopPropagation(); // Prevent triggering other parent events
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
      }}
      whileHover={{ scale: 1.05 }}
      className="group relative overflow-hidden rounded-lg h-64 cursor-pointer"
    >
      {/* Image or Video */}
      {item.type === "image" ? (
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      ) : (
        <video
          ref={videoRef}
          src={item.image}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="text-center">
          {item.type === "video" && (
            <div
              onClick={handlePlayClick}
              className="mb-3 inline-block p-3 bg-love-rose rounded-full cursor-pointer"
            >
              <Play className="w-6 h-6 text-white fill-current" />
            </div>
          )}
          <p className="text-white text-lg font-semibold px-4">{item.title}</p>
        </div>
      </div>

      {/* Video Badge */}
      {item.type === "video" && (
        <div className="absolute top-3 right-3 bg-love-rose text-white px-3 py-1 rounded-full text-xs font-semibold">
          VIDEO
        </div>
      )}
    </motion.div>
  );
}
