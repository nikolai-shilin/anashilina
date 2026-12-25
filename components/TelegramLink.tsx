import { telegramUrl } from "@/lib/site";
import { Arrow } from "./icons";

type Props = { variant?: "accent" | "light" };

/** Opens a chat with Nastya. Not rendered until her username is known. */
export function TelegramLink({ variant = "accent" }: Props) {
  if (!telegramUrl) return null;
  return (
    <a
      className={`button button--${variant}`}
      href={telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>Написать в Telegram</span>
      <Arrow />
    </a>
  );
}
