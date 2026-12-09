const focus = [
  "Taking ARK Tracking from pre-release to a first paying fleet",
  "Growing VAHub from one company to multi-tenant",
  "Moving into a Tech Lead role",
];

/** "Current focus" block (plan §3.1). Update each quarter. */
export function CurrentFocus() {
  return (
    <section
      aria-labelledby="focus-heading"
      className="rounded-card border border-border bg-surface p-6"
    >
      <h2 id="focus-heading" className="text-h3">
        Current focus
      </h2>
      <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 marker:text-muted">
        {focus.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
