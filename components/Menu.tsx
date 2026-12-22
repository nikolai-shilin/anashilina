"use client";

import { type MouseEvent, useRef } from "react";
import { nav } from "@/lib/site";
import { Cross } from "./icons";

/** Name and full-screen menu, shown on phones instead of the row of links. */
export function Menu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const { hash } = event.currentTarget;
    close();
    // The open menu locks scrolling, so scroll once it has been closed.
    document.querySelector(hash)?.scrollIntoView();
    history.pushState(null, "", hash);
  };

  return (
    <div className="topbar">
      <span className="topbar__name">Настя</span>
      <button
        type="button"
        className="icon-button"
        aria-label="Открыть меню"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <svg viewBox="0 0 24 12" width="24" height="12" aria-hidden="true">
          <path
            d="M1 2h22M1 10h22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <dialog ref={dialogRef} className="menu" aria-label="Меню">
        <div className="topbar">
          <span className="topbar__name">Настя</span>
          <button
            type="button"
            className="icon-button"
            aria-label="Закрыть меню"
            onClick={close}
          >
            <Cross />
          </button>
        </div>
        <nav aria-label="Разделы">
          {nav.map(({ href, label }) => (
            <a key={href} href={href} onClick={go}>
              {label}
            </a>
          ))}
        </nav>
      </dialog>
    </div>
  );
}
