import NextLink from "next/link";
import type { ComponentProps } from "react";
import { ui } from "@/content/site";

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string; external?: boolean };

/**
 * One link component for every href in content:
 * - external: new tab, with a screen-reader note
 * - "#hash", mailto: and tel: stay plain <a> (Lenis glides in-page hashes, see smooth-scroll.tsx)
 * - everything else is a Next <Link> (client navigation between static pages)
 */
export function SmartLink({ href, external, children, ...props }: SmartLinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> {ui.newTab}</span>
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <NextLink href={href} {...props}>
      {children}
    </NextLink>
  );
}
