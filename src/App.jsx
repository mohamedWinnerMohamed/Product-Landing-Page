import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import { ParallaxProvider } from "react-scroll-parallax";
import "@fontsource/poppins/700.css";

const App = () => {
  return (
    <div className="min-h-screen bg-[#0A192F] text-white">
      <ParallaxProvider>
        <BrowserRouter basename="/">
          <Navbar />


          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </ParallaxProvider>
    </div>
  );
};

export default App;
