import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  return (
      <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
        <motion.section
            className="flex flex-col items-center justify-center text-center py-24 px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Be <span className="text-[#ffa600]">Productive</span>
          </h1>
          <p className="text-gray-300 max-w-lg mb-8">
            Organize your workspaces, collaborate effortlessly, and stay productive.
          </p>
          <motion.a
              href="https://play.google.com/store/apps/details?id=your.app.id"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffa600] text-black px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
          >
            Download on Play Store
          </motion.a>
        </motion.section>
        <section className="py-16 px-6 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-12">✨ Key Features</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {/* Productive Space Card */}
            <motion.div
                className="bg-[#1a1a1a] p-6 rounded-2xl hover:bg-[#222] transition cursor-pointer"
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-[#ffa600] mb-4">📝 Productive Space</h3>
              <p className="text-gray-300 mb-4">
                Manage all your personal productivity in one place.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-[#ffa600]">•</span> Create & manage Notes
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#ffa600]">•</span> Track & organize Todos
                </li>
              </ul>
            </motion.div>
            <motion.div
                className="bg-[#1a1a1a] p-6 rounded-2xl hover:bg-[#222] transition cursor-pointer"
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-[#ffa600] mb-4">🏢 Workspace</h3>
              <p className="text-gray-300 mb-4">
                Collaborate with your team easily and stay synced.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-[#ffa600]">•</span> Channels for focused discussions
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#ffa600]">•</span> Real-time Chat via workspace link
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#ffa600]">•</span> Quick Notes/Todos inside channels
                </li>
              </ul>
            </motion.div>
          </div>
        </section>
        <footer className="py-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Be Productive. All rights reserved.
        </footer>
      </div>
  );
}
