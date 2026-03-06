import React, { useState, useEffect } from "react";

const Carousel = ({
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = true,
  round = false,
}) => {
  const slides = [
    { id: 1, img: "/3wh1000xm5-black.webp" },
    { id: 2, img: "/wh-1000xm5-blue.webp" },
    { id: 3, img: "/3wh1000xm5-pink.webp" },
  ];

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoplay || paused) return;
    const interval = setInterval(() => {
      setCurrent((prev) =>
        loop
          ? (prev + 1) % slides.length
          : Math.min(prev + 1, slides.length - 1),
      );
    }, autoplayDelay);
    return () => clearInterval(interval);
  }, [autoplay, autoplayDelay, paused, loop, slides.length]);

  return (
    <div
      className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden flex"
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className="absolute top-0 left-0 w-full h-full flex items-center justify-center transition-transform duration-700"
          style={{
            transform: `translateX(${(index - current) * 100}%)`,
            borderRadius: round ? "50%" : "0px",
          }}
        >
          <img
            src={slide.img}
            alt={`Slide ${slide.id}`}
            className="object-contain w-[700px] "
          />
        </div>
      ))}

      <button
        onClick={() =>
          setCurrent((prev) =>
            prev === 0 ? (loop ? slides.length - 1 : 0) : prev - 1,
          )
        }
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition"
      ></button>
      <button
        onClick={() =>
          setCurrent((prev) =>
            prev === slides.length - 1 ? (loop ? 0 : prev) : prev + 1,
          )
        }
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition"
      ></button>

      <div className="absolute bottom-5 w-full flex justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition ${
              current === idx ? "bg-white" : "bg-white/40"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
