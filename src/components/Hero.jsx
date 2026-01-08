import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[700px] flex items-center overflow-hidden pt-20"
    >
      {/* LEFT IMAGE */}
      <div className="absolute inset-y-0 left-0 w-full md:w-1/2">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/c80f0f466d0f5c4b8aa41dd2/pexels-photo-4785694.jpeg)",
          }}
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="flex justify-end">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 md:p-12 shadow-xl max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold leading-snug">
              We believe that every project has its own distinctive aura
            </h2>

            <div className="mt-8 flex justify-center">
              <span className="w-14 h-14 rounded-full border flex items-center justify-center">
                →
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
