export function Arrow() {
  return (
    <svg
      className="arrow"
      viewBox="0 0 18 10"
      width="18"
      height="10"
      aria-hidden="true"
    >
      <path
        d="M0 5h16M12 1l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function Cross() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <path
        d="M4 4l12 12M16 4L4 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
