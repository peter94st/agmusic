
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Music2,
} from "lucide-react";

import instagramIcon from "@/assets/icon/instagramIcon.png";
import CustomIcon from "../layout/CustomIcon";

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

export default function Contact() {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    event: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Booking request - ${form.event || "New enquiry"}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nEvent: ${form.event}\n\n${form.message}`
    );

    window.location.href =
      `mailto:booking@nocturn.com?subject=${subject}&body=${body}`;
  };

  const inputClass = `
    w-full bg-background
    border border-border
    px-4 py-4
    text-sm text-foreground
    placeholder:text-muted-foreground
    outline-none
    focus:border-primary
    focus-visible:ring-1 focus-visible:ring-primary
    transition-colors
  `;

  return (
    <section
      id="contact"
      className="bg-card py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-[2px] bg-primary" />

            <p className="
              font-mono text-xs text-primary
              uppercase tracking-[0.25em]
            ">
              {t("contact.label")}
            </p>
          </div>

          <h2 className="
            font-display uppercase
            text-5xl sm:text-6xl md:text-7xl lg:text-8xl
            leading-[0.9]
            max-w-5xl
          ">
            {t("contact.title")}
          </h2>
        </motion.div>

        <div className="
          grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr]
          gap-14 lg:gap-24
        ">

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-6"
          >

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              <div>
                <label
                  htmlFor="contact-name"
                  className="
                    block font-mono text-xs
                    uppercase tracking-wider mb-3
                  "
                >
                  {t("contact.name")}
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("contact.namePlaceholder")}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="
                    block font-mono text-xs
                    uppercase tracking-wider mb-3
                  "
                >
                  {t("contact.email")}
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t("contact.emailPlaceholder")}
                  className={inputClass}
                  required
                />
              </div>

            </div>

            <div>
              <label
                htmlFor="contact-event"
                className="
                  block font-mono text-xs
                  uppercase tracking-wider mb-3
                "
              >
                {t("contact.event")}
              </label>

              <input
                id="contact-event"
                type="text"
                name="event"
                value={form.event}
                onChange={handleChange}
                placeholder={t("contact.eventPlaceholder")}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="
                  block font-mono text-xs
                  uppercase tracking-wider mb-3
                "
              >
                {t("contact.message")}
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t("contact.messagePlaceholder")}
                rows={5}
                className={`${inputClass} resize-none`}
                required
              />
            </div>

            <button
              type="submit"
              className="
                inline-flex items-center gap-4
                bg-primary text-primary-foreground
                px-7 sm:px-8 py-4
                text-xs font-bold uppercase tracking-widest
                hover:bg-white transition-colors
                focus-visible:outline-2
                focus-visible:outline-primary
                focus-visible:outline-offset-4
              "
            >
              {t("contact.submit")}
              <ArrowUpRight size={17} />
            </button>

          </motion.form>

          {/* Contact information */}
          <motion.aside
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col"
          >

            <div>
              <h3 className="font-display text-3xl uppercase mb-5">
                {t("contact.bookingTitle")}
              </h3>

              <p className="
                text-sm text-muted-foreground
                leading-relaxed
              ">
                {t("contact.description")}
              </p>
            </div>

            <div className="mt-10 space-y-7">

              {/* Email */}
              <a
                href="mailto:booking@nocturn.com"
                className="flex items-center gap-4 group"
              >
                <Mail className="text-primary shrink-0" size={20} />

                <div>
                  <p className="
                    font-mono text-[10px]
                    text-muted-foreground uppercase tracking-widest
                  ">
                    Email
                  </p>

                  <p className="
                    text-sm break-all
                    group-hover:text-primary transition-colors
                  ">
                    booking@nocturn.com
                  </p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <CustomIcon
                  source={instagramIcon}
                  alt="Instagram"
                  size={6}
                  invert={true}
                />

                <div>
                  <p className="
                    font-mono text-[10px]
                    text-muted-foreground uppercase tracking-widest
                  ">
                    Instagram
                  </p>

                  <p className="
                    text-sm
                    group-hover:text-primary transition-colors
                  ">
                    Instagram
                  </p>
                </div>
              </a>

              {/* SoundCloud */}
              <a
                href="https://soundcloud.com/wyldhearts"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <Music2 className="text-primary shrink-0" size={20} />

                <div>
                  <p className="
                    font-mono text-[10px]
                    text-muted-foreground uppercase tracking-widest
                  ">
                    SoundCloud
                  </p>

                  <p className="
                    text-sm
                    group-hover:text-primary transition-colors
                  ">
                    SoundCloud
                  </p>
                </div>
              </a>

            </div>
          </motion.aside>

        </div>
      </div>
    </section>
  );
}
