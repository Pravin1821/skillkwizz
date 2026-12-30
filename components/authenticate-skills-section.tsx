"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const leftImages = [
  {
    src: "/images/homepage/skills_1.png",
    alt: "Professional working at night",
  },
  {
    src: "/images/homepage/skills_2.png",
    alt: "Professional in tech environment",
  },
];

const rightImages = [
  {
    src: "/images/homepage/skills_3.png",
    alt: "Professional at workstation",
  },
  {
    src: "/images/homepage/skills_4.png",
    alt: "Business professional looking at digital interface",
  },
];

export default function AuthenticateSkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-12 md:py-16 bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left side images - both fully visible side-by-side */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            {leftImages.map((img, idx) => (
              <motion.div
                key={img.src}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: idx * 0.12 }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
                className="flex items-center justify-center"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={350}
                  height={500}
                  className="w-full h-auto max-h-[280px] object-contain"
                />
              </motion.div>
            ))}
          </div>

          {/* Center content */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.1 }
            }
            className="lg:col-span-4 text-center px-2"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side images - both fully visible side-by-side */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            {rightImages.map((img, idx) => (
              <motion.div
                key={img.src}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: 0.15 + idx * 0.12 }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
                className="flex items-center justify-center"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={350}
                  height={500}
                  className="w-full h-auto max-h-[280px] object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
