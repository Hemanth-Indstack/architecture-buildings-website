import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="w-full">
      <div className="grid md:grid-cols-2 min-h-[600px]">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-cover bg-center flex items-center justify-end p-10"
          style={{
            backgroundImage:
              "url(https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/7158df8519a65128b0ce8685/pexels-photo-5087320.jpeg)",
          }}
        >
          <div className="bg-black/60 text-white p-8 max-w-sm">
            <h3 className="text-2xl font-bold mb-3">About Us</h3>
            <p className="text-sm mb-4">
              Sample text. Click to select the text box. Click again or double
              click to start editing the text.
            </p>
            <button className="border-b border-white">
              read more
            </button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-cover bg-center flex items-center justify-start p-10"
          style={{
            backgroundImage:
              "url(https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/1b762de34d145e84b5e3c4cd/pexels-photo-4545329.jpeg)",
          }}
        >
          <div className="bg-white/90 text-black p-8 max-w-sm">
            <h3 className="text-2xl font-bold mb-3">What We Do</h3>
            <p className="text-sm mb-4">
              Sample text. Click to select the text box. Click again or double
              click to start editing the text.
            </p>
            <button className="border-b border-black">
              read more
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
