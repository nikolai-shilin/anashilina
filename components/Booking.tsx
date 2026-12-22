"use client";

import { type MouseEvent, useRef, useState } from "react";
import { type Contact, contacts } from "@/lib/site";
import { Arrow, Cross } from "./icons";

const DIALOG_ID = "booking";

type LinkProps = { children: React.ReactNode; variant?: "accent" | "light" };

/** Opens the booking panel. Without JavaScript it leads straight to a contact. */
export function BookingLink({ children, variant = "accent" }: LinkProps) {
  const open = (event: MouseEvent) => {
    const dialog = document.getElementById(DIALOG_ID);
    if (!(dialog instanceof HTMLDialogElement)) return;
    event.preventDefault();
    dialog.showModal();
  };

  return (
    <a
      className={`button button--${variant}`}
      href={contacts[0]?.href ?? "#contacts"}
      aria-haspopup="dialog"
      onClick={open}
    >
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

export function BookingDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [used, setUsed] = useState<Contact | null>(null);
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      id={DIALOG_ID}
      className="booking"
      aria-labelledby="booking-title"
      // The content fills the dialog, so a direct hit is a click on the backdrop.
      onClick={(event) => event.target === event.currentTarget && close()}
      // Go back to the first step once the panel has slid away.
      onClose={() => setTimeout(() => setUsed(null), 450)}
    >
      <div className="booking__content">
        <button
          type="button"
          className="icon-button booking__close"
          aria-label="Закрыть"
          onClick={close}
        >
          <Cross />
        </button>
        {used ? (
          <Sent contact={used} onBack={close} />
        ) : contacts.length > 0 ? (
          <Choose onChoose={setUsed} />
        ) : (
          <>
            <h2 id="booking-title">
              Запись <em>скоро откроется</em>
            </h2>
            <p>Контакты для записи появятся здесь совсем скоро.</p>
          </>
        )}
      </div>
    </dialog>
  );
}

function Choose({ onChoose }: { onChoose: (contact: Contact) => void }) {
  return (
    <>
      <h2 id="booking-title">
        Как вам удобнее <em>написать?</em>
      </h2>
      <p>
        Расскажите в двух словах, что вас привело. Я отвечу на вопросы
        и предложу время первой встречи.
      </p>
      <ul className="booking__options">
        {contacts.map((contact) => (
          <li key={contact.kind}>
            <a
              href={contact.href}
              target={contact.kind === "telegram" ? "_blank" : undefined}
              rel="noopener noreferrer"
              onClick={() => onChoose(contact)}
            >
              <span>
                <strong>{contact.name}</strong>
                <small>{contact.hint}</small>
              </span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
      <p className="booking__note">
        Онлайн · 55 минут · $25
        <br />
        Первая встреча — знакомство.
      </p>
    </>
  );
}

function Sent({ contact, onBack }: { contact: Contact; onBack: () => void }) {
  const isChat = contact.kind === "telegram";
  return (
    <div className="booking__sent" role="status">
      <div className="breath" aria-hidden="true">
        <svg viewBox="0 0 34 34" width="34" height="34">
          <path
            d="M8 18l6 6 12-14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 id="booking-title">
        {isChat ? "Чат открыт " : "Письмо открыто "}
        <em>{isChat ? "в новом окне" : "в вашей почте"}</em>
      </h2>
      <p>
        Отправьте {isChat ? "сообщение" : "письмо"}, и я отвечу. Потом мы
        выберем время, и я пришлю контракт с правилами наших встреч.
      </p>
      <p>
        {isChat ? "Чат не открылся?" : "Письмо не открылось?"} Напишите мне
        сами: <strong>{contact.address}</strong>
      </p>
      <button type="button" className="button button--accent" onClick={onBack}>
        <span>Вернуться на сайт</span>
        <Arrow />
      </button>
    </div>
  );
}
