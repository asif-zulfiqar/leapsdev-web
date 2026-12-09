import { CtaLink } from "@/components/ui/cta-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";

const copy = home.onPrem;

/** Split: the claim and three commitments on the left, a ruled comparison of where the stack runs on the right. */
export function OnPrem() {
  const titleId = `${copy.id}-title`;
  const { table } = copy;

  return (
    <Section id={copy.id} labelledBy={titleId} containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h2 id={titleId} className="max-w-[14ch] text-h2 text-foreground">
          {copy.title}
        </h2>
        {copy.lede ? <p className="mt-6 max-w-prose text-lede text-muted-foreground">{copy.lede}</p> : null}
        <ul className="mt-10 border-b border-border">
          {copy.points.map((p) => (
            <li key={p.title} className="border-t border-border py-5">
              <h3 className="text-body font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1 text-small text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
        <CtaLink cta={copy.cta} className="mt-8" />
      </div>

      <Reveal className="lg:col-span-7 lg:col-start-6 lg:self-center lg:pl-10">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-left">
            <caption className="pb-4 text-left text-label text-muted-foreground">{table.caption}</caption>
            <thead>
              <tr className="border-b border-border-strong">
                <td className="w-[30%] pb-3" />
                {table.columns.map((c) => (
                  <th key={c} scope="col" className="pb-3 font-display text-h3 font-semibold text-foreground">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th scope="row" className="py-5 pr-4 align-top text-small font-normal text-muted-foreground">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={`${row.label}-${i}`} className="py-5 pr-4 align-top text-small text-foreground">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}
