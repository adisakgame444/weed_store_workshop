import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Facebook, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

const ContactFooter = () => {
  return (
    <div className="w-full bg-gradient-to-r from-green-50 via-white to-green-50 py-1">
      <div className="w-full px-2">
        <Card className="w-full rounded-lg shadow-sm border border-green-100 bg-white/90 backdrop-blur-sm">
          <CardContent className="p-2 text-center">
            {/* หัวข้อ */}
            <h2 className="text-sm md:text-base lg:text-lg font-bold text-green-700 mb-1">
              ติดต่อเราได้ที่นี่
            </h2>

            {/* ข้อมูลติดต่อ */}
            {/* <div className="flex justify-center gap-2 flex-wrap mb-2 text-[11px] md:text-sm lg:text-base text-gray-700">
              <div className="flex items-center gap-1 hover:text-green-600 transition">
                <Mail className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                <span>tangmixxkm@gmail.com</span>
              </div>
              <div className="flex items-center gap-1 hover:text-green-600 transition">
                <MessageCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                <span>@yourlineid</span>
              </div>
              <div className="flex items-center gap-1 hover:text-green-600 transition">
                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                <span>กรุงเทพมหานคร</span>
              </div>
            </div> */}

            <div className="flex justify-center gap-2 flex-wrap mb-2 text-[11px] md:text-sm lg:text-base text-gray-700">
              <div className="flex items-center gap-1 hover:text-blue-600 transition">
                <Mail className="w-3 h-3 md:w-4 md:h-4 text-blue-500" />
                <span>tangmixxkm@gmail.com</span>
              </div>
              <div className="flex items-center gap-1 hover:text-cyan-600 transition">
                <MessageCircle className="w-3 h-3 md:w-4 md:h-4 text-cyan-500" />
                <span>@yourlineid</span>
              </div>
              <div className="flex items-center gap-1 hover:text-red-600 transition">
                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-red-500" />
                <span>กรุงเทพมหานคร</span>
              </div>
            </div>

            {/* Facebook */}
            {/* <div className="flex justify-center">
              <a
                href="https://www.facebook.com/profile.php?id=61579149763038"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2 py-1 md:px-3 md:py-1.5 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-sm transition"
              >
                <Facebook className="w-3 h-3 md:w-4 md:h-4" />
                <span className="text-[11px] md:text-sm font-medium">
                  Facebook ของเรา
                </span>
              </a>
            </div> */}

            <div className="flex justify-center gap-3">
              {/* Facebook */}
              <Link
                href="https://www.facebook.com/profile.php?id=61579149763038"
                target="_blank"
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-sm transition"
              >
                <Facebook className="w-5 h-5 md:w-6 md:h-6" />
              </Link>

              {/* LINE */}
              <Link
                href="https://line.me/ti/p/yourlineid"
                target="_blank"
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-green-500 text-white hover:bg-green-600 shadow-sm transition"
              >
                <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
              </Link>

              {/* Instagram */}
              <Link
                href="https://www.instagram.com/yourusername"
                target="_blank"
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-pink-500 text-white hover:bg-pink-600 shadow-sm transition"
              >
                <Instagram className="w-5 h-5 md:w-6 md:h-6" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContactFooter;
