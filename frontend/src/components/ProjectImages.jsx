import React, { useCallback, useEffect, useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { AnimatePresence, motion } from "framer-motion";
import ProjectDiagram from "./ProjectDiagram";

/**
 * The screenshot viewer inside a project's detail dialog: one image at a time,
 * arrows, a counter, and a thumbnail strip. Arrow keys page through it.
 *
 * A slide is either a picture ({ src, alt }) or, for client work, the drawn
 * request path ({ diagram, alt }), so a stock photo and its diagram page
 * through the same viewer.
 */
const ProjectImages = ({ images }) => {
  const [at, setAt] = useState(0);
  const count = images.length;

  const step = useCallback(
    (delta) => setAt((current) => (current + delta + count) % count),
    [count],
  );

  useEffect(() => {
    if (count < 2) return;

    const onKeyDown = (event) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count, step]);

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-canvas-2">
        <AnimatePresence mode="wait">
          {images[at].diagram ? (
            <motion.div
              key={`diagram-${at}`}
              role="img"
              aria-label={images[at].alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              // Side padding keeps the outer labels clear of the arrow
              // buttons, which sit over the slide's edges.
              className="bg-canvas-2 px-10 sm:px-12"
            >
              <ProjectDiagram
                {...images[at].diagram}
                height="h-[34vh] sm:h-[42vh]"
                large
              />
            </motion.div>
          ) : (
            <motion.img
              key={images[at].src}
              src={images[at].src}
              alt={images[at].alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="max-h-[34vh] w-full object-contain sm:max-h-[42vh]"
            />
          )}
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous screenshot"
              className="pressable absolute top-1/2 left-2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas/80 text-muted backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
            >
              <TbChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next screenshot"
              className="pressable absolute top-1/2 right-2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas/80 text-muted backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
            >
              <TbChevronRight />
            </button>
            <span className="absolute right-3 bottom-3 rounded-lg border border-line bg-canvas/85 px-2 py-1 font-mono text-[10px] text-muted backdrop-blur-sm">
              {at + 1} / {count}
            </span>
          </>
        )}
      </div>

      {/* The strip wraps rather than scrolls: a sideways-scrolling row inside a
          dialog that already scrolls vertically is easy to miss entirely. */}
      {count > 1 && (
        <div className="flex flex-wrap gap-2 pb-1">
          {images.map((image, index) => (
            <button
              key={image.src ?? `diagram-${index}`}
              type="button"
              onClick={() => setAt(index)}
              aria-label={`Screenshot ${index + 1}`}
              aria-current={index === at ? "true" : undefined}
              className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-colors ${
                index === at
                  ? "border-accent"
                  : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              {image.diagram ? (
                // The full diagram does not survive this size, so the
                // thumbnail keeps only its icons.
                <span className="flex h-full w-full items-center justify-center gap-0.5 bg-accent-soft px-1">
                  {image.diagram.nodes.map((node) => (
                    <node.Icon
                      key={node.label}
                      className="shrink-0 text-accent"
                      size={11}
                    />
                  ))}
                </span>
              ) : (
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectImages;
