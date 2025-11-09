import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react"; // make sure lucide-react is installed
import mypic from "../assets/mypic.png";

export default function Hero() {
  const email = "sardar.codes@gmail.com"; // ✏️ change to your real email
  const githubUrl = "https://github.com/ALiSardar27"; // ✏️ add your GitHub
  const linkedinUrl = "https://www.linkedin.com/in/sardar-ali-0a2909367/"; // ✏️ add your LinkedIn

  // Function to open Gmail (if user uses Gmail)
  const handleEmailClick = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
    const mailtoUrl = `mailto:${email}`;
    // Try Gmail, if blocked fallback to mailto
    window.open(gmailUrl, "_blank") || window.location.assign(mailtoUrl);
  };

  return (
    <section
      id="hero"
      className="h-screen flex flex-col items-center justify-center text-center 
                 bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 px-4"
    >
      {/* Profile Image */}
      <motion.img
        src={mypic}
        alt="Sardar Ali"
        className="w-40 h-40 rounded-full shadow-lg mb-6 object-cover border-4 border-blue-500"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-6xl font-bold mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        Hi, I’m <span className="text-blue-600">Sardar Ali</span> 👋
      </motion.h1>

      {/* Description */}
      <motion.p
        className="text-lg text-gray-700 dark:text-gray-300 max-w-xl mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        I’m a passionate developer building modern, accessible, and scalable web
        & mobile applications. I love solving problems, creating smooth UI
        experiences, and learning cutting-edge technologies.
      </motion.p>

      {/* Email Button */}
      <motion.button
        onClick={handleEmailClick}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 
                   transition-all duration-300 shadow-md hover:scale-105 flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Mail className="w-5 h-5" />
        Send Email
      </motion.button>

      {/* Social Icons */}
      <motion.div
        className="flex gap-6 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        {/* GitHub */}
        <motion.a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-all"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Github className="w-7 h-7" />
        </motion.a>

        {/* LinkedIn */}
        <motion.a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-all"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Linkedin className="w-7 h-7" />
        </motion.a>
      </motion.div>
    </section>
  );
}
