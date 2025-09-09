import React from "react";
import { FaStar, FaHeart } from "react-icons/fa";
import WTS1 from "../assets/WTS1.jpg";
import WTS2 from "../assets/WTS2.jpg";
import WTS3 from "../assets/WTS3.jpg";
import "../components/theme.css";

const testimonials = [
  {
    image: WTS1,
    title: "Gold chiffon scarves",
    rating: 5,
    name: "Mariam",
    review:
      "I like the scarf . The fit is perfect for me. The material is so comfortable that it can be used anywhere.",
  },
  {
    image: WTS2,
    title: "Dual layered Abaya",
    rating: 5,
    name: "Ruqoyah",
    review:
      "I like material. I bought this Abaya because the design is very pretty and comfortable to wear casually.",
  },
  {
    image: WTS3,
    title: "Emirate Jersey Hijab",
    rating: 5,
    name: "A'isha",
    review:
      "This hijab is very pretty and nice. The color is cute too. At first, I bought it as a present for my friend.",
  },
];


const WTS = () => {
  return (
    <div id="testimonials" className="relative py-16 bg-linear-to-b from-pink-100 to-rose-400 text-gray-900 overflow-hidden">
      {/* Floating Hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      {
                        Array.from({length: 20}).map((_, i) => (
                            <FaHeart key={i} className="absolute text-red-400 opacity-50 animate-float" style={{
                              top: `${Math.random() * 100}%`,
                              left: `${Math.random() * 100}%`,
                              fontSize: `${Math.random() * 2 + 1}rem`,
                              animationDuration: `${Math.random() * 3 + 2}s`,
                            }} />
                        ))
                      }
        </div>

        <h2 className="text-2xl sm:text-5xl md:text-4xl text-center font-extrabold uppercase text-rose-700 mb-12 animate-fade-in font-[cursive] tracking-wide">
          <FaHeart className="inline-block text-red-500 mr-2"/>
          What Our Clients say about Us
          <FaHeart className="inline-block text-red-500 ml-2"/>
        </h2>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {
              testimonials.map((item, index) => (
                <div key={index} className="bg-pink-200 shadow-2xl rounded-2xl p-6 transition-all hover:shadow-rose-500 hover:ring-2 hover:ring-rose-300 hover:scale-105 transform duration-300 border border-rose-200">
                  <div className="w-full h-48 sm:h-56 lg:h-60 overflow-hidden rounded-lg">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover object-top rounded-lg shadow-md transition-all duration-500" />
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-2xl font-bold text-rose-700 mt-4">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-400 mt-2">
                    {
                      Array(item.rating).fill().map((_, i)=> {
                        <FaStar key={i} className="animate-pulse" />
                      })
                    }
                  </div>
                  <p className="text-gray-600 italic mt-2">
                    - {item.name} -
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
                    {item.review}
                  </p>
                </div>
              ))
            }
          </div>
        </div>
    </div>
  )
}

export default WTS
