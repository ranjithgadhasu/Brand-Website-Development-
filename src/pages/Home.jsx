import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import AirpodsPurple from "../assets/images/AirpodsPurple.jpeg";
import ImageWatch from "../assets/images/ImageWatch.jpg";
import GamingImg from "../assets/images/GamingImg.webp";
import ImagesHadPhones from "../assets/images/ImagesHadPhones.jpg";
import WearingWatch from "../assets/images/WearingWatch.webp";
import WearGameImg from "../assets/images/WearGameImg.jpg";
import womenListing from "../assets/images/womenListing.jpg";
import DisplayWathes from "../components/hero/DisplayWathes";
import BestSeller from "../components/hero/BestSeller";

const slides = [
  {
    title: "CRUSH YOUR WORKOUTS",
    subtitle: "AeroPods Pro 3",
    desc: "Active Noise Cancellation up to 40dB. engineered for extreme deep bass.",
    fallbackBg: "from-neutral-900 to-purple-950",
    image: AirpodsPurple,
  },
  {
    title: "TIME TO EVOLVE",
    subtitle: "Volt Matrix Watch",
    desc: "1.96-inch AMOLED display with continuous biometrics tracking.",
    fallbackBg: "from-slate-900 to-emerald-950",
    image: ImageWatch,
  },
];

// FIXED: Organized categories with their explicit local image source assets
const categories = [
  {
    name: "Wireless Earbuds",
    image: AirpodsPurple,
  },
  {
    name: "Smartwatches",
    image: ImageWatch,
  },
  {
    name: "Gaming Headphones",
    image: ImagesHadPhones, // Swap with a gaming headphone asset once imported
  },
  {
    name: "Wear Earbuds",
    image: WearGameImg,
  },
  {
    name: "Wear Watchs",
    image: WearingWatch,
  },
  {
    name: "Wear Headphones",
    image: womenListing, // Swap with a gaming headphone asset once imported
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* Hero Carousel Container */}
      <div className="hero-section relative h-[550px] md:h-[650px] w-full overflow-hidden text-white flex items-center">
        {/* Dynamic Background Base Layer */}
        <div
          className={`hero-bg absolute inset-0 bg-gradient-to-br ${slides[currentSlide].fallbackBg} transition-all duration-700 ease-in-out`}
        />
        {/* Ambient Blurred Artwork Glow Behind the Content */}
        <div className="hero-blur absolute inset-0 opacity-20 blur-3xl pointer-events-none transition-all duration-700">
          <img
            src={slides[currentSlide].image}
            alt=""
            className="w-full h-full object-cover scale-110"
          />
        </div>

        <div className="hero-container relative max-w-7xl mx-auto px-6 w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full pt-12 md:pt-0">
          {/* Left Side: Typography Content */}
          <div className="hero-content space-y-4 md:space-y-6 text-center md:text-left order-2 md:order-1 py-4 md:py-0">
            <span className="hero-subtitle inline-block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-white/90">
              {slides[currentSlide].subtitle}
            </span>
            <h1 className="hero-title text-3xl md:text-6xl font-black leading-tight tracking-tight drop-shadow-sm">
              {slides[currentSlide].title}
            </h1>
            <p className="hero-description text-sm md:text-xl text-white/80 max-w-md mx-auto md:mx-0">
              {slides[currentSlide].desc}
            </p>
            <button
              onClick={() => navigate("/products")}
              className="hero-btn bg-white hover:bg-[#ff5722] hover:text-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer transition-transform mx-auto md:mx-0 shadow-lg"
            >
              Shop Now <FiArrowRight />
            </button>
          </div>
          {/* Right Side: Natural Fitting Product Showcase Container */}
          <div className="hero-image-wrapper order-1 md:order-2 flex justify-center items-center h-[260px] md:h-[500px] relative">
            {slides[currentSlide].image && (
              <div className="hero-image-box w-full h-full flex items-center justify-center p-4">
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].subtitle}
                  className="hero-image max-h-[240px] md:max-h-[460px] w-auto object-contain rounded-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)] mix-blend-lighten transition-all duration-500 animate-fade-in"
                />
              </div>
            )}
          </div>
        </div>

        {/* Sliders Controllers */}
        <button
          onClick={() =>
            setCurrentSlide((prev) =>
              prev === 0 ? slides.length - 1 : prev - 1,
            )
          }
          className="hero-prev-btn absolute cursor-pointer left-4 p-3 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full z-20 text-white/80 hover:text-white transition-all"
        >
          <FiChevronLeft size={24} />
        </button>
        <button
          onClick={() =>
            setCurrentSlide((prev) =>
              prev === slides.length - 1 ? 0 : prev + 1,
            )
          }
          className="hero-next-btn absolute cursor-pointer right-4 p-3 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full z-20 text-white/80 hover:text-white transition-all"
        >
          <FiChevronRight size={24} />
        </button>
      </div>

      {/* Categories Banner Grid */}
      <section className="max-w-8xl mx-auto px-4 py-16 font-sans">
        <h2 className="text-2xl md:text-6xl font-black mb-8 text-gray-900 dark:text-white uppercase tracking-tight">
          SHOP BY <span className="text-[#ff5722]">CATEGORIES</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="group relative h-[376px] bg-[#b3d4c5] dark:bg-gray-900 rounded-[2rem] p-8 overflow-hidden cursor-pointer flex flex-col justify-between hover:shadow-lg transition-all duration-300"
              onClick={() => navigate("/products")}
            >
              {/* Top Area: Text content placed completely above the image */}
              <div className="z-10 pointer-events-none">
                <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-none mb-2">
                  {cat.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-bold text-base flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                  Explore Items <span className="text-xl">&rarr;</span>
                </p>
              </div>

              {/* Bottom Right Area: Sized frame bounding box */}
              <div className="absolute right-4 bottom-4 w-80 h-60 z-0 flex items-center justify-center overflow-hidden rounded-2xl bg-white/20 dark:bg-white/5 backdrop-blur-sm p-2 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain mix-blend-darken dark:mix-blend-lighten drop-shadow-md"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      <DisplayWathes />
      <BestSeller />
    </div>
  );
};

export default Home;
