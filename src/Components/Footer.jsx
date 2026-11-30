"use client";

import Link from "next/link";
import { FaFacebookF, FaStripe } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#0B1220] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <Link href="/" className="text-3xl font-extrabold text-white">
              Ticket<span className="text-[#0F766E]">Bari</span>
            </Link>
            <p className="text-gray-400 text-sm leading-7 mt-4 max-w-xs">
              Book bus, train, launch & flight tickets easily. Travel smarter,
              faster and more comfortably with TicketBari.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-[#F97316] transition">Home</Link></li>
              <li><Link href="/all-tickets" className="hover:text-[#F97316] transition">All Tickets</Link></li>
              <li><Link href="/contact" className="hover:text-[#F97316] transition">Contact Us</Link></li>
              <li><Link href="/about" className="hover:text-[#F97316] transition">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Contact Info</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <MdEmail className="text-[#0F766E] text-xl" />
                <a href="mailto:support@ticketbari.com" className="hover:text-[#F97316] transition">
                  support@ticketbari.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MdPhone className="text-[#0F766E] text-xl" />
                <a href="tel:+8801700000000" className="hover:text-[#F97316] transition">
                  +880 1700-000000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaFacebookF className="text-[#0F766E] text-lg" />
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#F97316] transition">
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Payment Methods</h3>
            <div className="flex flex-wrap gap-3 items-center">
              <div className="bg-white rounded-lg px-4 py-3 flex items-center gap-2">
                <FaStripe className="text-[#635BFF] text-3xl" />
                <span className="text-[#0F172A] font-bold text-sm">Stripe</span>
              </div>
              <div className="bg-white rounded-lg px-4 py-3 text-[#0F172A] font-bold text-sm">
                VISA
              </div>
              <div className="bg-white rounded-lg px-4 py-3 text-[#0F172A] font-bold text-sm">
                Mastercard
              </div>
            </div>
            <p className="text-gray-500 text-xs mt-4">
              Secure and convenient online payments.
            </p>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© 2025 TicketBari. All rights reserved.</p>
          <p>Made for easier journeys <span className="text-[#F97316]">♥</span></p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;