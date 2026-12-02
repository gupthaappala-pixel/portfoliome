// Day / night switch for the voyage. Shares the "portfolio-theme" setting with the rest of the site.
export default function ThemeToggle({ theme, onToggle }) {
  const day = theme === "day";
  return (
    <button
      type="button"
      className="sp-theme"
      onClick={onToggle}
      aria-label={day ? "Switch to night mode" : "Switch to day mode"}
      aria-pressed={day}
      title={day ? "Night mode" : "Day mode"}
    >
      {day ? (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
      )}
    </button>
  );
}
