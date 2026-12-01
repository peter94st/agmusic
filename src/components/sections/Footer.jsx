
import { Link } from "react-router";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const navLinks = [
  { id: "music", label: "music" },
  { id: "events", label: "events" },
  { id: "about", label: "about" },
  { id: "gallery", label: "gallery" },
  { id: "contact", label: "contact" },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-background border-t border-border">

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">

        {/* Main footer */}
        <div className="
          grid grid-cols-1 md:grid-cols-3
          gap-12 md:gap-8
        ">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              to="/"
              className="font-display text-4xl tracking-wide"
            >
              NOCTURN<span className="text-primary">.</span>
            </Link>

            <p className="
              mt-5 max-w-xs
              text-sm text-muted-foreground
              leading-relaxed
            ">
              {t("footer.description")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="
              font-mono text-xs
              uppercase tracking-[0.2em]
              text-primary mb-6
            ">
              {t("footer.navigation")}
            </h3>

            <nav className="flex flex-col items-start gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={`/#${link.id}`}
                  className="
                    text-sm uppercase tracking-wider
                    text-muted-foreground
                    hover:text-primary
                    transition-colors
                  "
                >
                  {t(`navbar.${link.label}`)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div>
            <h3 className="
              font-mono text-xs
              uppercase tracking-[0.2em]
              text-primary mb-6
            ">
              {t("footer.follow")}
            </h3>

            <div className="flex flex-col items-start gap-4">

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex items-center gap-2
                  text-sm text-muted-foreground
                  hover:text-primary transition-colors
                "
              >
                Instagram <ArrowUpRight size={14} />
              </a>

              <a
                href="https://soundcloud.com/wyldhearts"
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex items-center gap-2
                  text-sm text-muted-foreground
                  hover:text-primary transition-colors
                "
              >
                SoundCloud <ArrowUpRight size={14} />
              </a>

              <a
                href="https://youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex items-center gap-2
                  text-sm text-muted-foreground
                  hover:text-primary transition-colors
                "
              >
                YouTube <ArrowUpRight size={14} />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="
          mt-16 pt-7
          border-t border-border
          flex flex-col sm:flex-row
          justify-between items-center
          gap-5
        ">

          <p className="
            font-mono text-[10px]
            text-muted-foreground
            uppercase tracking-widest
          ">
            © {new Date().getFullYear()} NOCTURN. {t("footer.rights")}
          </p>

          <button
            onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth",
            })}
            className="
              inline-flex items-center gap-3
              font-mono text-[10px]
              uppercase tracking-widest
              text-muted-foreground
              hover:text-primary transition-colors
            "
          >
            {t("footer.backToTop")}
            <ArrowUp size={15} />
          </button>

        </div>

      </div>
    </footer>
  );
}
