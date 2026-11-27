"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ConferenceShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Video */}
          <div className="relative max-w-sm mx-auto md:mx-0">
            <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-800 shadow-2xl">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                loop
                muted
                playsInline
              >
                <source
                  src="/Conference Videos/aws-conference.mp4"
                  type="video/mp4"
                />
              </video>

              {!isPlaying && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <button
                    onClick={handlePlay}
                    className="group relative z-10"
                    aria-label="Play AWS conference video"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg
                        className="w-6 h-6 md:w-8 md:h-8 text-[#5e17eb] ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
                  </button>
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/70 text-xs md:text-sm z-10">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  Conference Footage
                </span>
                <span>AWS, Jakarta</span>
              </div>

              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#5e17eb] to-[#ffdd27] rounded-2xl opacity-20 blur-sm -z-10" />
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-[#ffdd27] font-semibold mb-2">
              Trusted by Industry Leaders
            </p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
              Powering Conferences Across Indonesia
            </h2>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              From multi-track keynotes to simultaneous translation — we&apos;ve
              delivered crystal-clear audio to Indonesia&apos;s biggest
              international conferences.
            </p>

            {/* Logos */}
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="bg-white rounded-xl p-4 shadow-lg">
                <Image
                  src="/Conference Videos/aws-logo.png"
                  alt="AWS"
                  width={80}
                  height={40}
                  className="h-7 md:h-8 w-auto"
                />
              </div>
              <div className="bg-white rounded-xl p-4 shadow-lg">
                <Image
                  src="/Conference Videos/ibm-logo.png"
                  alt="IBM"
                  width={80}
                  height={40}
                  className="h-7 md:h-8 w-auto"
                />
              </div>
              <div className="bg-white rounded-xl p-4 shadow-lg">
                <Image
                  src="/Conference Videos/salesforce-logo.png"
                  alt="Salesforce"
                  width={100}
                  height={40}
                  className="h-7 md:h-8 w-auto"
                />
              </div>
              <div className="bg-white rounded-xl p-4 shadow-lg">
                <Image
                  src="/Conference Videos/epson-logo.png"
                  alt="EPSON"
                  width={80}
                  height={40}
                  className="h-7 md:h-8 w-auto"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-[#ffdd27]">
                  1,100+
                </p>
                <p className="text-white/60 text-sm">Headsets Delivered</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-[#ffdd27]">
                  4
                </p>
                <p className="text-white/60 text-sm">Global Brands</p>
              </div>
            </div>

            <Link
              href="/conferences"
              className="inline-flex items-center gap-2 bg-[#5e17eb] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#4a0ea8] transition-colors"
            >
              See Our Conference Solutions
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
