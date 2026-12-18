"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import {
  journeyBuildingBlocks,
  journeySpecialFormat,
  type JourneyBuildingBlock,
} from "@/lib/journey";

type FlipOfferCardProps = {
  block: JourneyBuildingBlock;
  flipped: boolean;
  onToggle: () => void;
  minHeight: number;
};

function FlipOfferCard({
  block,
  flipped,
  onToggle,
  minHeight,
}: FlipOfferCardProps) {
  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onToggle();
      }
    },
    [onToggle],
  );

  const front = (
    <>
      <h3 className="offer-card__title">{block.title}</h3>
      <p className="offer-card__desc">{block.description}</p>
      <p className="flip-card__hint">Mehr erfahren</p>
    </>
  );

  return (
    <div
      className={`flip-card${block.id === "prozessanalyse" ? " flip-card--wide" : ""}${flipped ? " flip-card--open" : ""}`}
      style={minHeight > 0 && !flipped ? { minHeight } : undefined}
    >
      <div className="flip-card__slot">
        <div className="flip-card__measure" data-flip-slot="">
          <div className="flip-card__face flip-card__face--front">{front}</div>
        </div>
      </div>

      <div
        className="flip-card__flyout"
        role="button"
        tabIndex={0}
        aria-expanded={flipped}
        aria-label={`${block.title}: ${flipped ? "Details schließen" : "Mehr erfahren"}`}
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
        onKeyDown={onKeyDown}
      >
        <div className="flip-card__inner">
          <div className="flip-card__face flip-card__face--front">{front}</div>
          <div
            className="flip-card__face flip-card__face--back"
            aria-hidden={!flipped}
          >
            <h3 className="offer-card__title">{block.title}</h3>
            <div className="flip-card__modules">
              {block.backModules.map((mod) => (
                <div key={mod.title} className="flip-card__module">
                  <p className="flip-card__module-title">{mod.title}</p>
                  <p className="offer-card__desc !mt-2">{mod.body}</p>
                  {mod.link ? (
                    <Link
                      href={mod.link.href}
                      className="mt-3 inline-block text-sm font-medium text-[var(--brand-orange)] underline-offset-2 hover:underline"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {mod.link.label}
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecialFormatFlipCard({
  flipped,
  onToggle,
  minHeight,
}: {
  flipped: boolean;
  onToggle: () => void;
  minHeight: number;
}) {
  const backMeasureRef = useRef<HTMLDivElement>(null);
  const [openStyle, setOpenStyle] = useState<CSSProperties | undefined>();

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onToggle();
      }
    },
    [onToggle],
  );

  const syncOpenLayout = useCallback(() => {
    if (!flipped) {
      setOpenStyle(undefined);
      return;
    }

    const section = document.getElementById("so-arbeiten-wir");
    const termin = document.getElementById("termin");
    const title = section?.querySelector("h2");
    const container = section?.querySelector(".page-container");
    if (!section || !title || !container) return;

    const titleRect = title.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const terminTop = termin?.getBoundingClientRect().top ?? window.innerHeight;

    const top = Math.max(12, titleRect.bottom + 20);
    const bottomLimit =
      Math.min(sectionRect.bottom, terminTop, window.innerHeight) - 12;
    const maxHeight = Math.max(180, bottomLimit - top);
    const width = Math.min(containerRect.width, window.innerWidth - 32);

    setOpenStyle({
      position: "fixed",
      left: "50%",
      right: "auto",
      top,
      bottom: "auto",
      width,
      height: "auto",
      maxHeight,
      overflowY: "auto",
      translate: "-50% 0",
      zIndex: 50,
    });
  }, [flipped]);

  useLayoutEffect(() => {
    syncOpenLayout();
  }, [syncOpenLayout]);

  useEffect(() => {
    if (!flipped) return;

    const section = document.getElementById("so-arbeiten-wir");
    const kicker = section?.querySelector(".section-kicker");
    const title = section?.querySelector("h2");
    const anchor = kicker ?? title;
    if (anchor) {
      const y =
        anchor.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }

    const onRefresh = () => syncOpenLayout();
    window.addEventListener("resize", onRefresh);
    window.addEventListener("scroll", onRefresh, { passive: true });

    const ro = new ResizeObserver(onRefresh);
    if (section) ro.observe(section);
    if (backMeasureRef.current) ro.observe(backMeasureRef.current);

    if (document.fonts?.ready) {
      void document.fonts.ready.then(onRefresh);
    }

    // Nach Scroll-Alignment nochmals einmessen
    const t = window.setTimeout(onRefresh, 350);

    return () => {
      window.removeEventListener("resize", onRefresh);
      window.removeEventListener("scroll", onRefresh);
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [flipped, syncOpenLayout]);

  const front = (
    <>
      <h3 className="offer-card__title">{journeySpecialFormat.title}</h3>
      <p className="offer-card__desc">{journeySpecialFormat.description}</p>
      <p className="flip-card__hint">Mehr erfahren</p>
    </>
  );

  const back = (
    <>
      <h3 className="offer-card__title">{journeySpecialFormat.title}</h3>
      <p className="offer-card__desc">{journeySpecialFormat.lead}</p>
      <ul className="flip-card-special__list">
        {journeySpecialFormat.bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="offer-card__desc">{journeySpecialFormat.afterBullets}</p>
      {journeySpecialFormat.paragraphs.map((paragraph) => (
        <p key={paragraph.body} className="offer-card__desc">
          {paragraph.label ? (
            <>
              <strong>{paragraph.label}</strong> {paragraph.body}
            </>
          ) : (
            paragraph.body
          )}
        </p>
      ))}
    </>
  );

  return (
    <div
      className={`flip-card flip-card-special${flipped ? " flip-card--open" : ""}`}
      style={minHeight > 0 && !flipped ? { minHeight } : undefined}
    >
      <div
        ref={backMeasureRef}
        className="flip-card-special__back-measure"
        aria-hidden="true"
      >
        <div className="flip-card__face flip-card__face--special">{back}</div>
      </div>

      <div className="flip-card__slot">
        <div className="flip-card__measure" data-flip-slot="">
          <div className="flip-card__face flip-card__face--front">{front}</div>
        </div>
      </div>

      <div
        className="flip-card__flyout"
        role="button"
        tabIndex={0}
        aria-expanded={flipped}
        aria-label={`${journeySpecialFormat.title}: ${flipped ? "Details schließen" : "Mehr erfahren"}`}
        style={openStyle}
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
        onKeyDown={onKeyDown}
      >
        <div className="flip-card__inner">
          <div className="flip-card__face flip-card__face--front">{front}</div>
          <div
            className="flip-card__face flip-card__face--back flip-card__face--special"
            aria-hidden={!flipped}
          >
            {back}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BuildingBlockFlipGrid() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [minHeight, setMinHeight] = useState(0);
  const [zonePad, setZonePad] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpenId(null), []);

  const syncHeights = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const slots = grid.querySelectorAll<HTMLElement>("[data-flip-slot]");
    let max = 0;
    slots.forEach((slot) => {
      max = Math.max(max, slot.scrollHeight);
    });
    setMinHeight(max);
  }, []);

  useLayoutEffect(() => {
    syncHeights();
  }, [syncHeights, openId]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ro = new ResizeObserver(() => syncHeights());
    grid.querySelectorAll("[data-flip-slot]").forEach((el) => ro.observe(el));
    window.addEventListener("resize", syncHeights);

    if (document.fonts?.ready) {
      void document.fonts.ready.then(syncHeights);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncHeights);
    };
  }, [syncHeights]);

  useEffect(() => {
    if (!openId) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, close]);

  useLayoutEffect(() => {
    if (openId !== "prozessanalyse") {
      setZonePad(0);
      return;
    }

    const zone = zoneRef.current;
    const flyout = zone?.querySelector<HTMLElement>(
      ".flip-card--wide.flip-card--open .flip-card__flyout",
    );
    if (!zone || !flyout) return;

    const measure = () => {
      const zoneRect = zone.getBoundingClientRect();
      const flyRect = flyout.getBoundingClientRect();
      const currentPad = parseFloat(getComputedStyle(zone).paddingBottom) || 0;
      const contentBottom = zoneRect.bottom - currentPad;
      const extra = Math.ceil(flyRect.bottom - contentBottom);
      setZonePad(extra > 8 ? extra : 0);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(flyout);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [openId]);

  return (
    <div
      ref={zoneRef}
      className="orientation-flip-zone"
      style={zonePad > 0 ? { paddingBottom: zonePad } : undefined}
    >
      {openId ? (
        <div
          className="flip-card__backdrop"
          aria-hidden="true"
          onClick={close}
        />
      ) : null}

      <div ref={gridRef} className="offer-grid mt-14">
        {journeyBuildingBlocks.map((block) => (
          <FlipOfferCard
            key={block.id}
            block={block}
            flipped={openId === block.id}
            minHeight={minHeight}
            onToggle={() =>
              setOpenId((current) => (current === block.id ? null : block.id))
            }
          />
        ))}
        <SpecialFormatFlipCard
          flipped={openId === journeySpecialFormat.id}
          minHeight={minHeight}
          onToggle={() =>
            setOpenId((current) =>
              current === journeySpecialFormat.id
                ? null
                : journeySpecialFormat.id,
            )
          }
        />
      </div>
    </div>
  );
}
