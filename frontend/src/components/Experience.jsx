import React, { useCallback, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Section from "./Section";
import { EASE_OUT } from "../lib/motion";

// Newest first, so reading down the timeline walks back through the
// promotions to where it started.
const roles = [
  {
    title: "CRM Developer",
    company: "Manentia Enterprise Support PH Inc.",
    location: "Clark, Pampanga, Philippines",
    start: "Nov 2026",
    end: "Present",
    points: [
      "Build automated daily bank feeds that pull statements through the Revolut Business API and an in-house EBICS client, filing them in Zoho WorkDrive and posting them straight to the accounting software.",
      "Maintain the Azure-hosted MCP connectors, REST API integrations and Deluge functions that connect Zoho CRM with the firm's email, accounting, document and third-party data platforms.",
      "Continue developing the Python FIX 4.4 order-routing service to a private bank, extending session handling and the simulator test suite.",
    ],
  },
  {
    title: "CRM Developer Associate",
    company: "Manentia Enterprise Support PH Inc.",
    location: "Clark, Pampanga, Philippines",
    start: "Jun 2026",
    end: "Oct 2026",
    points: [
      "Delivered MCP connectors on Azure that give AI assistants Microsoft Graph mail search and Purview eDiscovery under per-user OAuth 2.0 and audit logging.",
      "Engineered a FIX 4.4 order-routing service in Python to a private bank's Rules of Engagement, with mutual TLS, session recovery and a simulator test suite.",
      "Automated client reports and investment proposals in Zoho CRM with Deluge and Writer templates.",
    ],
  },
  {
    title: "IT Intern (On-the-Job Training)",
    company: "Manentia Enterprise Support PH Inc.",
    location: "Clark, Pampanga, Philippines",
    start: "Feb 2026",
    end: "May 2026",
    points: [
      "Built the Zoho Writer templates and Deluge functions that generate Financial Planning Reports and investment proposals from CRM records.",
      "Extended proposal automation across six investment providers and fixed Writer rendering faults: chart limits, page breaks and blank pages.",
      "Assisted API integration testing: authentication, request construction and returned data.",
    ],
  },
];

/**
 * One stop on the line. It counts as reached once its milestone passes the
 * middle of the viewport, the same point the drawn line runs to, so the circle
 * fills as the line arrives and empties again on the way back up.
 *
 * The pinned column follows the last stop reached. It used to follow
 * whichever stop sat in a band across the middle of the screen, a second
 * signal that could disagree with the circles: the last stop's circle filled
 * while its text stayed dimmed and the column showed the role before it.
 */
const Stop = ({ role, index, active, reached, onReached }) => {
  const markRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: markRef,
    offset: ["start center", "end center"],
  });
  useMotionValueEvent(scrollYProgress, "change", (value) =>
    onReached(index, value > 0),
  );

  return (
    <article
      id={`role-${index}`}
      className="pb-14 last:pb-0 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center lg:pb-0"
    >
      <div className="relative">
        {/* The milestone, centred on the line. Outside the dimmed block, so a
            stop already passed keeps its filled circle. */}
        <span
          ref={markRef}
          aria-hidden="true"
          className={`absolute top-[0.2rem] -left-[calc(2rem+6px)] h-3 w-3 rounded-full border-2 transition-[background-color,border-color,box-shadow,transform] duration-300 md:-left-[calc(2.5rem+6px)] ${
            reached
              ? "scale-110 border-accent bg-accent shadow-[0_0_0_5px_var(--accent-soft)]"
              : "border-line-strong bg-canvas"
          }`}
        />

        <div
          className={`transition-opacity duration-500 ${
            active ? "opacity-100" : "lg:opacity-55"
          }`}
        >
          <p className="font-mono text-xs tracking-[0.12em] text-faint uppercase">
            {role.start} - {role.end}
          </p>
          <h3 className="mt-2 text-xl leading-tight font-semibold tracking-[-0.015em] text-fg md:text-2xl">
            {role.title}
          </h3>
          <p className="mt-1 text-sm">
            <span className="text-accent">{role.company}</span>
            {/* Its own line on narrow screens, so it never breaks mid-name. */}
            <span className="mt-0.5 block text-muted sm:mt-0 sm:inline">
              <span className="hidden sm:inline"> · </span>
              {role.location}
            </span>
          </p>

          <ul className="mt-5 max-w-[64ch] space-y-4">
            {role.points.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-base leading-[1.7] text-fg/85 lg:text-[17px]"
              >
                <span aria-hidden="true" className="shrink-0 text-accent">
                  –
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
};

const Experience = () => {
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [reached, setReached] = useState(() => roles.map(() => false));
  const onReached = useCallback(
    (index, value) =>
      setReached((current) =>
        current[index] === value
          ? current
          : current.map((flag, i) => (i === index ? value : flag)),
      ),
    [],
  );
  // The last stop the line has reached; the first until it reaches any.
  const active = Math.max(0, reached.lastIndexOf(true));

  // Named edges: 0 when the timeline's top reaches the viewport centre, 1 when
  // its bottom does. Percentage offsets ("start 75%") do not parse into a usable
  // range here -- the value pins at 1 and the line never draws.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const jumpTo = (index) =>
    document.getElementById(`role-${index}`)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });

  const current = roles[active];

  return (
    <Section id="experience" title="Where I've worked">
      <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        {/* Pinned beside the timeline from lg: when the role being read began,
            large, and the path of promotions as steps. Below lg each stop carries its own
            dates, so this column is left out. */}
        <aside className="hidden lg:block">
          <div className="sticky top-[30vh]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              >
                <p className="text-[2.75rem] leading-none font-semibold tracking-[-0.03em] text-fg">
                  {current.start}
                </p>
                <p className="mt-3 text-xl leading-snug font-medium tracking-[-0.01em] text-fg/75">
                  to {current.end === "Present" ? "present" : current.end}
                </p>
              </motion.div>
            </AnimatePresence>

            <ol className="mt-8 border-t border-line pt-5">
              {roles.map((role, index) => (
                <li key={role.title}>
                  <button
                    type="button"
                    onClick={() => jumpTo(index)}
                    aria-current={index === active ? "step" : undefined}
                    className={`flex w-full items-baseline gap-3 py-1.5 text-left text-sm transition-colors ${
                      index === active
                        ? "text-fg"
                        : "text-faint hover:text-muted"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        index === active ? "text-accent" : ""
                      }`}
                    >
                      {String(roles.length - index).padStart(2, "0")}
                    </span>
                    {role.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div ref={timelineRef} className="relative pl-8 md:pl-10">
          {/* Track, then an accent rule drawn over it as the section scrolls. */}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-full w-px bg-line"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : drawn }}
            className="absolute top-0 left-0 h-full w-px origin-top bg-accent"
          />

          {roles.map((role, index) => (
            <Stop
              key={role.title}
              role={role}
              index={index}
              active={index === active}
              reached={reached[index]}
              onReached={onReached}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
