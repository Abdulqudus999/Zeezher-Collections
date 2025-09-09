import React, { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaHeart,
  FaTshirt,
  FaCrown,
  FaLeaf,
  FaGift,
  FaFire,
} from "react-icons/fa";
import NPC1 from "../assets/NPC1.jpg";
import NPC2 from "../assets/NPC2.jpg";
import NPC3 from "../assets/NPC3.jpg";
import NPC4 from "../assets/NPC4.jpg";
import NPC5 from "../assets/NPC5.jpg";
import NPC6 from "../assets/NPC6.jpg";
import "../components/theme.css";

const collections = [
  {
    title: "Modest Dubai Series",
    image: NPC1,
    icon: <FaTshirt className="text-pink-400 text-xl" />,
  },
  {
    title: "Elegant Nikkah Outfits",
    image: NPC2,
    icon: <FaHeart className="text-red-500 text-xl" />,
  },
  {
    title: "Royal Nikkah Editions",
    image: NPC3,
    icon: <FaCrown className="text-yellow-400 text-xl" />,
  },
  {
    title: "Floral Love Collections",
    image: NPC4,
    icon: <FaLeaf className="text-green-400 text-xl" />,
  },
  {
    title: "Sweetheart Dresses",
    image: NPC5,
    icon: <FaGift className="text-pink-500 text-xl" />,
  },
  {
    title: "Hot Picks for Lovers",
    image: NPC6,
    icon: <FaFire className="text-red-500 text-xl" />,
  },
];


const NPC = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {

    const handleScroll = () => {
      const element = document.getElementById("ofc-section");

    if (element){
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        setShow(true);
      }
    }
   
    }
     window.addEventListener("scroll", handleScroll);
     return () => window.removeEventListener("scroll", handleScroll);
    
  }, [])
  return (
    <div id="collections" className="relative bg-gradient-to-br from-pink-100 to-rose-400 overflow-hidden">
      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {
                      Array.from({length: 20}).map((_, i) => (
                          <FaHeart key={i} className="absolute text-red-400 opacity-50 animate-float" style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            fontSize: `${Math.random() * 2 + 1}rem`,
                            animationDuration: `${Math.random() * 5 + 3}s`,
                            animationDelay: `${Math.random() * 2}s`,
                          }} />
                      ))
                    }
      </div>
      <div id="ofc-section" className={`relative py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px8 max-w-7xl mx-auto transition-opacity duration-1000 ${show ? 'opacity-100' : 'opacity-0'}`}>
        <h2 className="text-2xl sm:text-xl md:text-4xl uppercase animate-fade-in font-[cursive] tracking-wide font-bold text-center text-red-600 mb-6 sm:md-10">
          <FaHeart className="text-red-500 inline-block mr-2" />
          Nikkah Preparation Collections
          <FaHeart className="text-red-500 inline-block ml-2" />
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {
            collections.map((item, index)=> (
                <div key={index} className={`relative rounded-xl shadow-lg overflow-hidden transform transition-all duration-700 ${show ? 'translate-y-0 opacity-100': 'translate-y-10 opacity-0' }`} style={{
                  transitionDelay: `${index * 100}ms`
                }}>
                  <img src={item.image} alt={item.title} className={`w-full object-cover transition-transform duration-700 ease-in-out ${show ? 'scale-100' : 'scale-90'} h-64 sm:h-80 md:h-96`} />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90">
                    <div className="absolute bottom-4 left-4 right-4 text-white flex justify-between items-center gap-2 cursor-pointer">
                      <div className="flex items-center gap-2">
                        {item.icon}
                        <span className="text-sm sm:text-lg font-semibold tracking-wide truncate">
                          {item.title}
                        </span>
                      </div>
                      <FaArrowRight className="text-white text-lg sm:text-xl" />
                    </div>
                  </div>
                </div>
            ))
          }
        </div>

      </div>
    </div>
  )
}

export default NPC
