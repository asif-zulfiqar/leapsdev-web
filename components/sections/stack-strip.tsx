import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { stackStrip } from "@/content/landing";

/**
 * Stack strip (DESIGN-BRIEF §7.4): the platforms and frameworks we build on, as quiet type, not logos
 * (no implied partnerships). Each name links to the service where we build with it.
 */
export function StackStrip() {
  if (stackStrip.items.length === 0) return null;

  return (
    <section data-tone="light" aria-labelledby="stack-strip-label" className="relative">
      <Container>
        <div className="flex flex-col gap-6 border-t border-fog pt-8 pb-16 sm:pb-20 lg:flex-row lg:items-center lg:gap-12 lg:pt-10 lg:pb-24">
          <p id="stack-strip-label" className="label-mono max-w-[16rem] shrink-0 leading-relaxed text-muted-foreground lg:w-[13rem]">
            {stackStrip.label}
          </p>
          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:flex lg:items-center lg:justify-between lg:gap-4">
            {stackStrip.items.map((item) => (
              <li key={item.label}>
                <SmartLink
                  href={item.href}
                  className="inline-flex rounded-sm font-display text-[1.1875rem] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap text-stone transition-colors duration-200 hover:text-ink sm:text-[1.375rem] lg:text-[1.5rem]"
                >
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
