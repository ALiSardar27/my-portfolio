import React from "react";
import { motion } from "framer-motion";
import { Download, Code2, Sparkles, Brain } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b 
                 from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 px-6 py-16"
    >
      <motion.h2
        className="text-4xl font-bold text-blue-600 mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        About Me 👨‍💻
      </motion.h2>

      <div className="max-w-5xl grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            Hi, I'm <span className="text-blue-600">Sardar Ali</span> 👋
          </h3>

          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            I'm a passionate <strong>Computer Science student</strong> and
            developer with experience in building elegant, efficient, and
            scalable digital solutions. I love turning ideas into interactive
            and user-friendly applications — from web apps using{" "}
            <strong>React</strong> and <strong>Tailwind</strong> to mobile apps
            using <strong>Kotlin</strong> and <strong>Flutter</strong>.
          </p>

          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            I’ve built projects like <strong>BillTrack Dashboard</strong> and
            breakdown assistance systems using <strong>Firebase</strong>, and{" "}
            <strong>Flutter</strong>. I love solving problems, exploring UI/UX
            design, and always learning new technologies to stay ahead.
          </p>

          <motion.a
            href="/SardarAliResume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Right Side: Skills Section */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-6"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {[
            { icon: <Code2 />, name: "HTML" },
            { icon: <Code2 />, name: "CSS" },
            { icon: <Code2 />, name: "Tailwind CSS" },
            { icon: <Code2 />, name: "React.js" },
            { icon: <Code2 />, name: "Firebase" },
            { icon: <Code2 />, name: "JavaScript" },
            { icon: <Code2 />, name: "Flutter" },
            { icon: <Brain />, name: "Machine Learning" },
            { icon: <Sparkles />, name: "UI/UX" },
          ].map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, rotate: 2 }}
              className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md cursor-pointer transition-all"
            >
              <div className="text-blue-600 mb-2">{skill.icon}</div>
              <p className="font-medium text-gray-700 dark:text-gray-200">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
