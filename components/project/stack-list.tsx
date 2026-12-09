import { cn } from "@/lib/utils";

/**
 * Stack as plain mono text separated by " · ". Each separator trails its item
 * (never starts a line) and is hidden from screen readers.
 */
export function StackList({ stack, className }: { stack: string[]; className?: string }) {
  return (
    <ul aria-label="Stack" className={cn("font-mono text-meta text-muted", className)}>
      {stack.map((s, i) => (
        <li key={s} className="inline">
          <span className="whitespace-nowrap">
            {s}
            {i < stack.length - 1 ? <span aria-hidden="true"> ·</span> : null}
          </span>{" "}
        </li>
      ))}
    </ul>
  );
}
