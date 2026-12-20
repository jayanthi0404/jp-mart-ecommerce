import React, { useState, useEffect } from "react";
import banner from "../assets/banner/banner.png";
import banner1 from "../assets/banner/banner1.png";
import banner2 from "../assets/banner/banner2.png"
const images = [
  banner, banner1, banner2
];

function ImageSlider() {

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        (prevIndex + 1) % images.length
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider">
      <img
        src={images[currentIndex]}
        alt="JP Mart Banner"
      />
    </div>
  );
}

export default ImageSlider;