import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, XCircle } from "lucide-react";
import emailjs from "emailjs-com";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const [loading, setLoading] = useState(false);

  const email = "sardar.codes@gmail.com";
  const phone = "+92 3103328923";
  const location = "Sukkur, Sindh, Pakistan";

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_v0x843t", // ✅ your service ID
        "template_is0pfof", // ✅ your template ID
        form.current,
        "ylfbhvra7UfXqAILL" // ✅ your public key
      )
      .then(
        () => {
          setStatus("success");
          setLoading(false);
          form.current.reset(); // clear fields after success
          setTimeout(() => setStatus(null), 4000);
        },
        (error) => {
          console.error("Email send error:", error);
          setStatus("error");
          setLoading(false);
          setTimeout(() => setStatus(null), 4000);
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center 
                 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800
                 px-6 py-16"
    >
      <motion.h2
        className="text-4xl font-bold text-blue-600 mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Get in Touch 📬
      </motion.h2>

      {/* Contact Info */}
      <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl mb-16">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg transition-all"
        >
          <Mail className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold mb-1">Email</h3>
          <p className="text-gray-600 dark:text-gray-300">{email}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg transition-all"
        >
          <Phone className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold mb-1">Phone</h3>
          <p className="text-gray-600 dark:text-gray-300">{phone}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg transition-all"
        >
          <MapPin className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold mb-1">Location</h3>
          <p className="text-gray-600 dark:text-gray-300">{location}</p>
        </motion.div>
      </div>

      {/* Contact Form */}
      <motion.div
        className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <h3 className="text-2xl font-semibold mb-6 text-blue-600">
          Send a Message
        </h3>

        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 
                       bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 
                       bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 
                       bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
          ></textarea>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.05 }}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white 
                       px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all disabled:opacity-70"
          >
            {loading ? (
              <span className="animate-pulse">Sending...</span>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </motion.button>
        </form>

        {/* Feedback Message */}
        <AnimatePresence>
          {status && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className={`absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-lg shadow-md text-white ${
                status === "success" ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {status === "success" ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Message Sent!
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5" />
                  Failed to Send
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
