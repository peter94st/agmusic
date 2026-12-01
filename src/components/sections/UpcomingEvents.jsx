
import { ArrowUpRight, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

import events from "@/data/events";

export default function UpcomingEvents() {
  const { t } = useTranslation();

  return (
    <section
      id="events"
      className="bg-background py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="
          flex flex-col md:flex-row
          md:items-end justify-between
          gap-6 mb-12 md:mb-16
        ">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-[2px] bg-primary" />

              <p className="
                font-mono text-xs text-primary
                uppercase tracking-[0.25em]
              ">
                {t("events.label")}
              </p>
            </div>

            <h2 className="
              font-display uppercase
              text-5xl sm:text-6xl md:text-7xl
              leading-[0.95]
            ">
              {t("events.title")}
            </h2>
          </div>

          <p className="
            max-w-sm text-sm
            text-muted-foreground leading-relaxed
          ">
            {t("events.description")}
          </p>
        </div>

        {/* Events list */}
        <div className="border-t border-border">

          {events.length > 0 ? (
            events.map((event) => (
              <article
                key={event.id}
                className="
                  grid grid-cols-[72px_minmax(0,1fr)]
                  md:grid-cols-[100px_minmax(0,1fr)_auto]
                  gap-x-4 gap-y-4 md:gap-x-10
                  items-center
                  py-7 md:py-8
                  border-b border-border
                  group
                "
              >
                {/* Date */}
                <div className="flex flex-col items-start gap-1">
                  <span className="
                    font-display text-4xl md:text-5xl
                    text-primary leading-none
                  ">
                    {event.day}
                  </span>

                  <span className="
                    font-mono text-[10px] md:text-xs
                    text-muted-foreground tracking-wider
                  ">
                    {event.month} {event.year}
                  </span>
                </div>

                {/* Event information */}
                <div className="min-w-0">
                  <h3 className="
                    font-display text-xl sm:text-2xl md:text-3xl
                    uppercase tracking-wide
                    break-words
                    group-hover:text-primary transition-colors
                  ">
                    {event.name}
                  </h3>

                  <div className="
                    flex flex-wrap items-center gap-x-3 gap-y-2
                    mt-3 text-xs text-muted-foreground
                  ">
                    <span>{event.venue}</span>

                    <span className="
                      hidden sm:block w-1 h-1
                      rounded-full bg-primary
                    " />

                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {event.city}, {event.country}
                    </span>
                  </div>
                </div>

                {/* Tickets */}
                {event.ticketUrl && (
                  <a
                    href={event.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      col-start-2 md:col-start-auto
                      inline-flex items-center gap-3
                      text-xs font-bold uppercase tracking-widest
                      text-muted-foreground
                      hover:text-primary transition-colors
                      w-fit
                    "
                  >
                    {t("events.tickets")}
                    <ArrowUpRight size={17} />
                  </a>
                )}
              </article>
            ))
          ) : (
            <div className="
              py-16 md:py-20
              px-4
              flex flex-col items-center text-center
              border-b border-border"
            >
              <span className="
                font-mono text-primary
                text-xs tracking-[0.25em] uppercase
              ">
                {t("events.noEventsLabel")}
              </span>

              <h3 className="
                font-display text-3xl md:text-4xl
                uppercase mt-5
              ">
                {t("events.noEventsTitle")}
              </h3>

              <p className="
                max-w-md mt-4
                text-sm text-muted-foreground
                leading-relaxed
              ">
                {t("events.noEventsDescription")}
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
