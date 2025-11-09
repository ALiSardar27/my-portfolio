import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const sections = ["home", "about", "projects", "contact"];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-md 
                 shadow-md z-50 flex justify-between items-center px-10 py-4"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <motion.h1
        className="text-2xl font-bold text-blue-600"
        whileHover={{ scale: 1.1 }}
      >
        Sardar<span className="text-gray-800 dark:text-gray-200">Ali</span>
      </motion.h1>

      <ul className="flex gap-8 text-gray-700 dark:text-gray-300 font-medium">
        {sections.map((section, i) => (
          <motion.li
            key={i}
            className="cursor-pointer hover:text-blue-600 capitalize"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              document
                .getElementById(section)
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {section}
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
