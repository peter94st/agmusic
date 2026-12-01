
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

import djPortrait from "@/assets/about/guillenPortrait.jpeg";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function About() {
  const { t } = useTranslation();

  const characteristics = [
    "about.characteristic1",
    "about.characteristic2",
    "about.characteristic3",
  ];

  return (
    <section
      id="about"
      className="bg-card py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="
          grid grid-cols-1 lg:grid-cols-2
          gap-14 lg:gap-20 items-center
        ">

          {/* Portrait */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative max-w-md w-full mx-auto"
          >
            <div className="
              aspect-[4/5] overflow-hidden
              bg-secondary border border-border
            ">
              <img
                src={djPortrait}
                alt={t("about.imageAlt")}
                className="
                  w-full h-full object-cover
                  grayscale hover:grayscale-0
                  transition-all duration-700
                "
              />
            </div>

            <span className="
              absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5
              font-display text-6xl sm:text-7xl
              text-primary opacity-80
            ">
              NO.
            </span>
          </motion.div>

          {/* Biography */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            {/* Label */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 mb-7"
            >
              <span className="w-8 h-[2px] bg-primary" />

              <p className="
                font-mono text-xs text-primary
                uppercase tracking-[0.25em]
              ">
                {t("about.label")}
              </p>
            </motion.div>

            {/* Title */}
            <motion.h2
              variants={itemVariants}
              className="
                font-display uppercase
                text-5xl sm:text-6xl lg:text-7xl
                leading-[0.95]
              "
            >
              {t("about.title")}
            </motion.h2>

            {/* Paragraphs */}
            <motion.p
              variants={itemVariants}
              className="
                mt-8 text-sm md:text-base
                leading-relaxed text-muted-foreground
              "
            >
              {t("about.paragraph1")}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="
                mt-5 text-sm md:text-base
                leading-relaxed text-muted-foreground
              "
            >
              {t("about.paragraph2")}
            </motion.p>

            {/* Musical identity */}
            <motion.div
              variants={itemVariants}
              className="
                mt-10 pt-7
                border-t border-border
                grid grid-cols-1 sm:grid-cols-3
                gap-6 sm:gap-5
              "
            >
              {characteristics.map((item) => (
                <div key={item}>
                  <span className="
                    block w-5 h-[2px]
                    bg-primary mb-4
                  " />

                  <p className="
                    font-mono text-xs
                    uppercase tracking-wider
                    text-foreground
                  ">
                    {t(item)}
                  </p>
                </div>
              ))}
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
