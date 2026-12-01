import { Link } from "react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.2,
        },
    },
    };

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 30,
        filter: "blur(8px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
        },
    },
    };

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="
      relative min-h-[calc(100svh-4rem)]
      flex items-center overflow-hidden
      bg-background
    ">

      {/* BACKGROUND IMAGE */}
      <div
        className="
          absolute inset-0
          bg-cover bg-center bg-no-repeat
          pointer-events-none
        "
        style={{
          backgroundImage: "url('/images/hero/djLive.jpeg')"
        }}
      />

      {/* DARK OVERLAYS */}
      <div className="
        absolute inset-0 pointer-events-none
        bg-gradient-to-r
        from-background via-background/75 to-background/30
      " />

      <div className="
        absolute inset-0 pointer-events-none
        bg-gradient-to-t
        from-background via-transparent to-background/20
      " />

      {/* CONTENT */}
      <motion.div
        className="
            relative z-10
            max-w-7xl w-full mx-auto
            px-5 sm:px-6
            pt-20 pb-32 sm:py-28
        "
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        >
        <div className="max-w-4xl">

            {/* TAGLINE */}
            <motion.p
            variants={itemVariants}
            className="
                font-mono text-primary
                text-xs md:text-sm
                tracking-[0.3em] uppercase
                mb-6
            "
            >
            {t("hero.tagline")}
            </motion.p>

            {/* TITLE */}
            <motion.h1
            variants={itemVariants}
            className="
                font-display uppercase
                text-6xl sm:text-7xl md:text-8xl lg:text-9xl
                leading-[0.9]
                tracking-tight
            "
            >
            INTO THE
            <br />
            <span className="text-primary">
                DARKNESS
            </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
            variants={itemVariants}
            className="
                mt-8 max-w-lg
                text-muted-foreground
                text-sm md:text-base
                leading-relaxed
            "
            >
            {t("hero.description")}
            </motion.p>

            {/* BUTTONS */}
            <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 mt-10"
            >
            <Link
                to="/#music"
                className="
                inline-flex items-center gap-3
                bg-primary text-primary-foreground
                px-7 py-4
                text-xs font-bold uppercase tracking-widest
                hover:bg-white transition-colors
                "
            >
                {t("hero.listen")}
                <ArrowUpRight size={17} />
            </Link>

            <Link
                to="/#contact"
                className="
                inline-flex items-center gap-3
                border border-white/30
                px-7 py-4
                text-xs font-bold uppercase tracking-widest
                hover:border-primary hover:text-primary
                transition-colors
                "
            >
                {t("hero.booking")}
            </Link>
            </motion.div>

        </div>
        </motion.div>

      {/* BOTTOM INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="
            absolute bottom-8 left-1/2 -translate-x-1/2
            flex flex-col items-center gap-3
            text-muted-foreground
        "
        >
        <span className="
            font-mono text-[10px]
            tracking-[0.25em] uppercase
        ">
            {t("hero.scroll")}
        </span>

        <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
            }}
        >
            <ArrowDown size={17} className="text-primary" />
        </motion.div>
        </motion.div>

    </section>
  );
}
