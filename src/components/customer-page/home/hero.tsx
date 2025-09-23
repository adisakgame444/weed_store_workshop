"use client";

import {
  Cannabis,
  Gift,
  ShieldCheck,
  Sparkles,
  Store,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const heroImage = [
  "/images/TK-image1.jpg",
  "/images/TK-image2.jpg",
  "/images/TK-image3.jpg",
];

const heroImages = [
  "/images/game-image1.jpg",
  "/images/game-image2.jpg",
  // '/images/game-image.jpg'
];

export const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 4995,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          loop
          speed={800}
        >
          {heroImages.map((src, index) => (
            <SwiperSlide key={index}>
              <div
                className="w-full h-screen bg-no-repeat bg-cover"
                style={{
                  backgroundImage: `url(${src})`,
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] z-10" />
      </div>
      <div className="container mx-auto relative px-4 pt-4 pb-8 md:pt-12 md:pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3 px-5 py-2 mb-6 rounded-full bg-gradient-to-r from-green-200 via-green-100 to-green-200 shadow-md ring-1 ring-green-400/30 backdrop-blur-sm">
              <Cannabis size={18} className="text-green-600 animate-bounce" />
              <span className="text-sm font-medium text-green-900">
                ยินดีต้อนรับสู่เว็บไซต์ DOAG THAI
              </span>
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white/80">
                ช็อปสินค้าสายเขียว
                <br />
                <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500 bg-clip-text text-transparent">
                  ราคาคุ้มค่า
                </span>
              </h1>
              <p className="text-sm font-medium md:text-lg text-white/75">
                มีบริการครบ
              </p>
              <p className="flex items-center justify-center gap-2 text-sm md:text-base font-medium text-white">
                <Sparkles className="w-4 h-4 text-green-500 animate-pulse" />
                <span>พร้อมระบบฝากขายสินค้าของท่านอย่างมืออาชีพ</span>
                <Sparkles className="w-4 h-4 text-green-500 animate-pulse" />
              </p>

              {/* <div className="flex items-center justify-center gap-0.5 md:gap-6 mt-6 text-center flex-wrap"> */}
              <div className="flex items-center justify-center gap-0.5 mt-6 text-center flex-wrap gap-3-custom">
                {/* Box 1 */}
                <div className="flex flex-col items-center space-y-1 w-20 md:w-28">
                  <div className="w-6 h-6 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-red-500">
                    <ShieldCheck className="w-3 h-3 md:w-6 md:h-6 text-green-500" />
                  </div>
                  <h3 className="text-[10px] md:text-xs font-bold text-white">
                    ปลอดภัยหายห่วง
                  </h3>
                  <p className="text-[7px] md:text-[11px] text-white/70">
                    ไว้วางใจกว่า 7 ปี
                  </p>
                </div>

                {/* Box 2 */}
                <div className="flex flex-col items-center space-y-1 w-20 md:w-28">
                  <div className="w-6 h-6 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-red-500">
                    <Zap className="w-3 h-3 md:w-6 md:h-6 text-yellow-500" />
                  </div>
                  <h3 className="text-[10px] md:text-xs font-bold text-white">
                    รวดเร็วไม่กี่คลิก
                  </h3>
                  <p className="text-[7px] md:text-[11px] text-white/70">
                    ได้รับสินค้าทันที
                  </p>
                </div>

                {/* Box 3 */}
                <div className="flex flex-col items-center space-y-1 w-20 md:w-28">
                  <div className="w-6 h-6 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-red-500">
                    <Gift className="w-3 h-3 md:w-6 md:h-6 text-pink-500" />
                  </div>
                  <h3 className="text-[10px] md:text-xs font-bold text-white">
                    ประหยัดคุ้มค่า
                  </h3>
                  <p className="text-[7px] md:text-[11px] text-white/70">
                    ส่วนลดพิเศษเพื่อคุณ
                  </p>
                </div>

                {/* Box 4 */}
                <div className="flex flex-col items-center space-y-1 w-20 md:w-28">
                  <div className="w-6 h-6 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-red-500">
                    <Store className="w-3 h-3 md:w-6 md:h-6 text-orange-500" />
                  </div>
                  <h3 className="text-[10px] md:text-xs font-bold text-white">
                    สะดวกสบาย
                  </h3>
                  <p className="text-[7px] md:text-[11px] text-white/70">
                    ไม่ต้องเดินทาง
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="block relative">
            <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-xl shadow-md">
              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop
                speed={800}
                className="w-full h-full"
              >
                {heroImage.map((src, i) => (
                  <SwiperSlide key={i}>
                    <div className="relative w-full h-full z-10 mx-auto box-slide-left-sync">
                      <Image
                        src={src}
                        alt={`Hero image ${i}`}
                        fill
                        className="rounded-lg shadow-lg object-cover"
                        priority={i === 0}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
