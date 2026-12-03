import { cn } from "@/lib/utils";

type ContainerProps<T extends React.ElementType> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Page-width wrapper: 1216px max, 20px gutters on mobile, 32px from md. */
export function Container<T extends React.ElementType = "div">({
  as,
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Comp = as ?? "div";
  return (
    <Comp className={cn("mx-auto w-full max-w-page px-5 md:px-8", className)} {...props}>
      {children}
    </Comp>
  );
}
