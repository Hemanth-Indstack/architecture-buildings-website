import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  const images = [
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/b4e3ac48b62e54caa514a9ca/pexels-photo-325185.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/3e62ea97e6bc590db1ebf465/pexelsphoto2568025.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/eb4ae9449cf05b3ea86060cf/pexels-photo-532568.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/75e2f326ddfa5d2f90704173/pexels-photo-911758.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/efbda0e4e03b5535aa428272/pexels-photo-1029615.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/1c9d0710a0125c48afa264af/pexelsphoto1321290.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/391a483ca878549eb498a212/pexels-photo-3914752.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/e01b6f705072572baa2eafe3/pexelsphoto3685207.jpeg",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/09b7eb49348a5be8b429eba6/pexels-photo-1666667.png",
    "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/a6bc3b72776f53568991d5f6/pexelsphoto3855622.jpeg",
  ];

  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              onClick={() => setActiveImage(img)}
              className="group relative h-[260px] overflow-hidden cursor-pointer"
            >
              {/* IMAGE */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${img})` }}
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-500" />
            </motion.div>
          ))}

        </div>
      </div>

      {/* LIGHTBOX POPUP */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
          >
            <motion.img
              src={activeImage}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-white text-3xl"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
