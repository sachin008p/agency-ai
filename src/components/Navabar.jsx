import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import assets from "../assets/assets";
import arrowIcon from "../assets/arrow_icon.svg";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";

const Navabar = ({ theme, setTheme }) => {
  const [sidebar, setSidebar] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blog", path: "/blog" },
    { name: "FAQ", path: "/faq" },
    { name: "Admin", path: "/admin" }
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-40 w-full px-4 sm:px-12 lg:px-24 xl:px-40 py-4 backdrop-blur-xl border-b border-gray-100 dark:border-gray-900 bg-white/70 dark:bg-[#030712]/70 flex justify-between items-center transition-colors duration-300"
    >
      {/* Logo */}
      <Link to="/" className="shrink-0">
        <img
          src={theme === "dark" ? assets.logo_dark : assets.logo}
          className="w-28 sm:w-36 transition-transform duration-300 hover:scale-[1.02]"
          alt="AGENCY.AI Logo"
        />
      </Link>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex items-center gap-7 text-sm font-semibold select-none">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `relative py-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                isActive
                  ? "text-indigo-600 dark:text-indigo-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-indigo-600 dark:after:bg-indigo-400"
                  : "text-gray-600 dark:text-gray-300"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Action CTA + Theme Switcher */}
      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />

        {/* Connect Button (Desktop Only) */}
        <Link
          to="/contact"
          className="text-xs sm:text-sm hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md shadow-indigo-500/10 hover:scale-[1.03] transition-all cursor-pointer"
        >
          Connect <img src={arrowIcon} width={12} alt="Arrow" />
        </Link>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setSidebar(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-gray-700 dark:text-white cursor-pointer"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {sidebar && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebar(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 bottom-0 right-0 z-50 w-72 bg-white dark:bg-[#0b0f19] border-l border-gray-100 dark:border-gray-900 shadow-2xl p-6 flex flex-col justify-between lg:hidden"
            >
              <div>
                {/* Drawer header */}
                <div className="flex justify-between items-center mb-10">
                  <img
                    src={theme === "dark" ? assets.logo_dark : assets.logo}
                    className="w-28"
                    alt="Logo"
                  />
                  <button
                    onClick={() => setSidebar(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors cursor-pointer text-gray-600 dark:text-gray-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col gap-4 text-base font-bold select-none">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      onClick={() => setSidebar(false)}
                      className={({ isActive }) =>
                        `py-2 transition-colors ${
                          isActive
                            ? "text-indigo-600 dark:text-indigo-400"
                            : "text-gray-700 dark:text-gray-300 hover:text-indigo-500"
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                  
                  {/* Contact Page explicit Link in Menu list */}
                  <NavLink
                    to="/contact"
                    onClick={() => setSidebar(false)}
                    className={({ isActive }) =>
                      `py-2 transition-colors ${
                        isActive
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-gray-700 dark:text-gray-300 hover:text-indigo-500"
                      }`
                    }
                  >
                    Contact
                  </NavLink>
                </div>
              </div>

              {/* Drawer Footer Connect */}
              <div className="border-t border-gray-150 dark:border-gray-900 pt-6">
                <Link
                  to="/contact"
                  onClick={() => setSidebar(false)}
                  className="w-full text-center py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-indigo-500/10 block"
                >
                  Connect Scoping Team
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navabar;