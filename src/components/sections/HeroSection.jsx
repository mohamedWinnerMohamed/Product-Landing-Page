import React from "react";
import SplitText from "../ui/SplitText";
import { Parallax } from "react-scroll-parallax";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0A192F] overflow-hidden px-6 md:px-20 pt-28"
    >
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
          WaveSound Pro
        </h1>

        <SplitText
          text="Premium wireless headphones with crystal-clear audio, immersive bass, and long-lasting comfort."
          className="text-base md:text-xl text-slate-300 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
          delay={60}
          duration={0.5}
          ease="power3.out"
          from={{ opacity: 0, y: 20 }}
          to={{ opacity: 1, y: 0 }}
          onComplete={() => console.log("Description animated!")}
        />
      </div>

      <div className="relative flex justify-center items-center w-full max-w-5xl">
        <Parallax speed={-15}>
          <img
            src="/3wh1000xm5-black.webp"
            alt="Headphones"
            className="w-[100px] sm:w-[300px] md:w-[500px] lg:w-[700px] drop-shadow-2xl"
          />
        </Parallax>

        <div className="absolute flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg transition transform hover:-translate-y-0.5">
            Learn More
          </button>
          <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-xl shadow-lg transition transform hover:-translate-y-0.5">
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
