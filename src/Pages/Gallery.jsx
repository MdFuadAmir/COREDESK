import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const galleryData = {
  Class: [
    "https://source.unsplash.com/400x300/?classroom",
    "https://source.unsplash.com/400x300/?students,study",
  ],
  Events: [
    "https://source.unsplash.com/400x300/?seminar",
    "https://source.unsplash.com/400x300/?education,event",
  ],
  Campus: [
    "https://source.unsplash.com/400x300/?school",
    "https://source.unsplash.com/400x300/?campus",
  ],
  Students: [
    "https://source.unsplash.com/400x300/?students",
    "https://source.unsplash.com/400x300/?group,study",
  ],
  Teachers: [
    "https://source.unsplash.com/400x300/?teacher",
    "https://source.unsplash.com/400x300/?teaching",
  ],
};

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div className="min-h-screen bg-slate-200 dark:bg-gray-900 text-slate-800 dark:text-slate-300 px-6 py-24">

      {/* 🌊 Header */}
      <h1 className="text-4xl font-bold text-center mb-12">
        Our <span className="text-teal-500">Gallery</span>
      </h1>

      <AnimatePresence mode="wait">

        {/* 🧱 CATEGORY VIEW */}
        {!activeCategory && (
          <motion.div
            key="categories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {Object.keys(galleryData).map((category, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveCategory(category)}
                className="cursor-pointer rounded-2xl p-10 text-center
                bg-slate-300/60 dark:bg-gray-800/60
                border border-slate-300 dark:border-gray-700 shadow-lg"
              >
                <h2 className="text-xl font-semibold text-teal-500">
                  {category}
                </h2>
                <p className="text-sm mt-2 text-slate-600 dark:text-gray-400">
                  View all {category} photos
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* 🖼 IMAGE VIEW */}
        {activeCategory && (
          <motion.div
            key="images"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Back Button */}
            <button
              onClick={() => setActiveCategory(null)}
              className="mb-6 text-teal-600"
            >
              ← Back
            </button>

            <h2 className="text-2xl font-semibold mb-6 text-center">
              {activeCategory} Gallery
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {galleryData[activeCategory].map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden
                  bg-slate-300/60 dark:bg-gray-800/60
                  border border-slate-300 dark:border-gray-700 shadow-lg"
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-52 object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};

export default Gallery;