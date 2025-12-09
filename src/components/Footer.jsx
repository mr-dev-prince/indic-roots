"use client";

import React, { useState } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ArrowRight,
  Heart,
  Loader,
  Lock,
} from "lucide-react";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import sendEmail from "@/lib/sendEmail";
import Link from "next/link";
import { notifyError, notifySuccess } from "@/lib/toast";

const SUBJECT = `
  Congratulations! You have subscribed to Indic Daily Newsletter.
`;

const MESSAGE = `
  You are successfully subscribed to Indic Daily Newsletter.
  We are happy to have you onboard. Looking forward to have you as our valuable reader.
`;

const Footer = () => {
  const { user } = useUser();
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async () => {
    if (!user?.emailAddresses[0]?.emailAddress || !user?.id) {
      return;
    }
    setSubscribing(true);
    try {
      const res = await axios.post("/api/newsletter/subscribe", {
        email: user?.emailAddresses[0]?.emailAddress,
        userId: user?.id,
        username: user?.fullName,
      });

      if (res.status == 201) {
        await sendEmail({
          subject: SUBJECT,
          email: res.data.data.email,
          username: user.fullName,
          message: MESSAGE,
        });
      }

      notifySuccess("Newsletter Subscribed !");
    } catch (error) {
      notifyError("Failed to Subscribe");
      console.log("Failed to subscribe");
    } finally {
      setSubscribing(false);
    }
  };

  const isAdmin =
    user?.emailAddresses[0]?.emailAddress == "chaurasiaprince065@gmail.com";

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 font-sans border-t border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-serif">
              <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white text-xl">
                V
              </div>
              <span className="text-2xl font-bold tracking-wide text-white">
                Indic Roots
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Celebrating the timeless legacy of India. From the snow-capped
              Himalayas to the serene backwaters, discover the soul of a nation.
            </p>
            <div>
              {isAdmin && (
                <Link
                  href={"/admin"}
                  className="flex gap-4 bg-gray-700/50 p-2 rounded-full border-2 px-5 border-gray-900/50 hover:scale-95 duration-150 w-fit"
                >
                  <Lock />
                  Admin
                </Link>
              )}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-orange-500">
              Quick Links
            </h3>
            <ul className="space-y-3 text-gray-400">
              {["Home", "History", "Culture", "Monuments", "Gallery"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-orange-500">
              Explore
            </h3>
            <ul className="space-y-3 text-gray-400">
              {[
                "North India",
                "South India",
                "East India",
                "West India",
                "Central India",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-orange-500">
              Stay Connected
            </h3>
            <p className="text-gray-400 mb-4">
              Get the latest stories of India`s heritage delivered to your
              inbox.
            </p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                disabled
                value={user?.emailAddresses[0]?.emailAddress || ""}
                placeholder="Your email address"
                className="bg-gray-800 border border-gray-700 text-gray-400 px-4 py-3 rounded focus:outline-none focus:border-orange-500 transition"
              />
              <button
                onClick={handleSubscribe}
                type="button"
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-3 rounded font-medium transition-colors flex items-center justify-center gap-2"
              >
                {subscribing ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Subscribe <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-800 my-8"></div>
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Indic Roots Project. All rights
            reserved.
          </div>
          <div className="flex space-x-6">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="text-gray-400 hover:text-orange-500 transition-colors transform hover:scale-110"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center text-gray-600 text-xs flex items-center justify-center gap-1">
          <span>Made with</span>
          <Heart size={12} className="text-red-500 fill-current" />
          <span>in India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
