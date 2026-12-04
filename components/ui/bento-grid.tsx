import { MagicCard } from "@/components/ui/magic-card";
import { cn } from "@/lib/utils";

/**
 * Aceternity bento-grid, adapted:
 * - auto-height rows (cells hold live mockups, not fixed 18rem thumbnails)
 * - each cell is a glass MagicCard (spotlight border + glow on hover) in brand tokens
 *   instead of neutral greys with a translate-on-hover
 */
export const BentoGrid = ({ className, children }: { className?: string; children?: React.ReactNode }) => {
  return <div className={cn("mx-auto grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5", className)}>{children}</div>;
};

export const BentoGridItem = ({
  className,
  innerClassName,
  children,
  ...props
}: {
  className?: string;
  innerClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<"article">, "className" | "children">) => {
  return (
    <article className={cn("group/bento min-w-0 rounded-frame", className)} {...props}>
      <MagicCard className="glass-surface h-full rounded-frame" gradientSize={340}>
        <div className={cn("flex h-full flex-col p-5 sm:p-7", innerClassName)}>{children}</div>
      </MagicCard>
    </article>
  );
};
