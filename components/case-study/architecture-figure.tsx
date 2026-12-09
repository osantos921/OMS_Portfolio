/**
 * ARK Tracking tenancy layers as an SVG figure. Uses currentColor so it
 * follows the theme (plan §12 ArchitectureFigure).
 */
export function ArchitectureFigure() {
  const box = "fill-none stroke-current";
  return (
    <figure className="my-10">
      <div
        role="region"
        aria-label="Architecture figure"
        tabIndex={0}
        className="overflow-x-auto border-y border-border py-6 text-fg"
      >
        <svg
          viewBox="0 0 640 260"
          role="img"
          aria-labelledby="ark-fig-title"
          className="mx-auto h-auto w-full max-w-[40rem] min-w-[30rem]"
        >
          <title id="ark-fig-title">
            Three clients call one Fastify API, which scopes every request by session and runs it in
            Postgres under a tenant role with row-level security.
          </title>
          <g fontFamily="var(--font-plex-mono), monospace" fontSize="13" fill="currentColor">
            {["Organization app", "Customer portal", "Seller console"].map((label, i) => (
              <g key={label}>
                <rect x={20 + i * 210} y={16} width={180} height={40} rx={2} className={box} />
                <text x={110 + i * 210} y={41} textAnchor="middle">
                  {label}
                </text>
                <line
                  x1={110 + i * 210}
                  y1={56}
                  x2={320}
                  y2={96}
                  className="stroke-current"
                  opacity="0.5"
                />
              </g>
            ))}
            <rect x={150} y={96} width={340} height={56} rx={2} className={box} />
            <text x={320} y={119} textAnchor="middle">
              Fastify API
            </text>
            <text x={320} y={139} textAnchor="middle" opacity="0.7">
              org scope from session · config.access required
            </text>
            <line x1={320} y1={152} x2={320} y2={186} className="stroke-current" opacity="0.5" />
            <rect x={110} y={186} width={420} height={56} rx={2} className={box} />
            <text x={320} y={209} textAnchor="middle">
              Postgres
            </text>
            <text x={320} y={229} textAnchor="middle" opacity="0.7">
              SET LOCAL ROLE ark_tenant · RLS WITH CHECK · composite FKs
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">
        Tenant scope is enforced twice: once in the API from the session, again in Postgres.
      </figcaption>
    </figure>
  );
}
