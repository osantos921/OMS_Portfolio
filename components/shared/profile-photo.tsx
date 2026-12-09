import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Round profile photo. `size` is the rendered CSS size in px; the source is 640px. */
export function ProfilePhoto({
  size,
  priority = false,
  className,
}: {
  size: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={site.photo}
      alt={`Photo of ${site.name}`}
      width={size}
      height={size}
      sizes={`${size}px`}
      quality={85}
      priority={priority}
      className={cn("shrink-0 rounded-full border border-border object-cover", className)}
    />
  );
}
