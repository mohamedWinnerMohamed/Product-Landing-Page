import React from "react";
import Carousel from "../ui/Carousel";

const ShowcaseSection = () => {
  return (
    <section
      id="showcase"
      className="min-h-screen flex flex-col items-center justify-center px-4"
    >
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-6 tracking-tight leading-[1.1]">
        <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent drop-shadow-lg">
          Choose your sound
        </span>
        <br />
        <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
          in style
        </span>
      </h1>

      <p className="text-lg md:text-xl text-blue-100/90 text-center mb-12 max-w-2xl leading-relaxed font-light tracking-wide">
        <span className="text-cyan-200 font-medium">5 bold colors</span>, one
        premium headphone — crafted for
        <span className="text-white font-medium">
          {" "}
          comfort and superior sound
        </span>
        .
      </p>

      <Carousel
        baseWidth={300}
        autoplay={true}
        autoplayDelay={3000}
        pauseOnHover={true}
        loop={true}
        round={false}
      />
    </section>
  );
};

export default ShowcaseSection;
