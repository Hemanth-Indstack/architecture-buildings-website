import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h5 className="uppercase tracking-wider text-sm mb-4">
            Results & Partnerships
          </h5>

          <h2 className="text-3xl font-light leading-relaxed">
            <strong>We develop partnerships</strong> with leading companies and
            organizations from around the globe to{" "}
            <strong>complement our expertise</strong> and deliver breakthrough
            results.
          </h2>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <input
            type="email"
            placeholder="Email Address"
            className="col-span-1 sm:col-span-1 border p-3"
          />

          <input
            type="tel"
            placeholder="Phone"
            className="col-span-1 sm:col-span-1 border p-3"
          />

          <input
            type="text"
            placeholder="Name"
            className="col-span-1 sm:col-span-1 border p-3"
          />

          <input
            type="date"
            className="col-span-1 sm:col-span-3 border p-3"
          />

          <textarea
            placeholder="Message"
            rows="4"
            className="col-span-1 sm:col-span-3 border p-3"
          />

          <button className="col-span-1 sm:col-span-3 bg-primary text-white py-3">
            Submit
          </button>
        </motion.form>

      </div>
    </section>
  );
}
