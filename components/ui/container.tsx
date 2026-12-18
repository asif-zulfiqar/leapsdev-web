import { cn } from "@/lib/utils";

type ContainerProps<T extends React.ElementType> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Page-width wrapper: 1440px max with fluid gutters (20px on phones, 64px at 1440), so content runs 1312px wide. */
export function Container<T extends React.ElementType = "div">({
  as,
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Comp = as ?? "div";
  return (
    <Comp className={cn("mx-auto w-full max-w-page px-gutter", className)} {...props}>
      {children}
    </Comp>
  );
}
