"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="w-full bg-white py-4 sm:py-6"
      aria-label="Featured SkillKwiz banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl bg-white shadow-lg border border-gray-100">
          {/* Slides track */}
          <div className="relative w-full">
            <div
              className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div
                  key={slide.title}
                  className="w-full shrink-0 flex flex-col bg-white"
                  aria-hidden={index !== currentSlide}
                >
                  {/* Full, uncropped banner image */}
                  <div className="relative w-full h-[220px] sm:h-[320px] md:h-[400px] lg:h-[440px] bg-white px-10 sm:px-14 pt-4">
                    <div className="relative w-full h-full">
                      <Image
                        src={slide.backgroundImage}
                        alt={slide.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 1200px"
                        className="object-contain object-center"
                        priority={index === 0}
                      />
                    </div>
                  </div>

                  {/* Aligned banner text below image so nothing obscures the artwork */}
                  <div className="text-center px-6 pt-3 pb-12 bg-white">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#00418d] mb-2">
                      {slide.title}
                    </h2>
                    <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto">
                      {slide.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-[42%] -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md border border-gray-200 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-[42%] -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md border border-gray-200 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all motion-reduce:transition-none ${
                  index === currentSlide
                    ? "bg-[#f73e5d] w-8"
                    : "bg-gray-300 hover:bg-gray-400 w-2.5"
                }`}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                aria-current={index === currentSlide ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
