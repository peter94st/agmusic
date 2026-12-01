
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import image1 from "@/assets/gallery/party.jpeg";
import image2 from "@/assets/gallery/fest.jpeg";
import image3 from "@/assets/gallery/coco.jpeg";
import image4 from "@/assets/gallery/rat.jpeg";
import image5 from "@/assets/gallery/bendisiones.jpeg";
import image6 from "@/assets/gallery/drink.jpeg";
import image7 from "@/assets/gallery/gta.jpeg";
import image8 from "@/assets/gallery/dj.jpeg";

const images = [
  { id: 1, src: image1, alt: "DJ performing live", className: "lg:col-span-2 lg:row-span-2" },
  { id: 2, src: image2, alt: "Festival crowd", className: "" },
  { id: 3, src: image3, alt: "DJ equipment", className: "" },
  { id: 4, src: image4, alt: "Electronic music event", className: "" },
  { id: 5, src: image8, alt: "DJ performance", className: "" },
  { id: 6, src: image5, alt: "Live performance", className: "lg:col-span-2" },
  { id: 7, src: image6, alt: "Electronic music event", className: "" },
  { id: 8, src: image7, alt: "Electronic music event", className: "" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Gallery() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      (current - 1 + images.length) % images.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      (current + 1) % images.length
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      className="bg-background py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="mb-12 md:mb-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-[2px] bg-primary" />

            <p className="
              font-mono text-xs text-primary
              uppercase tracking-[0.25em]
            ">
              {t("gallery.label")}
            </p>
          </div>

          <h2 className="
            font-display uppercase
            text-5xl sm:text-6xl md:text-7xl
            leading-[0.95]
          ">
            {t("gallery.title")}
          </h2>
        </div>

        {/* Image grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="
            grid grid-cols-2 lg:grid-cols-4
            auto-rows-[160px] sm:auto-rows-[200px]
            lg:auto-rows-[240px]
            gap-3 sm:gap-4
          "
        >
          {images.map((image, index) => (
            <motion.button
              key={image.id}
              variants={imageVariants}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${t("gallery.openImage")} ${index + 1}`}
              className={`
                relative overflow-hidden
                bg-secondary group cursor-pointer
                text-left
                ${image.className}
              `}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="
                  w-full h-full object-cover
                  opacity-80
                  group-hover:opacity-100
                  group-hover:scale-105
                  transition-all duration-700
                "
              />

              <div className="
                absolute inset-0
                bg-gradient-to-t
                from-background/40 to-transparent
                pointer-events-none
              " />

            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="
              fixed inset-0 z-[100]
              bg-black/95 backdrop-blur-sm
              flex items-center justify-center
              p-4 sm:p-8
            "
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={t("gallery.lightboxTitle")}
              onClick={(event) => event.stopPropagation()}
              className="
                relative w-full max-w-6xl
                flex items-center justify-center
              "
            >
              {/* Close */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t("gallery.close")}
                className="
                  absolute -top-12 right-0
                  text-white hover:text-primary
                  transition-colors
                "
              >
                <X size={28} />
              </button>

              {/* Previous */}
              <button
                type="button"
                onClick={showPrevious}
                aria-label={t("gallery.previous")}
                className="
                  absolute left-0 sm:-left-12 z-10
                  text-white hover:text-primary
                  transition-colors
                  bg-black/40 sm:bg-transparent
                  rounded-full p-2
                "
              >
                <ChevronLeft size={30} />
              </button>

              {/* Image */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[activeIndex].id}
                  src={images[activeIndex].src}
                  alt={images[activeIndex].alt}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="
                    max-h-[75svh] max-w-full
                    object-contain
                  "
                />
              </AnimatePresence>

              {/* Next */}
              <button
                type="button"
                onClick={showNext}
                aria-label={t("gallery.next")}
                className="
                  absolute right-0 sm:-right-12 z-10
                  text-white hover:text-primary
                  transition-colors
                  bg-black/40 sm:bg-transparent
                  rounded-full p-2
                "
              >
                <ChevronRight size={30} />
              </button>

              {/* Counter */}
              <span className="
                absolute -bottom-10 left-1/2
                -translate-x-1/2
                font-mono text-xs
                tracking-widest text-muted-foreground
              ">
                {String(activeIndex + 1).padStart(2, "0")}
                {" / "}
                {String(images.length).padStart(2, "0")}
              </span>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
