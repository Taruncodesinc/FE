import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

const slidesData = [
  [
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761201999/imgPool_vik6fx.jpg", title: "Poolside" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761202001/imgcatering_q7rmos.jpg", title: "Catering" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761202847/imgfloral_kperz8.jpg", title: "Floral" },
    { type: "video", src: "https://res.cloudinary.com/douxi3vxs/video/upload/v1761203961/camp_avqpqz.mp4", title: "Arrangement" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761204855/lightning_vxytej.jpg", title: "Lighting" },
    { type: "video", src: "https://res.cloudinary.com/douxi3vxs/video/upload/v1761204630/ballon_jvodam.mp4", title: "Ceremony" },
  ],
  [
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205000/stage_abc123.jpg", title: "Stage" },
    { type: "video", src: "https://res.cloudinary.com/douxi3vxs/video/upload/v1761227870/VID-20251023-WA0009_rspobn.mp4", title: "Catering" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205200/decor_xyz123.jpg", title: "Decor" },
    { type: "video", src: "https://res.cloudinary.com/douxi3vxs/video/upload/v1761227870/VID-20251023-WA0011_vaglio.mp4", title: "Entrance" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205400/cake_xyz123.jpg", title: "Cake" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205500/photoshoot_xyz123.jpg", title: "Photoshoot" },
  ],
  [
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205600/dance_xyz123.jpg", title: "Dance" },
    { type: "video", src: "https://res.cloudinary.com/douxi3vxs/video/upload/v1761227874/VID-20251023-WA0010_bg7q6c.mp4", title: "Entrance" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205800/flowers_xyz123.jpg", title: "Flowers" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761205900/candid_xyz123.jpg", title: "Candid" },
    { type: "video", src: "https://res.cloudinary.com/douxi3vxs/video/upload/v1761206000/bride_xyz123.mp4", title: "Bride" },
    { type: "image", src: "https://res.cloudinary.com/douxi3vxs/image/upload/v1761206100/groom_xyz123.jpg", title: "Groom" },
  ],
];

export default function MatrixSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  const nextSlide = () => setCurrentSlide((prev) => (prev === slidesData.length - 1 ? 0 : prev + 1));

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 font-playfair">
        Wedding Gallery
      </h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Slider Buttons */}
        <button
          onClick={prevSlide}
          className="absolute -left-16 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute -right-16 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
        >
          <ChevronRight size={28} />
        </button>

        {/* Slide Grid */}
        <motion.div
          key={currentSlide}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-4"
        >
          {slidesData[currentSlide].map((item, idx) => (
            <div
              key={idx}
              className="relative w-full h-48 sm:h-56 lg:h-64 rounded-lg overflow-hidden cursor-pointer"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-full object-cover"
                  loop
                  muted
                  autoPlay
                  playsInline
                />
              )}

              {/* Video Overlay */}
              {item.type === "video" && (
                <>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute top-2 right-2 bg-love-rose text-white px-2 py-1 text-xs rounded">
                    VIDEO
                  </div>
                </>
              )}

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-1 text-sm">
                {item.title}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
