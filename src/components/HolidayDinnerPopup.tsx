"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { analyticsDataAttributes, track } from "@/lib/analytics";
import { formatHolidayPrice, holidayDinner, holidayOrderingHasClosed } from "@/lib/holiday-dinner";

const storageKey = `dragonfly-holiday-dinner-${holidayDinner.date}`;
const popupDelay = 4500;

export function HolidayDinnerPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(storageKey)) return;
    } catch {
      // The popup still works when storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog || holidayOrderingHasClosed() || document.querySelector("dialog[open], #mobile-navigation")) return;

      dialog.showModal();
      try {
        window.sessionStorage.setItem(storageKey, "seen");
      } catch {
        // The current page still only displays the popup once.
      }
      track("popup_view", { popup_name: "holiday_dinner" });
    }, popupDelay);

    return () => window.clearTimeout(timer);
  }, []);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="holiday-popup-title"
      aria-describedby="holiday-popup-details"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[780px] overflow-auto overscroll-contain border-0 bg-ivory p-0 text-plum shadow-2xl backdrop:bg-plum/65 motion-safe:open:animate-[review-enter_320ms_ease-out_both]"
    >
      <div className="relative grid sm:grid-cols-[0.87fr_1.13fr]">
        <button
          type="button"
          onClick={close}
          aria-label="Close holiday dinner popup"
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-plum/25 bg-ivory text-[26px] leading-none text-plum transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className="relative h-40 overflow-hidden bg-[#d7c5a8] max-sm:[@media(max-height:580px)]:h-28 sm:h-auto sm:min-h-80">
          <Image src={holidayDinner.photo} alt="" fill sizes="(min-width: 640px) 374px, 100vw" className="object-cover object-[center_55%] sm:origin-bottom sm:scale-110" />
        </div>
        <div className="px-6 py-6 sm:px-9 sm:py-10">
          <p className="text-sm font-bold uppercase text-royal"><time dateTime={holidayDinner.date}>{holidayDinner.shortDate}</time></p>
          <h2 id="holiday-popup-title" className="mt-2 font-display text-[clamp(2.2rem,5.8vw,3.05rem)] font-medium leading-[1.02]">
            Dragonfly <span className="block italic text-[#684539]">Holiday Dinner</span>
          </h2>
          <p id="holiday-popup-details" className="mt-4 text-base leading-7 text-charcoal/85">
            {formatHolidayPrice(holidayDinner.pricePerPerson)} per person. Pickup in Downingtown or local delivery.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link
              href={holidayDinner.path}
              onClick={close}
              {...analyticsDataAttributes("cta_click", { ctaLabel: "View menu & order", ctaLocation: "holiday-dinner-popup" })}
              className="inline-flex min-h-12 items-center bg-plum px-5 py-3 text-sm font-semibold text-warmwhite transition-colors hover:bg-royal"
            >
              View menu &amp; order <span aria-hidden="true" className="ml-2">↗</span>
            </Link>
            <button type="button" onClick={close} className="min-h-11 text-sm font-semibold text-plum underline decoration-plum/35 underline-offset-4 hover:text-royal">
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
