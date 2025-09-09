import React, { useState } from "react";
import { 
  FaHeart, 
  FaSeedling, 
  FaSun, 
  FaSnowflake, 
  FaLeaf,
  FaChevronDown
} from "react-icons/fa";
import { FaPersonDressBurst, FaChildDress } from "react-icons/fa6";
import SC1 from "../assets/NA1.jpeg";
import SC2 from "../assets/NA2.jpeg";
import SC3 from "../assets/NA3.jpeg";
import SC4 from "../assets/NA4.jpeg";
import SC5 from "../assets/NA5.jpeg";
import SC6 from "../assets/NA6.jpeg";
import "../components/theme.css";

const seasonData = [
  { title: "KHIMAR ABAYA", images: [SC1] },
  { title: "LUXURY ABAYA", images: [SC2] },
  { title: "HIJAB", images: [SC3] },
  { title: "JERSEY SCARVES", images: [SC4] },
  { title: "JALABIAS", images: [SC5] },
  { title: "INNER CAPS", images: [SC6] },
];

const getSeasonIcon = (season) => {
  switch (season) {
    case "KHIMAR ABAYA":
      return <FaSeedling className="text-green-500 text-3xl" />;
    case "LUXURY ABAYA":
      return <FaSun className="text-yellow-500 text-3xl" />;
    case "HIJAB":
      return <FaSnowflake className="text-blue-500 text-3xl" />;
    case "JERSEY SCARVES":
      return <FaLeaf className="text-orange-500 text-3xl" />;
    case "JALABIAS":
      return <FaChildDress className="text-blue-500 text-3xl" />;
    case "INNER CAPS":
      return <FaPersonDressBurst className="text-gray-500 text-3xl" />;
    default:
      return null;
  }
};
const SC = () => {
  const [showMore, setShowMore] = useState(false)

  const displayedSeasons = showMore ? seasonData : seasonData.slice(0,3)
  return (
    <div id="season" className="text-center py-12 bg-gradient-to-br from-pink-100 to-rose-400 min-h-screen relative overflow-hidden z-50">
      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {
          Array.from({length: 20}).map((_, i) => (
              <FaHeart key={i} className="absolute text-red-400 opacity-50 animate-float -z-10" style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 2 + 1}rem`,
                animationDuration: `${Math.random() * 3 + 2}s`,
              }} />
          ))
        }
      </div>
      {/* heading */}
      <h2 className="text-xl sm:text-4xl md:text-4xl text-rose-600 animate-fade-in font-[cursive] font-extrabold mb-12 uppercase tracking-wider">
        <FaHeart className="inline-block text-red-500 mr-2" />
        New Arrivals
         <FaHeart className="inline-block text-red-500 mr-2" />
      </h2>
      {/* Collection Grid */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
        {
         displayedSeasons.map((season, index) => (
            <div key={index} className={`text-center bg-pink-100 p-4 sm:p-6 lg:p-8 rounded-3xl shadow-xl transform hover:scale-105 transition-all duration-300 ${index >= 3 ? "animate-slide-in" : ""}`}>
              <img src={season.images[0]} alt={season.title} className="w-full h-56 sm:h-64 md:h-80 object-cover rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg" />
              {/* Season Title */}
              <div className="flex items-center justify-center mt-4 space-x-2">
                {getSeasonIcon(season.title)}
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase bg-gradient-to-r from-rose-500 via-red-500 to-pink-500 text-transparent bg-clip-text">
                  {season.title}
                </h3>
              </div>
            </div>
         )) 
        }
      </div>
      {/* Center toggle Button */}
      <div className="flex justify-center mt-8">
        <button className="flex items-center justify-center px-8 py-3 bg-rose-500 text-white rounded-full shadow-lg hover:bg-rose-600 transition-all duration-300" onClick={() => setShowMore((prev) => !prev)}>
          <span className="mr-3 text-lg">
            {showMore ? "Show Less" : "Show More"}
          </span>
          <FaChevronDown className={`text-2xl transition-transform duration-300 ${showMore ? "rotate-180 scale-125" : "scale-100"}`} />
        </button>
      </div>
    </div>
  )
}



export default SC