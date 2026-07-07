import React from "react";
import {
  FiSliders,
  FiActivity,
  FiZap,
  FiShield,
  FiBattery,
  FiAward,
  FiUser,
  FiTarget,
  FiTrendingUp,
  FiGlobe,
  FiMapPin,
} from "react-icons/fi";

const About = () => {
  return (
    <div className="max-w-8xl mx-auto px-4 py-16 space-y-28 bg-white dark:bg-neutral-950">
      {/* 1. Hero Block Headline */}
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="text-xl uppercase font-black tracking-widest text-[#ff5722]">
          Who We Are
        </span>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight uppercase text-gray-900 dark:text-white">
          We Are The Future Of <span className="text-[#ff5722]">Sound</span>
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
          Founded with the goal of providing affordable luxury audio and smart
          peripherals, VOLT designs high-performance items for creators,
          athletes, and modern digital consumers.
        </p>
      </div>

      {/* 2. Stat Counter Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <h3 className="text-4xl font-black text-gray-900 dark:text-white">
            2M+
          </h3>
          <p className="text-xs mt-2 text-gray-400 uppercase tracking-wider font-bold">
            Devices Active
          </p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <h3 className="text-4xl font-black text-[#ff5722]">4.5★</h3>
          <p className="text-xs mt-2 text-gray-400 uppercase tracking-wider font-bold">
            User Rating
          </p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <h3 className="text-4xl font-black text-gray-900 dark:text-white">
            24/7
          </h3>
          <p className="text-xs mt-2 text-gray-400 uppercase tracking-wider font-bold">
            Customer Care
          </p>
        </div>
      </div>

      {/* 3. Deep-Dive Design Philosophy Section */}
      <div className="about-philosophy grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-gray-50 dark:bg-gray-900/40 rounded-3xl p-8 md:p-12 border border-gray-100 dark:border-gray-900">
        <div className="about-philosophy-content space-y-4">
          <span className="about-philosophy-subtitle text-xl uppercase font-black tracking-widest text-[#ff5722]">
            Our Philosophy
          </span>
          <h2 className="about-philosophy-title text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
            Acoustic Engineering Meets Daily Ergonomics
          </h2>
          <p className="about-philosophy-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
            At VOLT, we believe that premium hardware shouldn't carry an
            exclusive price tag. Every curve, driver setup, and custom chipset
            configuration is tailored over months of testing to balance pure,
            rich acoustic bass reproduction with zero fatigue over long wear
            hours.
          </p>
          <p className="about-philosophy-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
            Whether you are unlocking intense creative sessions, training on the
            track, or tuning into an afternoon virtual workspace, our wearables
            adjust dynamically to your environment.
          </p>
        </div>
        <div className="quality-card bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
          <h4 className="quality-card-title text-3xl font-bold text-gray-900 dark:text-white">
            The Quality Benchmark
          </h4>
          <div className="quality-card-list space-y-3 text-xl text-gray-500 dark:text-gray-400">
            <p className="quality-card-item flex items-start gap-2">
              <span className="quality-card-icon">⏱️</span>{" "}
              <strong className="quality-card-label text-gray-700 dark:text-gray-300">
                400+ Hours:
              </strong>{" "}
              <span className="quality-card-text">
                Dedicated soundstage tuning per device line.
              </span>
            </p>
            <p className="quality-card-item flex  flex items-start gap-2">
              <span className="quality-card-icon">🛡️</span>{" "}
              <strong className="quality-card-label text-gray-700 dark:text-gray-300">
                IPX7 Ratings:
              </strong>{" "}
              <span className="quality-card-text">
                Standardized structural waterproofing across earbuds.
              </span>
            </p>
            <p className="quality-card-item  flex items-start gap-2">
              <span className="quality-card-icon">⚡</span>
              <strong className="quality-card-label text-gray-700 dark:text-gray-300">
                HyperCharge:
              </strong>{" "}
              <span className="quality-card-text">
                10-minute hookups yield up to 3 operational hours.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* 4. Product Ecosystem Catalog Profile */}
      <div className="ecosystem-section space-y-10">
        <div className="ecosystem-header text-center">
          <span className="ecosystem-subtitle text-xl uppercase font-black tracking-widest text-[#ff5722]">
            Ecosystem Profile
          </span>
          <h2 className="ecosystem-title text-3xl md:text-4xl font-black mt-1 text-gray-900 dark:text-white">
            Engineered Hardware Lineup
          </h2>
        </div>

        <div className="ecosystem-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="ecosystem-card p-8 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-900 flex flex-col justify-between hover:border-neutral-200 dark:hover:border-neutral-700 transition-colors">
            <div>
              <div className="ecosystem-icon  w-12 h-12 bg-black text-white dark:bg-white dark:text-black rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <FiZap size={22} />
              </div>
              <h3 className="ecosystem-card-title text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Premium Audio Gears
              </h3>
              <p className="ecosystem-card-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
                From deep-bass true wireless earbuds to heavy studio headphones,
                our sound units deploy signature composite drivers tailored to
                balance precision tracks.
              </p>
            </div>
            <span className="ecosystem-card-label text-xl text-[#ff5722] font-black uppercase tracking-wider mt-6 block">
              Volt Budz & Rockerz
            </span>
          </div>

          <div className="p-8 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-900 flex flex-col justify-between hover:border-neutral-200 dark:hover:border-neutral-700 transition-colors">
            <div>
              <div className="ecosystem-icon w-12 h-12 bg-black text-white dark:bg-white dark:text-black rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <FiActivity size={22} />
              </div>
              <h3 className="ecosystem-card-title text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Smart Wearables
              </h3>
              <p className="ecosystem-card-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
                Matrix smartwatches and fitness trackers optimized with
                high-grade biographical sensors, persistent display
                capabilities, and extended runtime batteries.
              </p>
            </div>
            <span className="ecosystem-card-label text-xl text-[#ff5722] font-black uppercase tracking-wider mt-6 block">
              Matrix Pro Series
            </span>
          </div>

          <div className="ecosystem-card p-8 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-900 flex flex-col justify-between hover:border-neutral-200 dark:hover:border-neutral-700 transition-colors">
            <div>
              <div className="w-12 h-12 bg-black text-white dark:bg-white dark:text-black rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <FiSliders size={22} />
              </div>
              <h3 className="ecosystem-card-title text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Next-Gen Peripherals
              </h3>
              <p className="ecosystem-card-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
                Smart glasses and ambient control rigs introducing seamless,
                low-latency Bluetooth connectivity pipelines designed to mesh
                with modern digital lifestyles.
              </p>
            </div>
            <span className="ecosystem-card-label text-xl text-[#ff5722] font-black uppercase tracking-wider mt-6 block">
              Fire-Lens Series
            </span>
          </div>
        </div>
      </div>

      {/* 5. Brand Milestones / Timeline */}
      <div className="journey-section space-y-10">
        <div className="journey-header text-center">
          <span className="journey-subtitle text-2xl uppercase font-black tracking-widest text-[#ff5722]">
            Our Progress
          </span>
          <h2 className="journey-title text-3xl md:text-4xl font-black mt-1 text-gray-900 dark:text-white">
            The Operational Journey
          </h2>
        </div>

        <div className="journey-grid grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="journey-card p-6 bg-gray-50 dark:bg-gray-900/30 border border-gray-100 dark:border-gray-900 rounded-2xl space-y-3">
            <div className="journey-card-header flex items-center gap-3 text-[#ff5722]">
              <FiTarget size={20} className="journey-card-icon" />
              <span className="journey-phase text-xl font-black tracking-wider">
                Phase 01 — Genesis
              </span>
            </div>
            <h4 className="journey-card-title text-lg font-bold text-gray-900 dark:text-white">
              Acoustic Laboratories
            </h4>
            <p className="journey-card-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
              Launched in a small audio research workshop with a simple roadmap:
              engineer custom structural driver sets without inflating consumer
              costs.
            </p>
          </div>

          <div className="journey-card p-6 bg-gray-50 dark:bg-gray-900/30 border border-gray-100 dark:border-gray-900 rounded-2xl space-y-3">
            <div className="journey-card-header flex items-center gap-3 text-[#ff5722]">
              <FiTrendingUp className="journey-card-icon" size={20} />
              <span className="journey-phase text-xl font-black tracking-wider">
                Phase 02 — Scale
              </span>
            </div>
            <h4 className="journey-card-title text-xl font-bold text-gray-900 dark:text-white">
              Ecosystem Integration
            </h4>
            <p className="journey-card-text text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
              Unveiled the original Matrix Wearables line. Scaled assembly
              channels across top-tier factories to ship over 1 million devices
              globally.
            </p>
          </div>

          <div className="journey-card p-6 bg-gray-50 dark:bg-gray-900/30 border border-gray-100 dark:border-gray-900 rounded-2xl space-y-3">
            <div className="journey-card-header flex items-center gap-3 text-[#ff5722]">
              <FiAward size={20} />
              <span className="journey-phase text-xl font-black tracking-wider">
                Phase 03 — Present
              </span>
            </div>
            <h4 className="journey-card-title text-xl font-bold text-gray-900 dark:text-white">
              Global Distribution Hubs
            </h4>
            <p className="journey-card-text  text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
              Refining low-latency Bluetooth connectivity matrices, adaptive
              noise reduction models, and immediate localized supply paths.
            </p>
          </div>
        </div>
      </div>
      {/* 6. Leadership / Core Team Section */}
      <div className="space-y-10">
        <div className="text-center">
          <span className="text-xl uppercase font-black tracking-widest text-[#ff5722]">
            Behind The Innovation
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-1 text-gray-900 dark:text-white">
            Meet Our Pioneers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 rounded-2xl text-center space-y-3 shadow-sm">
            <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto text-gray-600 dark:text-gray-400">
              <FiUser size={28} />
            </div>
            <div>
              <h4 className="font-bold text-2xl text-gray-900 dark:text-white">
                Marcus Vance
              </h4>
              <p className="text-md text-[#ff5722] font-semibold uppercase tracking-wider">
                CEO & Sound Architect
              </p>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Former acoustics researcher with over a decade of tuning
              specialized sound driver architectures.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 rounded-2xl text-center space-y-3 shadow-sm">
            <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto text-gray-600 dark:text-gray-400">
              <FiUser size={28} />
            </div>
            <div>
              <h4 className="font-bold text-2xl text-gray-900 dark:text-white">
                Elena Rostova
              </h4>
              <p className="text-md text-[#ff5722] font-semibold uppercase tracking-wider">
                Chief Hardware Lead
              </p>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Oversees specialized structural designs, biometric sensor
              components, and product durability profiles.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 rounded-2xl text-center space-y-3 shadow-sm">
            <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto text-gray-600 dark:text-gray-400">
              <FiUser size={28} />
            </div>
            <div>
              <h4 className="font-bold text-2xl text-gray-900 dark:text-white">
                Devon Lane
              </h4>
              <p className="text-md text-[#ff5722] font-semibold uppercase tracking-wider">
                Lead Firmware Dev
              </p>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Manages low-latency audio transmission channels, companion apps,
              and dynamic sensor calibration profiles.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 rounded-2xl text-center space-y-3 shadow-sm">
            <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto text-gray-600 dark:text-gray-400">
              <FiUser size={28} />
            </div>
            <div>
              <h4 className="font-bold text-2xl text-gray-900 dark:text-white">
                Sarah Jenkins
              </h4>
              <p className="text-md text-[#ff5722] font-semibold uppercase tracking-wider">
                Global Operations
              </p>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Directs logistical fulfillment centers and handles eco-friendly,
              zero-plastic packaging paths worldwide.
            </p>
          </div>
        </div>
      </div>
      {/* 7. Global Infrastructure Mapping Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-gray-50 dark:bg-gray-900/40 rounded-3xl p-8 md:p-12 border border-gray-100 dark:border-gray-900 items-center">
        <div className="space-y-4 lg:col-span-1">
          <span className="text-md uppercase font-black tracking-widest text-[#ff5722]">
            Global Presence
          </span>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white">
            Our Network Footprint
          </h2>
          <p className="text-md text-gray-500 dark:text-gray-400 leading-relaxed">
            By keeping localized development houses and fulfillment points
            integrated under one unified pipeline, we promise quick turnaround
            support and sustainable logistics.
          </p>
          <div className="pt-4 flex items-center gap-2 text-md text-[#ff5722] font-bold">
            <FiGlobe /> <span>Shipping to 45+ Nations Globally</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:col-span-2">
          <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
            <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold">
              <FiMapPin className="text-[#ff5722] text-3xl" />{" "}
              <span>Acoustic Design Labs</span>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Silicon Valley, CA — Focusing on signal processor configuration
              and user interface loops.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
            <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold">
              <FiMapPin className="text-[#ff5722] text-3xl" />{" "}
              <span>Hardware Tooling Engineering</span>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Shenzhen, China — Overseeing industrial grade injection molds and
              component layouts.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
            <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold">
              <FiMapPin className="text-[#ff5722] text-3xl" />{" "}
              <span>Acoustics Fine-Tuning Labs</span>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Tokyo, Japan — Isolating frequency responses and driving spatial
              resonance evaluations.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
            <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold">
              <FiMapPin className="text-[#ff5722] text-3xl" />{" "}
              <span>Logistics Warehouses</span>
            </div>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Rotterdam, Netherlands — Operating direct dispatch arrays to
              fast-track regional deliveries.
            </p>
          </div>
        </div>
      </div>

      {/* 8. Core Values Matrix Group */}
      <div className="space-y-10 pt-4">
        <div className="text-center">
          <span className="text-xl uppercase font-black tracking-widest text-[#ff5722]">
            Why Volt
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-1 text-gray-900 dark:text-white">
            Built for the Modern Consumer
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex gap-4 p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl">
            <div className="text-[#ff5722] mt-1">
              <FiShield size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-2xl">
                1-Year Secure Warranty
              </h4>
              <p className="text-md text-gray-500 dark:text-gray-400 mt-1">
                Full replacement and repair protection on all electronic
                component architectures.
              </p>
            </div>
          </div>
          <div className="flex gap-4 p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl">
            <div className="text-[#ff5722] mt-1">
              <FiBattery size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-2xl">
                Eco-Conscious Runtimes
              </h4>
              <p className="text-md text-gray-500 dark:text-gray-400 mt-1">
                Ultra-low idling draw and optimized battery health controllers
                built to last for years.
              </p>
            </div>
          </div>
          <div className="flex gap-4 p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl">
            <div className="text-[#ff5722] mt-1">
              <FiAward size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-2xl">
                Award-Winning Fits
              </h4>
              <p className="text-md text-gray-500 dark:text-gray-400 mt-1">
                Ergonomic builds verified across dynamic activity ranges and
                skin-safe textures.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
