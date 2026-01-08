import { motion } from "framer-motion";

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="h-[550px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images02.nicepage.com/a1389d7bc73adea1e1c1fb7e/32574f42d8c056278a9f85f0/pexels-photo-5623083.jpeg)",
          }}
        />

        {/* RIGHT CARDS */}
        <div className="grid sm:grid-cols-2 gap-6">

          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#e9e6df] p-8"
          >
            <h4 className="font-bold text-lg mb-3">About Us</h4>
            <p className="text-sm text-gray-700 mb-4">
              Sample text. Click to select the text box.
            </p>
            <span className="border-b border-black cursor-pointer">
              View More
            </span>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-100 p-8"
          >
            <h4 className="font-bold text-lg mb-3">What We Do</h4>
            <p className="text-sm text-gray-700 mb-4">
              Sample text. Click to select the text box.
            </p>
            <span className="border-b border-black cursor-pointer">
              View More
            </span>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-100 p-8"
          >
            <h4 className="font-bold text-lg mb-3">How It Work</h4>
            <p className="text-sm text-gray-700 mb-4">
              Sample text. Click to select the text box.
            </p>
            <span className="border-b border-black cursor-pointer">
              View More
            </span>
          </motion.div>

          {/* CARD 4 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-200 p-8"
          >
            <h4 className="font-bold text-lg mb-3">Our Vision</h4>
            <p className="text-sm text-gray-700 mb-4">
              Sample text. Click to select the text box.
            </p>
            <span className="border-b border-black cursor-pointer">
              View More
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
