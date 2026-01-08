import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image:
      "https://images02.nicepage.com/a1389d7bc73adea1e1c1fb7e/4d38214e97275d6eaa705718/pexels-photo-3312555.jpeg",
    title: "How to build homes for the future?",
    text:
      "Vitae congue mauris rhoncus aenean vel elit scelerisque. Consequat nisl vel pretium lectus quam id leo in vitae.",
  },
  {
    image:
      "https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/0300a99382c25c3fb2d428de/1.jpg",
    title: "New innovation ideas",
    text:
      "Dictum sit amet justo donec enim diam vulputate. Sociis natoque penatibus et magnis dis parturient.",
  },
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  // AUTOPLAY
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="slider" className="relative h-[500px] overflow-hidden">

      <AnimatePresence>
        <motion.div
          key={index}
          className="absolute inset-0 bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url(${slides[index].image})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/40" />

          {/* CONTENT */}
          <div className="relative z-10 text-center max-w-2xl px-6 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {slides[index].title}
            </h2>
            <p className="text-sm md:text-base">
              {slides[index].text}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* PREV BUTTON */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black w-12 h-12 rounded-full flex items-center justify-center z-20"
      >
        ‹
      </button>

      {/* NEXT BUTTON */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black w-12 h-12 rounded-full flex items-center justify-center z-20"
      >
        ›
      </button>
    </section>
  );
}
