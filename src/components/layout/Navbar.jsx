import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import {
  Languages,
  ChevronDown,
  Menu,
  X
} from "lucide-react";

import logo from "@/assets/icon/logo-AG-white.svg";
import CustomIcon from "./CustomIcon";

const navLinks = [
  { label: "music", id: "music" },
  { label: "events", id: "events" },
  { label: "about", id: "about" },
  { label: "gallery", id: "gallery" },
  { label: "contact", id: "contact" }
];

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const languageRef = useRef(null);

  const currentLanguage = i18n.resolvedLanguage || "es";

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    setLanguageOpen(false);
    setMobileOpen(false);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setLanguageOpen(false);
  };

  // Cerrar el selector al pulsar fuera o presionar Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target)
      ) {
        setLanguageOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="
      sticky top-0 z-50
      bg-background/95 backdrop-blur-md
      border-b border-border
    ">
      <nav className="
        max-w-7xl mx-auto
        h-16 sm:h-20
        px-4 sm:px-6
        flex items-center justify-between
      ">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex items-center gap-2 font-display tracking-wide"
        >
          <CustomIcon source={logo} alt="Logo A. Guillén" size={20} />

          <span className="text-lg sm:text-xl md:text-2xl whitespace-nowrap">
            A.GUILLEN-MUSIC<span className="text-primary">.</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-7">

          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={`/#${link.id}`}
                className="
                  text-xs font-semibold uppercase
                  tracking-wider text-muted-foreground
                  hover:text-primary transition-colors
                "
              >
                {t(`navbar.${link.label}`)}
              </Link>
            ))}
          </div>

          {/* LANGUAGE SELECTOR */}
          <div className="relative" ref={languageRef}>
            <button
              type="button"
              onClick={() => setLanguageOpen(!languageOpen)}
              aria-expanded={languageOpen}
              aria-haspopup="true"
              aria-label={t("navbar.selectLanguage", {
                defaultValue: "Select language"
              })}
              className="
                flex items-center gap-2
                text-sm font-mono
                hover:text-primary transition-colors
              "
            >
              <Languages size={17} />
              {currentLanguage.toUpperCase()}
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  languageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {languageOpen && (
              <div className="
                absolute right-0 top-full mt-3
                w-36 p-1
                bg-card border border-border
                rounded-md shadow-xl
              ">
                {["es", "en"].map((lang) => (
                  <button
                    type="button"
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={`
                      w-full text-left px-3 py-2
                      text-xs font-mono uppercase
                      rounded-sm transition-colors
                      ${
                        currentLanguage === lang
                          ? "text-primary bg-secondary"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }
                    `}
                  >
                    {lang === "es" ? "Español" : "English"}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* BOOKING */}
          <Link
            to="/#contact"
            className="
              px-5 py-3
              border border-primary
              text-primary text-xs font-bold
              tracking-wider uppercase
              hover:bg-primary hover:text-primary-foreground
              transition-colors
            "
          >
            {t("navbar.booking")} ↗
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          className="lg:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X size={25} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Menu size={25} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25 }
            }}
            className="
              lg:hidden overflow-hidden
              border-t border-border
              bg-background
            "
          >
            <div className="px-6 py-6 flex flex-col gap-6">

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.08 + index * 0.06
                  }}
                >
                  <Link
                    to={`/#${link.id}`}
                    onClick={closeMenus}
                    className="
                      block text-sm uppercase tracking-widest
                      text-muted-foreground
                      hover:text-primary transition-colors
                    "
                  >
                    {t(`navbar.${link.label}`)}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="border-t border-border pt-5"
              >
                <p className="text-muted-foreground font-mono text-xs mb-3">
                  {t("navbar.selectLanguage", {
                    defaultValue: "Language"
                  })}
                </p>

                <div className="flex gap-5">
                  {["es", "en"].map((lang) => (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => changeLanguage(lang)}
                      className={`
                        text-sm font-mono
                        ${currentLanguage === lang
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                        }
                      `}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                <Link
                  to="/#contact"
                  onClick={closeMenus}
                  className="
                    block bg-primary text-primary-foreground
                    text-center py-4
                    text-xs font-bold uppercase tracking-widest
                  "
                >
                  {t("navbar.booking")} ↗
                </Link>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
