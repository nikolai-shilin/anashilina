import { BOOKING_URL } from "@/lib/site";

type Props = { children: React.ReactNode; variant?: "accent" | "light" };

export function BookingLink({ children, variant = "accent" }: Props) {
  const external = BOOKING_URL.startsWith("http");
  return (
    <a
      className={`button button--${variant}`}
      href={BOOKING_URL || "#contacts"}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <svg viewBox="0 0 18 10" width="18" height="10" aria-hidden="true">
        <path
          d="M0 5h16M12 1l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    </a>
  );
}
