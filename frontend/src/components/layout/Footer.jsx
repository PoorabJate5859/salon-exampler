import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import { salonData } from "../../mock";

const Footer = () => {
  return (
    <footer
      className="py-10 sm:py-12 md:py-16"
      style={{ backgroundColor: "#1e1919" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-10 md:mb-12">
          {/* BRAND */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white">
              {salonData.name}
            </h3>
            <p className="mb-6 text-sm sm:text-base text-[#bbb5ae]">
              Your trusted destination for premium beauty and grooming services.
            </p>

            <div className="flex gap-3">
              <a
                href={salonData.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 md:hover:scale-110"
                style={{ backgroundColor: "#61525a" }}
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>

              <a
                href={salonData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 md:hover:scale-110"
                style={{ backgroundColor: "#61525a" }}
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>

              <a
                href={salonData.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 md:hover:scale-110"
                style={{ backgroundColor: "#61525a" }}
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Contact Us</h4>
            <div className="space-y-3 text-sm sm:text-base text-[#bbb5ae]">
              <a
                href={`tel:${salonData.phone}`}
                className="flex items-start gap-3 hover:opacity-70"
              >
                <Phone className="w-5 h-5 mt-0.5" />
                <span>{salonData.phone}</span>
              </a>

              <a
                href={`mailto:${salonData.email}`}
                className="flex items-start gap-3 hover:opacity-70"
              >
                <Mail className="w-5 h-5 mt-0.5" />
                <span>{salonData.email}</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5" />
                <span>{salonData.address}</span>
              </div>
            </div>
          </div>

          {/* HOURS */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Opening Hours</h4>
            <div className="space-y-3 text-sm sm:text-base text-[#bbb5ae]">
              <div className="flex gap-3">
                <Clock className="w-5 h-5 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Mon – Fri</p>
                  <p>{salonData.hours.weekdays}</p>
                </div>
              </div>

              <div className="ml-8">
                <p className="text-white font-medium">Saturday</p>
                <p>{salonData.hours.saturday}</p>
              </div>

              <div className="ml-8">
                <p className="text-white font-medium">Sunday</p>
                <p>{salonData.hours.sunday}</p>
              </div>
            </div>
          </div>

          {/* MAP */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Find Us</h4>

            <div className="w-full h-[220px] sm:h-[260px] rounded-lg overflow-hidden shadow-xl bg-gray-700 transition-all md:hover:scale-105">
              <iframe
                src={salonData.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Salon Location"
              />
            </div>

            <a
              href={salonData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-center py-2 px-4 rounded-lg font-medium text-sm sm:text-base transition-all hover:opacity-80 active:scale-95"
              style={{ backgroundColor: "#61525a", color: "white" }}
            >
              View on Google Maps
            </a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-6 border-t border-[#61525a]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-[#bbb5ae]">
            <p>
              © {new Date().getFullYear()} {salonData.name}. All rights
              reserved.
            </p>

            <div className="flex gap-6">
              <button className="hover:text-white transition-colors">
                Privacy Policy
              </button>
              <button className="hover:text-white transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
