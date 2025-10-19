import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSwipeable } from "react-swipeable";
import "./LottieBanner.css";

const shoeImages = [
  "/models/Image/shoe1.png",
  "/models/Image/shoe2.png",
  "/models/Image/shoe3.jpg",
  "/models/Image/shoe4.png",
  "/models/Image/shoe5.png",
  "/models/Image/shoe6.png",
  "/models/Image/shoe7.png",
  "/models/Image/shoe8.png",
];

const LottieBanner = () => {
  const [current, setCurrent] = useState(0);

  const handleNext = () => setCurrent((prev) => (prev + 1) % shoeImages.length);
  const handlePrev = () =>
    setCurrent((prev) => (prev - 1 + shoeImages.length) % shoeImages.length);

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleNext(),
    onSwipedRight: () => handlePrev(),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  });

  return (
    <section className="lottie-banner">
      <motion.div
        className="banner-text"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2>Step Up Your Style</h2>
        <p>Discover our latest shoe collection with unmatched comfort & design.</p>
        <button>Shop Collection</button>
      </motion.div>

      <div className="banner-lottie" {...swipeHandlers}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={shoeImages[current]}
            alt={`shoe ${current + 1}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="shoe-img"
          />
        </AnimatePresence>
      </div>
    </section>
  );
};

export default LottieBanner;
