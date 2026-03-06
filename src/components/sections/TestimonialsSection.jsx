import React, { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../../data/constants";
const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={20}
        className={`${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ));
  };

  return (
    <section className="py-20 px-4" id="Testimonails">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              What our customers
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              are saying
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join thousands of satisfied customers who've upgraded their audio
            experience
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-12 md:mb-16">
          <div className="bg-slate-300 rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl p-6 md:p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-4 right-4 md:top-8 md:right-8 text-blue-100">
              <Quote size={60} className="md:w-20 md:h-20" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center mb-4 md:mb-6">
                {renderStars(testimonials[currentTestimonial].rating)}
                <span className="ml-2 md:ml-3 text-gray-600 font-medium text-sm md:text-base">
                  5.0
                </span>
              </div>

              <blockquote className="text-lg md:text-2xl lg:text-3xl font-light text-gray-800 leading-relaxed mb-6 md:mb-8">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="inline-flex items-center px-3 py-1 md:px-4 md:py-2 rounded-full bg-blue-100 text-blue-700 font-medium mb-6 md:mb-8 text-sm md:text-base">
                {testimonials[currentTestimonial].highlight}
              </div>

              <div className="flex items-center">
                <img
                  src={testimonials[currentTestimonial].avatar}
                  alt={testimonials[currentTestimonial].name}
                  className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover mr-3 md:mr-4"
                />
                <div>
                  <h4 className="font-bold text-lg md:text-xl text-gray-900">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-600 font-medium text-sm md:text-base">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="hidden lg:block absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-16 bg-slate-300 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-blue-100"
          >
            <ChevronLeft size={24} className="text-gray-600" />
          </button>

          <button
            onClick={nextTestimonial}
            className="hidden lg:block absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-16 bg-slate-300 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-blue-100"
          >
            <ChevronRight size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="flex justify-center space-x-2 mb-12 md:mb-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial
                  ? "bg-blue-600 w-6 md:w-8"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-300 mb-1 md:mb-2 hover:text-blue-600 ease-in-out duration-500  ">
              50K+
            </div>
            <div className="text-gray-500 font-medium text-sm md:text-base">
              Happy Customers
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-300 mb-1 md:mb-2 hover:text-blue-600 ease-in-out duration-500">
              4.9★
            </div>
            <div className="text-gray-500 font-medium text-sm md:text-base">
              Average Rating
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-300 mb-1 md:mb-2 hover:text-blue-600 ease-in-out duration-500">
              98%
            </div>
            <div className="text-gray-500 font-medium text-sm md:text-base">
              Would Recommend
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-300 mb-1 md:mb-2 hover:text-blue-600 ease-in-out duration-500">
              2-Year
            </div>
            <div className="text-gray-500 font-medium text-sm md:text-base">
              Warranty
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
