import React, { useState } from "react";
import { Check, Zap, Headphones, Star, Shield } from "lucide-react";
import { pricingPlans } from "../../data/constants";

const PricingSection = () => {
  return (
    <section className="py-20 px-4 bg-[#0A192F]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-6">
            <Zap className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-blue-600 font-medium text-sm tracking-wide">
              CHOOSE YOUR PERFECT FIT
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Premium sound
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              for every budget
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Experience professional-grade audio with our range of premium
            headphones
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? "bg-slate-300 shadow-2xl ring-2 ring-blue-500 transform scale-105"
                  : "bg-slate-300 shadow-xl hover:shadow-2xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 mr-2" />
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center mb-6`}
              >
                <Headphones className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-lg text-gray-500 line-through ml-2">
                    ${plan.originalPrice}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">One-time payment</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-2xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 outline-none text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl"
                    : "bg-gray-900 text-white hover:bg-gray-800"
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 mt-16 pt-16 border-t border-gray-200">
          <div className="flex items-center text-gray-600">
            <Shield className="w-5 h-5 mr-2 text-green-500" />
            <span className="text-sm font-medium">30-Day Money Back</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Zap className="w-5 h-5 mr-2 text-blue-500" />
            <span className="text-sm font-medium">Free Shipping Worldwide</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Star className="w-5 h-5 mr-2 text-yellow-500" />
            <span className="text-sm font-medium">4.9/5 Customer Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
