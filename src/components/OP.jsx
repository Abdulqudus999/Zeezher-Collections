import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import OP1 from "../assets/OP01.jpeg";
import OP2 from "../assets/OP02.jpg";
import OP3 from "../assets/OP03.jpg";
import B1 from "../assets/B01.jpg";
import B2 from "../assets/B02.jpg";
import B3 from "../assets/B03.jpg";
import D1 from "../assets/D01.jpg";
import D2 from "../assets/D02.jpg";
import D3 from "../assets/D03.jpg";
import S1 from "../assets/S01.jpg";
import S2 from "../assets/S02.jpg";
import S3 from "../assets/S03.jpg";
import K1 from "../assets/K01.jpg";
import K2 from "../assets/K02.jpg";
import K3 from "../assets/K03.jpg";
import O1 from "../assets/H01.jpg";
import O2 from "../assets/H02.jpg";
import O3 from "../assets/H03.jpg";

import "../components/theme.css";

const categories = ["Linen Abaya", "Layered Abaya", "Opened Abaya", "Closed Abaya", "Kimono Abaya", "Jersey Hijab"];
const products = {
  "Linen Abaya": [
    { name: "Linen Blue Abaya", price: "#80,000", img: OP1 },
    { name: "Linen Stylish Abaya", price: "#75,000", img: OP2 },
    { name: "Linen Graceful Abaya", price: "#60,000", img: OP3 },
  ],
  "Layered Abaya": [
    { name: "3 layered Chiffon Event Abaya 2025", price: "#150.000", img: B1 },
    { name: " Dual Layer Abaya", price: "#200,000", img: B2 },
    { name: "Unique 3 layer Abaya", price: "$250,000", img: B3 },
  ],
  "Opened Abaya": [
    { name: "Graceful Opened Abaya", price: "#300,000", img: D1 },
    { name: "Modest Opened Abaya", price: "#250.000", img: D2 },
    { name: "Front Open Abaya with Embroidery", price: "#150.000", img: D3 },
  ],
  "Closed Abaya": [
    { name: "Luxury Mariyah Bejewelled Closed Abaya in black", price: "#150,000", img: S1 },
    { name: "New modest Closed Abaya 2025", price: "#80,000", img: S2 },
    { name: "Egypt Closed Abaya 2024", price: "#100,000", img: S3 },
  ],
  "Kimono Abaya": [
    { name: "Two-Toned Reversible Kimono Abaya", price: "#180,000", img: K1 },
    { name: "Dubai Kimono Abaya Latest 2022", price: "#220,000", img: K2 },
    { name: "Egyptian Kimono Abaya 2023", price: "#180,000", img: K3 },
  ],
  "Jersey Hijab": [
    { name: "Instant Jersey Hijabs", price: "#8,000", img: O1 },
    { name: "Beautiful Jersey Hijabs", price: "#7,000", img: O2 },
    { name: "Latest Hijabs 2024", price: "#5,000", img: O3 },
  ],
};
 
const OP = () => {
  const [activeTab, setActiveTab] = useState("Linen Abaya");
  // Display all products by default
  const [visibleProducts] = useState(
    categories.reduce(
      (acc, category) => ({
        ...acc,
        [category]: products[category].length,
      }),
      {}
    )
  );
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const floatingHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}rem`,
      duration: `${Math.random() * 3 + 2}s`,
    }));
    setHearts(floatingHearts);
  }, []);

  return (
    <div id="products" className="min-h-screen bg-gradient-to-b from-pink-100 to-rose-400 relative overflow-hidden py-12 px-4 z-50">
      {/* Floating Hearts */}

      {
        hearts.map((heart)=> (
          <FaHeart key={heart.id} className="absolute text-red-400 opacity-50 animate-float -z-10" style={{
            top: heart.top,
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
          }} />
        ))
      }

      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-5xl md:text-4xl uppercase tracking-wide text-rose-700 font-extrabold font-[cursive] animate-fade-in text-center mb-10">
          <FaHeart className="inline-block text-red-500 mr-2" />
          Our Products
          <FaHeart className="inline-block text-red-500 ml-2" />
        </h2>
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 border-b pb-4">
          {
            categories.map((category) => (
              <button className={`px-4 sm:px-6 text-base py-2 sm:text-lg font-semibold transition border-b-4 ${activeTab === category ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"}`}
              onClick={() => setActiveTab(category)} key={category}
              >
                {category}
              </button>
            ))
          }
        </div>
        {/* Product Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {
            products[activeTab].map((product, index) => (
              <div key={index} className="bg-pink-200 rounded-2xl overflow-hidden transform transition-all animate-fade-in-up border-4 border-rose-300 p-4 shadow-md hover:shadow-xl">
                <img src={product.img} alt={product.name} className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-t-2xl transition-opacity duration-700 hover:opacity-90" />
                <div className="text-center mt-4">
                  <h3 className="text-xl sm:text-2xl md:text-2xl font-bold text-gray-700">
                    {product.name}
                  </h3>
                  <p className="text-lg text-rose-600 font-semibold">
                    {product.price}
                  </p>
                  <button className="mt-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 sm:px-6 py-2 rounded-full hover:scale-105 transition shadow-lg">Add to cart</button>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default OP