import React from "react";
import { motion } from "framer-motion";
import facebook from "../assets/facebook.png";
import instagram from "../assets/instagram.png";
import twitter from "../assets/twitter.png";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Footer = () => {
  return (
    <motion.footer
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="bg-orange-50 text-gray-700"
    >
      <motion.div
        variants={container}
        className="max-w-7xl mx-auto px-6 py-12"
      >
        {/* كل الأعمدة هتتوزع عمودي في الموبايل و جنب بعض في الديسكتوب */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Quick Links */}
          <motion.div variants={item}>
            <h3 className="text-lg font-semibold mb-4 text-red-500">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to={"/"} className="hover:text-red-500 transition">Home</Link></li>
              <li><Link to={"/Menu"} className="hover:text-red-500 transition">Menu</Link></li>
              <li><Link to={"/About"} className="hover:text-red-500 transition">About Us</Link></li>
              <li><Link to={"/Contact-us"} className="hover:text-red-500 transition">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={item}>
            <h3 className="text-lg font-semibold mb-4 text-red-500">Contact Us</h3>
            <div className="flex gap-2 mb-2">
              <MapPin className="text-red-500 mt-1" />
              <div>
                <p>Zamalek – 26th of July Street, Cairo</p>
                <p>Korba – El Merghany Street, Heliopolis</p>
              </div>
            </div>
            <div className="flex gap-2 items-center mb-2">
              <Phone className="text-red-500" />
              <p>(+20) 155 256 8856</p>
            </div>
            <div className="flex gap-2 items-center">
              <Mail className="text-red-500" />
              <p>jovanijohn40@gmail.com</p>
            </div>
          </motion.div>

          {/* Opening Hours */}
          <motion.div variants={item}>
            <h3 className="text-lg font-semibold mb-4 text-red-500">Opening Hours</h3>
            <p>Mon - Fri: 11am - 10pm</p>
            <p>Sat - Sun: 10am - 11pm</p>
          </motion.div>

          {/* Follow Us */}
          <motion.div variants={item}>
            <h3 className="text-lg font-semibold mb-4 text-red-500">Follow Us</h3>
            <div className="flex space-x-5 items-center">
              <img src={facebook} alt="facebook" className="h-6 w-6 hover:scale-110 transition" />
              <img src={instagram} alt="instagram" className="h-6 w-6 hover:scale-110 transition" />
              <img src={twitter} alt="twitter" className="h-6 w-6 hover:scale-110 transition" />
            </div>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <motion.div variants={item} className="text-center text-sm text-gray-600 border-t border-gray-300 pt-6 mt-10">
          <p>
            &copy; {new Date().getFullYear()} Your{" "}
            <span className="text-red-500 font-semibold">Traple</span>J. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
