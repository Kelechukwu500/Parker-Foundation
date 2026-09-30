import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "../Components/ui/card";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Photo18 from "../assets/Photo18.jpg";
import Crises3 from "../assets/Crises3.jpg";
import Nonprofit2 from "../assets/Nonprofit2.jpg";
import Nonprofit from "../assets/Nonprofit.jpg";
import Unify from "../assets/Unify.jpg";
import Haven from "../assets/Haven.jpg";
import Isabela from "../assets/Isabela.jpg";
import Champions00 from "../assets/Champions00.jpg";
import Newsletter from "../Components/Newsletter";
import Christmas0 from "../assets/Christmas0.jpg";
import John from "../assets/John.jpg";
import Isabella1 from "../assets/Isabela1.jpg";
import Photo34 from "../assets/Photo34.jpg"


import Photo1 from "../assets/Photo1.jpg";
import Photo2 from "../assets/Photo2.jpg";
import Photo3 from "../assets/Photo3.jpg";
import Photo4 from "../assets/Photo4.jpg";
import Photo5 from "../assets/Photo5.jpg";
import Photo6 from "../assets/Photo6.jpg";
import Photo7 from "../assets/Photo7.jpg";
import Photo8 from "../assets/Photo8.jpg";
import Photo9 from "../assets/Photo9.jpg";
import Photo10 from "../assets/Photo10.jpg";
import Photo11 from "../assets/Photo11.jpg";
import Photo12 from "../assets/Photo12.jpg";
import Photo13 from "../assets/Photo13.jpg";
import Photo14 from "../assets/Photo14.jpg";
import Photo15 from "../assets/Photo15.jpg";
import Photo16 from "../assets/Photo16.jpg";
import Photo17 from "../assets/Photo17.jpg";

import Photo23 from "../assets/Photo23.jpg";
import Photo24 from "../assets/Photo24.jpg";
import Photo25 from "../assets/Photo25.jpg";
import Photo26 from "../assets/Photo26.jpg";
import Photo27 from "../assets/Photo27.jpg";
import Photo28 from "../assets/Photo28.jpg";
import Photo29 from "../assets/Photo29.jpg";
import Photo30 from "../assets/Photo30.jpg";
import Photo31 from "../assets/Photo31.jpg";


import { goToDonatePage } from "../lib/donate";


export default function Hero() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);

  const photos = [
    Photo1, Photo2, Photo3, Photo4, Photo5, Photo6, Photo7, Photo8,
    Photo9, Photo10, Photo11, Photo12, Photo13, Photo14, Photo15, Photo16, Photo17,
  ];

  const carouselPhotos = [
    Photo23, Photo24, Photo25, Photo26, Photo27, Photo28, Photo29, Photo30, Photo31,
  ];

  const quotes = [
    "Giving is not just about making a donation, it's about making a difference.",
    "Charity begins with compassion, and compassion transforms communities.",
    "True philanthropy uplifts lives, restores hope, and inspires change.",
  ];

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth < 1280) {
        setVisibleCount(4);
      } else {
        setVisibleCount(5);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxStartIndex = useMemo(
    () => Math.max(photos.length - visibleCount, 0),
    [photos.length, visibleCount]
  );

  useEffect(() => {
    setStartIndex((prev) => Math.min(prev, maxStartIndex));
  }, [maxStartIndex]);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(prev + 1, maxStartIndex));
  };

  const primarySectionClass =
    "rounded-[28px] border border-black/5 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.06)]";
  const imageClass =
    "w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]";
  const surfaceClass =
    "rounded-[24px] border border-black/5 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)]";

  return (
    <div className="w-full overflow-x-hidden bg-[linear-gradient(to_bottom,#f8fafc_0%,#ffffff_20%,#f8fafc_100%)] text-gray-900">
      <style>{`
        @keyframes marquee-loop {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 space-y-8 sm:space-y-10">
        {/* ── Happy New Year 2027 Hero Section ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] sm:rounded-[32px] border border-[#D4AF37]/40 bg-gradient-to-br from-[#C9A227] via-[#29205e] to-[#C9A227] shadow-[0_18px_60px_rgba(15,23,42,0.25)] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
          {/* Animation styles */}
          <style>{`
    @keyframes badgeSwing {
      0%, 100% { transform: rotate(-9deg); }
      50% { transform: rotate(9deg); }
    }

    @keyframes badgeFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }

    @keyframes badgePulse {
      0%, 100% { box-shadow: 0 0 12px rgba(255,196,64,0.25); }
      50% { box-shadow: 0 0 28px rgba(255,196,64,0.65); }
    }

    @keyframes sparkle {
      0%, 100% { opacity: 0.35; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.2); }
    }

    @keyframes newYearGlow {
      0%, 100% { text-shadow: 0 0 10px rgba(255,215,0,0.2); }
      50% { text-shadow: 0 0 25px rgba(255,215,0,0.8); }
    }

    .newyear-swing {
      transform-origin: top center;
      animation: badgeSwing 3s ease-in-out infinite;
    }

    .newyear-float {
      animation: badgeFloat 3s ease-in-out infinite;
    }

    .newyear-pulse {
      animation: badgePulse 2.5s ease-in-out infinite;
    }

    .newyear-sparkle {
      animation: sparkle 2s ease-in-out infinite;
    }

    .newyear-glow {
      animation: newYearGlow 3s ease-in-out infinite;
    }

    .newyear-card {
      transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
    }

    .newyear-card:hover {
      transform: translateY(-8px);
      border-color: rgba(255,215,0,.8);
      box-shadow: 0 18px 35px rgba(0,0,0,.25);
    }

    @media (prefers-reduced-motion: reduce) {
      .newyear-swing, .newyear-float, .newyear-pulse,
      .newyear-sparkle, .newyear-glow {
        animation: none;
      }
      .newyear-card { transition: none; }
    }
  `}</style>

          {/* Background decorative elements */}
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-yellow-500/10 blur-3xl pointer-events-none" />

          {/* Hanging New Year Badge 1 */}
          <div className="absolute top-0 left-[7%] z-20 newyear-swing">
            <div className="mx-auto h-8 sm:h-12 w-[2px] bg-gradient-to-b from-yellow-200 to-yellow-500" />
            <div className="newyear-pulse rounded-b-xl border-2 border-yellow-300 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-700 px-3 sm:px-4 py-2 sm:py-3 text-center shadow-xl">
              <span className="block text-[10px] sm:text-xs font-black text-[#172b38]">
                HELLO
              </span>
              <span className="block text-sm sm:text-base font-extrabold text-white">
                2027!
              </span>
            </div>
          </div>

          {/* Hanging New Year Badge 2 */}
          <div
            className="absolute top-0 right-[7%] z-20 newyear-swing"
            style={{ animationDelay: "1s" }}
          >
            <div className="mx-auto h-10 sm:h-14 w-[2px] bg-gradient-to-b from-red-200 to-red-500" />
            <div className="rounded-b-xl border-2 border-red-200 bg-gradient-to-br from-red-500 to-red-800 px-3 sm:px-4 py-2 sm:py-3 text-center shadow-xl">
              <span className="block text-base sm:text-xl">🎉</span>
              <span className="text-[9px] sm:text-xs font-extrabold text-white">
                NEW YEAR
              </span>
            </div>
          </div>

          {/* Floating sparkles */}
          <div className="absolute top-[25%] left-[3%] text-xl sm:text-3xl newyear-float pointer-events-none">
            ✨
          </div>
          <div
            className="absolute top-[45%] right-[3%] text-xl sm:text-3xl newyear-float pointer-events-none"
            style={{ animationDelay: "1s" }}
          >
            ⭐
          </div>
          <div className="absolute bottom-[12%] left-[45%] text-xl newyear-sparkle pointer-events-none">
            ✨
          </div>
          <div
            className="absolute top-[15%] left-[48%] text-lg newyear-sparkle pointer-events-none"
            style={{ animationDelay: "1s" }}
          >
            ✦
          </div>

          {/* Main content */}
          <div className="relative z-10 mx-auto max-w-[1350px] grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
            {/* Left: New Year write-up */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-400/10 px-4 py-2 mb-5">
                <span className="text-yellow-300">✨</span>
                <span className="text-xs sm:text-sm font-bold tracking-widest text-yellow-300 uppercase">
                  A New Year of Hope
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight text-white">
                Happy
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-orange-400 newyear-glow">
                  New Year
                </span>
                <span className="block text-5xl sm:text-6xl lg:text-7xl text-[#D4AF37]">
                  2027!
                </span>
              </h1>

              <div className="mt-5 mb-5 mx-auto lg:mx-0 h-1 w-24 rounded-full bg-gradient-to-r from-yellow-300 to-orange-500" />

              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-yellow-200">
                A New Year. A New Hope. Greater Possibilities.
              </h2>

              <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-white/85">
                As we welcome 2027, Charlie Parker C. Global Foundation wishes
                you and your loved ones a year filled with peace, joy, good
                health, renewed hope and abundant blessings.
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                May this new year inspire us to give more, care more and make a
                meaningful difference in the lives of others. Our commitment to
                empowering lives, supporting vulnerable communities and creating
                lasting positive change remains stronger than ever.
              </p>

              <p className="mt-5 text-base sm:text-lg font-bold text-[#FFD700]">
                Together, let's make 2027 a year of compassion, generosity and
                greater impact. ❤️
              </p>

              {/* Foundation branding */}
              <div className="mt-7">
                <p className="text-xs sm:text-sm font-extrabold tracking-widest text-yellow-300 uppercase">
                  Charlie Parker C.
                </p>
                <p className="mt-1 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-white uppercase">
                  Global Foundation
                </p>
              </div>

              {/* Donate button */}
              <div className="mt-7">
                <Link to="/donate">
                  <button
                    type="button"
                    className="btn btn-secondary px-6 py-3 text-sm font-bold shadow-xl hover:scale-105 transition-transform duration-300"
                  >
                    DONATE NOW ❤️
                  </button>
                </Link>
              </div>
            </div>

            {/* Right: Rounded photograph */}
            <div className="relative w-full max-w-[520px] mx-auto lg:ml-auto">
              <div className="absolute -inset-2 sm:-inset-3 rounded-[30px] sm:rounded-[45px] bg-gradient-to-br from-yellow-300 via-orange-400 to-purple-500 opacity-90 blur-[1px]" />

              <div className="relative overflow-hidden rounded-[26px] sm:rounded-[40px] border-[4px] sm:border-[6px] border-white/20 bg-[#17112f] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <img
                  src={Photo34}
                  alt="Charlie Parker C. Global Foundation - Happy New Year 2027"
                  className="block w-full aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] object-cover"
                />
              </div>

              <div className="absolute -top-5 -right-3 sm:-right-5 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 h-12 w-12 sm:h-16 sm:w-16 flex items-center justify-center text-2xl sm:text-3xl shadow-xl newyear-float">
                ✨
              </div>

              <div
                className="absolute -bottom-4 -left-3 sm:-left-5 rounded-full bg-gradient-to-br from-red-500 to-red-800 h-11 w-11 sm:h-14 sm:w-14 flex items-center justify-center text-xl sm:text-2xl shadow-xl newyear-float"
                style={{ animationDelay: "1s" }}
              >
                🎉
              </div>
            </div>
          </div>

          {/* ── New Year Cards ── */}
          <div className="relative z-10 mx-auto max-w-[1350px] mt-16 sm:mt-20">
            <div className="text-center mb-9">
              <span className="inline-flex rounded-full border border-yellow-300/40 bg-yellow-400/10 px-4 py-2 text-[10px] sm:text-xs font-extrabold tracking-[0.2em] text-yellow-200 uppercase">
                ✨ Our New Year Wishes ✨
              </span>

              <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-black text-white">
                Make 2027 <span className="text-[#FFD700]">Meaningful</span>
              </h2>

              <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-white/80">
                A new year brings new opportunities to spread kindness, uplift
                lives and create lasting positive change.
              </p>
            </div>

            {/* Responsive card grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {/* Card 1 */}
              <div className="newyear-card relative overflow-hidden rounded-2xl border border-yellow-300/40 bg-[#24194a]/80 backdrop-blur-md p-6 sm:p-7 shadow-xl">
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-yellow-400/10 blur-xl" />

                <div className="relative flex justify-between items-center gap-3">
                  <div className="h-14 w-14 rounded-2xl bg-yellow-400/15 border border-yellow-300/30 flex items-center justify-center text-3xl">
                    💛
                  </div>
                  <span className="rounded-full border border-yellow-300/40 bg-yellow-400/10 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-yellow-200">
                    HOPE
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-yellow-200">
                  Renewed Hope
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  May 2027 bring fresh beginnings, renewed strength, greater
                  opportunities and beautiful reasons to smile.
                </p>

                <div className="mt-5 h-1 w-14 rounded-full bg-yellow-400" />
                <span className="absolute bottom-5 right-5 text-2xl newyear-float">
                  ✨
                </span>
              </div>

              {/* Card 2 */}
              <div className="newyear-card relative overflow-hidden rounded-2xl border border-purple-300/40 bg-[#24194a]/80 backdrop-blur-md p-6 sm:p-7 shadow-xl">
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-purple-400/10 blur-xl" />

                <div className="relative flex justify-between items-center gap-3">
                  <div className="h-14 w-14 rounded-2xl bg-purple-400/15 border border-purple-300/30 flex items-center justify-center text-3xl">
                    🤝
                  </div>
                  <span className="rounded-full border border-purple-300/40 bg-purple-400/10 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-purple-200">
                    UNITY
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-purple-200">
                  Stronger Together
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Let us continue to stand together, support one another and
                  build stronger, healthier and more caring communities.
                </p>

                <div className="mt-5 h-1 w-14 rounded-full bg-purple-400" />
                <span
                  className="absolute bottom-5 right-5 text-2xl newyear-float"
                  style={{ animationDelay: "1s" }}
                >
                  ⭐
                </span>
              </div>

              {/* Card 3 */}
              <div className="newyear-card relative overflow-hidden rounded-2xl border border-orange-300/40 bg-[#24194a]/80 backdrop-blur-md p-6 sm:p-7 shadow-xl">
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-orange-400/10 blur-xl" />

                <div className="relative flex justify-between items-center gap-3">
                  <div className="h-14 w-14 rounded-2xl bg-orange-400/15 border border-orange-300/30 flex items-center justify-center text-3xl">
                    ❤️
                  </div>
                  <span className="rounded-full border border-orange-300/40 bg-orange-400/10 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-orange-200">
                    KINDNESS
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-orange-200">
                  A Heart for Giving
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Every act of kindness matters. Together, we can bring hope,
                  provide support and transform vulnerable lives.
                </p>

                <div className="mt-5 h-1 w-14 rounded-full bg-orange-400" />
                <span
                  className="absolute bottom-5 right-5 text-2xl newyear-float"
                  style={{ animationDelay: "1.5s" }}
                >
                  🎉
                </span>
              </div>
            </div>

            {/* ── Animated New Year Badges ── */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <span className="newyear-pulse rounded-full border border-yellow-300/50 bg-yellow-400/15 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-yellow-100">
                ✨ NEW BEGINNINGS
              </span>

              <span className="newyear-float rounded-full border border-purple-300/50 bg-purple-400/15 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-purple-100">
                🎊 GREATER POSSIBILITIES
              </span>

              <span className="newyear-pulse rounded-full border border-orange-300/50 bg-orange-400/15 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-orange-100">
                ❤️ LASTING IMPACT
              </span>

              <span className="newyear-float rounded-full border border-red-300/50 bg-red-400/15 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-red-100">
                🎉 HAPPY 2027!
              </span>
            </div>
          </div>

          {/* Bottom decorative message */}
          <div className="relative z-10 mt-12 pt-5 border-t border-white/20 text-center">
            <p className="text-xs sm:text-sm md:text-base font-semibold text-white/90">
              <span className="text-yellow-300">✦</span>
              Wishing you a beautiful, blessed and prosperous 2027!
              <span className="text-yellow-300">✦</span>
            </p>
          </div>
        </section>

        {/* NEW YEAR 2027 VIDEO SECTION */}
        <section className="relative isolate overflow-hidden rounded-[35px] md:rounded-[50px] border border-white/20 bg-gradient-to-br from-[#C9A227] via-[#29205e] to-[#C9A227] py-20 px-5 md:px-12 shadow-[0_25px_80px_rgba(15,10,50,0.45)]">
          {/* New Year Animations */}
          <style>{`
    @keyframes newYearSwing {
      0%, 100% { transform: rotate(-13deg); }
      50% { transform: rotate(13deg); }
    }

    @keyframes newYearBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-16px); }
    }

    @keyframes newYearFloat {
      0% { transform: translateX(-25px) translateY(0); opacity: 0; }
      20% { opacity: 1; }
      50% { transform: translateX(25px) translateY(-15px); opacity: 1; }
      80% { opacity: 1; }
      100% { transform: translateX(70px) translateY(0); opacity: 0; }
    }

    @keyframes newYearGlow {
      0%, 100% {
        box-shadow: 0 0 15px rgba(255,215,100,.25),
                    0 0 30px rgba(147,51,234,.15);
      }
      50% {
        box-shadow: 0 0 35px rgba(255,215,100,.65),
                    0 0 55px rgba(147,51,234,.4);
      }
    }

    @keyframes newYearTwinkle {
      0%, 100% { opacity: .2; transform: scale(.7) rotate(0deg); }
      50% { opacity: 1; transform: scale(1.3) rotate(25deg); }
    }

    @keyframes slideLeft {
      0% { transform: translateX(50px); opacity: 0; }
      20%, 80% { opacity: 1; }
      100% { transform: translateX(-50px); opacity: 0; }
    }

    @keyframes slideRight {
      0% { transform: translateX(-50px); opacity: 0; }
      20%, 80% { opacity: 1; }
      100% { transform: translateX(50px); opacity: 0; }
    }

    .ny-swing {
      transform-origin: top center;
      animation: newYearSwing 3s ease-in-out infinite;
    }

    .ny-bounce {
      animation: newYearBounce 2.5s ease-in-out infinite;
    }

    .ny-float {
      animation: newYearFloat 7s ease-in-out infinite;
    }

    .ny-glow {
      animation: newYearGlow 2.5s ease-in-out infinite;
    }

    .ny-twinkle {
      animation: newYearTwinkle 2s ease-in-out infinite;
    }

    .ny-slide-left {
      animation: slideLeft 5s ease-in-out infinite;
    }

    .ny-slide-right {
      animation: slideRight 5s ease-in-out infinite;
    }
  `}</style>

          {/* Background Sparkles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <span className="absolute top-[12%] left-[8%] text-3xl ny-twinkle">
              ✨
            </span>

            <span
              className="absolute top-[30%] right-[10%] text-3xl ny-twinkle"
              style={{ animationDelay: "1s" }}
            >
              ⭐
            </span>

            <span
              className="absolute bottom-[20%] left-[15%] text-2xl ny-twinkle"
              style={{ animationDelay: "1.5s" }}
            >
              ✦
            </span>

            <span
              className="absolute bottom-[12%] right-[20%] text-3xl ny-twinkle"
              style={{ animationDelay: "0.7s" }}
            >
              ✨
            </span>

            <span
              className="absolute top-[55%] left-[48%] text-2xl ny-twinkle"
              style={{ animationDelay: "2s" }}
            >
              ⭐
            </span>

            {/* Dangling Golden Ornaments */}
            <div className="absolute top-0 left-[10%] flex flex-col items-center ny-swing">
              <div className="w-[2px] h-14 bg-gradient-to-b from-yellow-200 to-amber-500" />
              <div className="w-10 h-10 rounded-full border-2 border-yellow-100 bg-gradient-to-br from-yellow-200 via-yellow-500 to-amber-800 shadow-[0_8px_25px_rgba(255,200,50,0.4)]" />
            </div>

            <div
              className="absolute top-0 right-[12%] flex flex-col items-center ny-swing"
              style={{ animationDelay: "1s" }}
            >
              <div className="w-[2px] h-20 bg-gradient-to-b from-yellow-200 to-amber-500" />
              <div className="w-12 h-12 rounded-full border-2 border-white/80 bg-gradient-to-br from-fuchsia-300 via-purple-600 to-indigo-950 shadow-[0_8px_25px_rgba(147,51,234,0.5)]" />
            </div>

            <div
              className="absolute top-0 left-[70%] flex flex-col items-center ny-swing"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="w-[2px] h-12 bg-gradient-to-b from-yellow-200 to-amber-500" />
              <div className="w-8 h-8 rounded-full border-2 border-yellow-100 bg-gradient-to-br from-slate-100 via-slate-400 to-slate-700 shadow-xl" />
            </div>

            {/* Moving Decorations */}
            <div className="absolute top-[35%] left-0 text-3xl ny-float">
              ✨
            </div>

            <div
              className="absolute bottom-[30%] right-0 text-3xl ny-float"
              style={{ animationDelay: "2s" }}
            >
              ⭐
            </div>

            <div className="absolute top-[65%] left-[20%] text-xl ny-twinkle">
              💫
            </div>

            <div
              className="absolute top-[18%] right-[35%] text-xl ny-twinkle"
              style={{ animationDelay: "1.2s" }}
            >
              ✨
            </div>
          </div>

          {/* Moving New Year Badges */}
          <div className="absolute top-28 left-3 md:left-10 z-20 ny-slide-right pointer-events-none">
            <div className="rounded-full border-2 border-yellow-100 bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-600 px-4 py-3 font-black text-[#24143b] shadow-[0_8px_25px_rgba(255,200,50,0.4)]">
              🎉 HELLO 2027!
            </div>
          </div>

          <div
            className="absolute top-52 right-3 md:right-10 z-20 ny-slide-left pointer-events-none"
            style={{ animationDelay: "2s" }}
          >
            <div className="rounded-full border-2 border-white/80 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-700 px-4 py-3 font-black text-white shadow-[0_8px_25px_rgba(147,51,234,0.45)]">
              ✨ NEW BEGINNINGS
            </div>
          </div>

          {/* Heading */}
          <div className="relative z-10 max-w-5xl mx-auto text-center mb-14">
            <div className="flex justify-center gap-4 mb-6">
              <span className="text-3xl ny-bounce">🎊</span>

              <span
                className="text-3xl ny-bounce"
                style={{ animationDelay: "0.3s" }}
              >
                ✨
              </span>

              <span
                className="text-3xl ny-bounce"
                style={{ animationDelay: "0.6s" }}
              >
                🎉
              </span>
            </div>

            <span className="inline-block rounded-full border border-yellow-300/70 bg-gradient-to-r from-yellow-400/10 to-purple-500/20 px-6 py-2 text-sm font-bold tracking-widest text-yellow-200 uppercase mb-6 ny-glow">
              ✨ Happy New Year 2027 ✨
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-white mb-5 drop-shadow-2xl">
              Welcome to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-100">
                2027!
              </span>
            </h2>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-200 mb-7">
              A New Year. A New Hope. Greater Possibilities.
            </h3>

            <p className="text-slate-100 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              As we embrace another beautiful year, Charlie Parker C. Global
              Foundation wishes you and your family a year filled with renewed
              hope, good health, abundant blessings and endless opportunities.
            </p>

            <p className="mt-5 text-slate-200 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Our commitment to empowering lives, supporting vulnerable
              communities and creating meaningful change remains stronger than
              ever. Together, let's make 2027 a year of compassion, generosity
              and lasting impact.
            </p>
          </div>

          {/* Video Container - Original Video Preserved */}
          <div className="relative z-10 max-w-5xl mx-auto">
            {/* Floating Badges */}
            <div className="absolute -top-7 -left-4 md:-left-12 z-20 ny-bounce">
              <div className="rounded-full border-2 border-yellow-100 bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-600 px-5 py-3 font-extrabold text-[#24143b] shadow-[0_8px_25px_rgba(255,200,50,0.4)] rotate-[-8deg]">
                🎊 Cheers to 2027!
              </div>
            </div>

            <div
              className="absolute -top-7 -right-4 md:-right-12 z-20 ny-bounce"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="rounded-full border-2 border-white/90 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-700 px-5 py-3 font-extrabold text-white shadow-[0_8px_25px_rgba(147,51,234,0.45)] rotate-[8deg]">
                ❤️ A Year of Impact
              </div>
            </div>

            {/* Rounded Video Frame */}
            <div className="relative rounded-[45px] md:rounded-[55px] p-2 md:p-4 bg-gradient-to-br from-yellow-200 via-amber-400 to-purple-500 border border-white/40 shadow-[0_20px_70px_rgba(0,0,0,0.55)] ny-glow">
              <div className="overflow-hidden rounded-[36px] md:rounded-[46px] bg-black border-4 border-white/80 shadow-inner">
                <video
                  className="w-full aspect-video object-cover"
                  controls
                  playsInline
                  preload="metadata"
                  poster=""
                >
                  <source src="/ChristmasPackage.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Bottom Message */}
            <div className="flex justify-center items-center gap-4 mt-10 flex-wrap">
              <span className="text-3xl ny-bounce">⭐</span>

              <p className="text-yellow-200 font-bold text-center text-lg md:text-xl italic">
                Empowering lives, spreading love and inspiring hope in 2027.
              </p>

              <span
                className="text-3xl ny-bounce"
                style={{ animationDelay: "0.5s" }}
              >
                ✨
              </span>
            </div>
          </div>

          {/* Closing Message */}
          <div className="relative z-10 text-center mt-12">
            <p className="text-white/80 text-sm md:text-base font-medium">
              With love and best wishes, Charlie Parker C. Global Foundation ❤️
            </p>
          </div>
        </section>

        {/* ── Quick Links Cards ── */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <Link
            to="/story"
            className="group block h-full rounded-[24px] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1f3552]/15 focus-visible:ring-offset-2"
            aria-label="Go to Story page"
          >
            <Card
              className="h-full rounded-[24px] border-0 shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)] cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #07A3B2 0%, #D9ECC7 100%)",
              }}
            >
              <CardContent className="p-5 sm:p-6 h-full flex flex-col justify-between">
                <div>
                  <span className="font-extrabold text-black mb-2 block text-lg sm:text-xl">
                    Story
                  </span>
                  <p className="text-base text-gray-800 leading-relaxed">
                    Discover how your contributions impact lives.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-end">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#1f3552] shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:shadow-md">
                    <FaArrowRight size={14} />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link
            to="/reports"
            className="group block h-full rounded-[24px] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1f3552]/15 focus-visible:ring-offset-2"
            aria-label="Go to Reports page"
          >
            <Card className="h-full rounded-[24px] border border-black/5 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)] cursor-pointer">
              <CardContent className="p-5 sm:p-6 h-full flex flex-col justify-between">
                <div>
                  <span className="font-extrabold text-black mb-2 block text-lg sm:text-xl">
                    Reports
                  </span>
                  <p className="text-base text-gray-500 leading-relaxed">
                    Transparent and detailed reports showcasing how donations
                    are used.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-end">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1f3552]/10 bg-[#f8fafc] text-[#1f3552] shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:shadow-md">
                    <FaArrowRight size={14} />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link
            to="/gallery"
            className="group block h-full rounded-[24px] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1f3552]/15 focus-visible:ring-offset-2"
            aria-label="Go to Gallery page"
          >
            <Card
              className="h-full rounded-[24px] border-0 shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)] cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #07A3B2 0%, #D9ECC7 100%)",
              }}
            >
              <CardContent className="p-5 sm:p-6 h-full flex flex-col justify-between">
                <div>
                  <span className="font-extrabold text-black mb-2 block text-lg sm:text-xl">
                    Gallery
                  </span>
                  <p className="text-base text-gray-800 leading-relaxed">
                    Browse a gallery of moments from our foundation&apos;s
                    activities.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-end">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#1f3552] shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:shadow-md">
                    <FaArrowRight size={14} />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </section>
      </div>

      {/* ── Disaster Response Section ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col md:flex-row items-center justify-between px-5 sm:px-6 lg:px-8 py-10 md:py-12 bg-gray-100 rounded-[30px] border border-black/5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] w-full gap-8 lg:gap-12">
            <div className="w-full md:w-1/2 md:pr-4 lg:pr-8 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-blue-800 tracking-tight">
                Disaster Response
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-base lg:text-lg">
                Charlie Parker C. Global Foundation is committed to providing
                immediate and effective disaster response whenever crisis
                strikes. Our mission is to stand with affected families and
                communities in their most difficult moments.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-base lg:text-lg">
                We deliver essential supplies, emergency food, clean water, and
                medical assistance to disaster zones. Beyond emergency relief,
                our foundation works with local partners to restore livelihoods,
                rebuild infrastructure, and strengthen community resilience
                against future crises.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-base lg:text-lg">
                Every effort is made to not only meet immediate needs but also
                to ensure long-term recovery and healing. Together, we can bring
                hope, relief, and restoration to communities devastated by
                natural disasters and conflicts.
              </p>
              <Link to="/disasters">
                <button className="btn btn-primary">Learn More</button>
              </Link>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
              <div className="group w-full max-w-xl overflow-hidden rounded-[24px] shadow-[0_16px_36px_rgba(15,23,42,0.12)]">
                <img
                  src={Crises3}
                  alt="Disaster Response"
                  className="rounded-[24px] w-full max-w-lg md:max-w-none h-[18rem] sm:h-[22rem] lg:h-[28rem] object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Nonprofits Support Section ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col md:flex-row items-center justify-between px-5 sm:px-6 lg:px-8 py-10 md:py-12 bg-gray-100 rounded-[30px] border border-black/5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] w-full gap-8 lg:gap-12">
            <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1">
              <div className="group w-full max-w-xl overflow-hidden rounded-[24px] shadow-[0_16px_36px_rgba(15,23,42,0.12)]">
                <img
                  src={Nonprofit2}
                  alt="Nonprofits Support"
                  className="rounded-[24px] w-full max-w-lg md:max-w-none h-[18rem] sm:h-[22rem] lg:h-[28rem] object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 md:pl-4 lg:pl-8 text-left order-1 md:order-2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-purple-500 tracking-tight">
                Nonprofits Support
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-base lg:text-lg">
                <strong>Charlie Parker C. Global Foundation</strong> proudly
                partners with nonprofits across the globe to amplify their
                impact and bring sustainable change to vulnerable communities.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-base lg:text-lg">
                Our nonprofit support initiatives include capacity building,
                fundraising assistance, training programs, and the provision of
                essential tools to strengthen local organizations.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-base lg:text-lg">
                Through these partnerships, we promote transparency,
                accountability, and shared learning — building a stronger
                foundation for tomorrow.
              </p>
              <Link to="/nonprofits">
                <button className="btn btn-primary">Learn More</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Auto-scroll Carousel ── */}
      <section className="overflow-hidden py-6 sm:py-8">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="relative w-full overflow-hidden rounded-[28px] border border-black/5 bg-gray-100 py-5 sm:py-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-gray-100 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-gray-100 to-transparent" />

            <div className="group overflow-hidden">
              <div
                className="flex w-max gap-4 sm:gap-6 will-change-transform group-hover:[animation-play-state:paused]"
                style={{ animation: "marquee-loop 36s linear infinite" }}
              >
                {[...carouselPhotos, ...carouselPhotos].map((photo, idx) => (
                  <div
                    key={idx}
                    className="group/item flex-shrink-0 w-[220px] sm:w-[240px] lg:w-[260px]"
                  >
                    <div className="overflow-hidden rounded-[20px] shadow-[0_10px_24px_rgba(15,23,42,0.12)]">
                      <img
                        src={photo}
                        alt={`Carousel ${idx}`}
                        className="h-48 w-full object-cover transition duration-500 group-hover/item:scale-[1.04]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Volunteer Section ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col md:flex-row items-center justify-between px-5 sm:px-6 lg:px-8 py-10 md:py-12 bg-gray-100 rounded-[30px] border border-black/5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] gap-8 lg:gap-12">
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="group w-full max-w-lg overflow-hidden rounded-[24px] shadow-[0_16px_36px_rgba(15,23,42,0.12)]">
                <img
                  src={Nonprofit}
                  alt="Volunteer"
                  className="w-full h-[18rem] sm:h-[22rem] lg:h-[26rem] object-cover rounded-[24px] transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 md:pl-4 lg:pl-8 text-gray-800">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-green-500 font-bold mb-4 tracking-tight">
                Become a Volunteer
              </h2>
              <p className="mb-6 leading-relaxed text-base lg:text-lg">
                Volunteering is at the heart of everything we do. By giving your
                time, energy, and passion, you become part of a movement that
                brings hope and positive change to communities in need. Your
                commitment doesn't just impact others — it enriches your own
                life with purpose and fulfillment.
              </p>
              <Link to="/volunteer">
                <button className="btn btn-primary">Join Us</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Nigeria Welcome Section ── */}
      <section className="bg-white py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-6 rounded-[30px] border border-black/5 bg-white px-5 sm:px-8 lg:px-12 py-10 sm:py-12 shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
          <h2 className="italic text-yellow-500 text-base sm:text-lg md:text-xl">
            Barka da zuwa Najeriya, Nnọọ na Naịjịrịa, Ẹ ku abo sí Nàìjíríà
          </h2>
          <h1 className="font-bold text-2xl sm:text-3xl md:text-5xl text-gray-900 leading-tight tracking-tight">
            Fostering healing and championing justice for children, families,
            and communities throughout Nigeria.
          </h1>
          <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
            Charlie Parker C. Global Foundation embraces Nigeria&apos;s rich
            culture, abundant natural wonders, and welcoming spirit. Through our
            restorative education, family-strengthening initiatives, protective
            care, and advocacy for justice, we provide the support and tools
            children need to heal, grow, and thrive.
          </p>
          <div>
            <button
              className="btn btn-primary mt-4"
              onClick={(e) =>
                goToDonatePage(e, {
                  source: "reports",
                  campaign: "education",
                  label: "Help a Child Today",
                })
              }
            >
              Give Now
            </button>
          </div>
        </div>
      </section>

      {/* ── Video Section ── */}
      <div className="px-4 sm:px-6 lg:px-8 my-6 sm:my-8">
        <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[28px] border border-black/5 bg-white p-2 sm:p-3 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
          <video
            src="/Video6.mp4"
            controls
            className="w-full rounded-[22px] object-cover bg-black"
            style={{ maxHeight: "560px" }}
          />
        </div>
      </div>

      {/* ── Reunification Section ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 py-10 sm:py-14 px-5 sm:px-6 lg:px-8 bg-gray-200 rounded-[30px] border border-black/5 shadow-[0_10px_35px_rgba(15,23,42,0.06)]">
            <div className="w-full lg:w-1/3">
              <div className="group overflow-hidden rounded-[24px] shadow-[0_16px_36px_rgba(15,23,42,0.12)]">
                <img
                  src={John}
                  alt="Reunification Story"
                  className="w-full h-64 sm:h-80 lg:h-[32rem] object-cover rounded-[24px] transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="w-full lg:w-2/3 space-y-4 text-gray-700">
              <h3 className="italic text-xl sm:text-2xl lg:text-3xl text-purple-600">
                Reunification
              </h3>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                Bringing families back together in love and hope
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-gray-800">
                John, an 8-year-old boy, had been separated from his family for
                several months. During his time with{" "}
                <strong>Charlie Parker C. Global Foundation</strong>, he
                received nurturing care, guidance, and support. After several
                months, he was joyfully reunited with his family and enrolled in
                a local school, beginning a new chapter filled with hope and
                stability.{" "}
                <span className="font-semibold text-yellow-600">
                  You can be a part of more transformative stories like
                  John&apos;s.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Safe Haven Banner ── */}
      <section className="px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden rounded-[30px] shadow-[0_18px_50px_rgba(15,23,42,0.16)]">
            <img
              src={Haven}
              alt="Safe Haven"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative px-4">
                <span className="absolute inset-0 bg-purple-500 h-12 sm:h-14 w-full transform -rotate-1 rounded-lg shadow-lg"></span>
                <h2 className="relative text-3xl sm:text-4xl md:text-5xl font-extrabold text-white px-4 tracking-tight">
                  Safe Haven
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Support Safe Havens ── */}
      <section className="bg-transparent py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-6 rounded-[30px] bg-gray-100 border border-black/5 px-5 sm:px-8 md:px-12 py-10 sm:py-14 shadow-[0_10px_35px_rgba(15,23,42,0.06)]">
          <h3 className="italic text-orange-500 text-2xl sm:text-3xl">
            Support Safe Havens
          </h3>
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-tight tracking-tight">
            Through our Safe Haven programs, we strive for every child to grow
            up in a safe and loving family
          </h2>
          <p className="text-gray-700 text-base leading-relaxed max-w-4xl mx-auto">
            "Safe Havens" are Charlie Parker C. Global Foundation&apos;s
            worldwide programs designed to strengthen families, provide
            protective care through residential homes and foster care, and
            advocate for justice. Your support plays a crucial role in the lives
            of vulnerable children, families, and communities.
          </p>
          <Link to="/donate">
            <button className="btn btn-primary mt-6">GIVE TO SAFE HAVEN</button>
          </Link>
        </div>
      </section>

      {/* ── Isabella's Story ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 py-10 sm:py-14 px-5 sm:px-6 lg:px-8 bg-gray-50 rounded-[30px] border border-black/5 shadow-[0_10px_35px_rgba(15,23,42,0.06)]">
            <div className="w-full lg:w-2/3 space-y-4 text-gray-700">
              <h3 className="italic text-3xl sm:text-4xl text-blue-800">
                Powerful progress
              </h3>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                Isabella&apos;s story
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                Meet Isabella, a young girl at{" "}
                <strong>Charlie Parker C. Global Foundation</strong> Academy in
                Nigeria! Isabella joined our school at the age of 8, unable to
                read or write. Today, Isabella is progressing to her final
                primary grade with determination, bringing her closer to her
                dream of becoming a medical doctor.
              </p>
              <Link to="/donate">
                <button className="btn btn-primary mt-4">GIVE NOW</button>
              </Link>
            </div>

            <div className="w-full lg:w-1/3">
              <div className="group overflow-hidden rounded-[24px] shadow-[0_16px_36px_rgba(15,23,42,0.12)]">
                <img
                  src={Isabella1}
                  alt="Isabella's Story"
                  className="w-full h-64 sm:h-80 lg:h-[28rem] object-cover rounded-[24px] transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Student Champion Banner ── */}
      <section className="px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5">
        <div className="mx-auto max-w-[1600px]">
          <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden rounded-[30px] shadow-[0_18px_50px_rgba(15,23,42,0.16)]">
            <img
              src={Champions00}
              alt="Student Champion"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative px-4">
                <span className="absolute inset-0 bg-yellow-500 h-12 sm:h-14 w-full transform -rotate-1 rounded-lg shadow-lg"></span>
                <h2 className="relative text-2xl sm:text-4xl md:text-5xl font-extrabold text-white px-4 tracking-tight">
                  STUDENT CHAMPION
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Support Students ── */}
      <section className="bg-transparent py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-6 rounded-[30px] bg-gray-200 border border-black/5 px-5 sm:px-8 md:px-12 py-10 sm:py-14 shadow-[0_10px_35px_rgba(15,23,42,0.06)]">
          <h3 className="italic text-gray-700 text-2xl sm:text-3xl">
            Support students
          </h3>
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-tight tracking-tight">
            <strong>Charlie Parker's C. Global Foundation</strong> provides a
            comprehensive, holistic care approach to nurture and support
            students in every community.
          </h2>
          <p className="text-gray-700 text-base leading-relaxed max-w-4xl mx-auto">
            Your support empowers students to enhance their academic, social,
            spiritual, and physical growth, while providing the educational
            tools they need to actively participate both inside and outside the
            classroom.
          </p>
          <Link to="/student-champion">
            <button className="btn btn-primary mt-6">
              BECOME A STUDENT CHAMPION
            </button>
          </Link>
        </div>
      </section>

      <Newsletter />

      {/* ── Happy New Year 2027 Moving Message ── */}
      <section className="overflow-hidden mt-8 py-3">
        <div className="relative w-full overflow-hidden">
          <div
            className="flex w-max items-center gap-10 whitespace-nowrap"
            style={{ animation: "marquee-loop 28s linear infinite" }}
          >
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-5 px-4 text-sm sm:text-lg md:text-xl font-bold"
              >
                <span className="text-[#D4AF37]">✨ HAPPY NEW YEAR 2027!</span>

                <span className="text-[#e8751a]">
                  Charlie Parker C. Global Foundation wishes you a year filled
                  with peace, joy, good health, renewed hope and abundant
                  blessings.
                </span>

                <span className="text-[#D4AF37]">
                  Together, let's make 2027 a year of compassion, generosity and
                  greater impact. ❤️
                </span>

                <span className="text-2xl text-[#D4AF37]">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}  