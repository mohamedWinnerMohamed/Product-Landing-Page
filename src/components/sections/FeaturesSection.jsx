import React from "react";

const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="py-20 px-8 md:px-20 bg-gradient-to-b from-slate-900/90 to-slate-800/70"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent mb-6">
          Powerful Features
        </h2>
        <p className="text-slate-300/90 text-lg md:text-xl max-w-2xl mx-auto mb-16">
          Enjoy crystal-clear sound, wireless freedom, and all-day comfort —
          designed for music lovers and creators alike.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 shadow-lg hover:shadow-fuchsia-900/20 transition">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-semibold mb-2 text-blue-600">
              High-Quality Sound
            </h3>
            <p className="text-slate-400">
              Immerse yourself in crystal-clear audio with deep bass and sharp
              highs.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 shadow-lg hover:shadow-fuchsia-900/20 transition">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2 text-blue-600">
              Long Battery Life
            </h3>
            <p className="text-slate-400">
              Stay powered up all day with extended battery life and fast
              charging.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 shadow-lg hover:shadow-fuchsia-900/20 transition">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-semibold mb-2 text-blue-600">
              Comfortable Design
            </h3>
            <p className="text-slate-400">
              Ergonomic, lightweight, and designed for all-day wear without
              fatigue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
