import { LeadForm } from "@/components/ui/lead-form";
import { Section } from "@/components/ui/section";
import { forms } from "@/content/forms";
import { home } from "@/content/home";
import { ContactDetails } from "./contact-details";

const { contact } = home;

/** Closing section: the claim and every way to reach the team on the left, the form on the right. */
export function ContactSection() {
  const titleId = `${contact.id}-title`;

  return (
    <Section id={contact.id} labelledBy={titleId} containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h2 id={titleId} className="max-w-[15ch] text-h2 text-foreground">
          {contact.title}
        </h2>
        {contact.lede ? <p className="mt-6 max-w-prose text-lede text-muted-foreground">{contact.lede}</p> : null}
        <ContactDetails className="mt-12" />
      </div>

      <div className="border-t border-border-strong pt-8 lg:col-span-6 lg:col-start-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
        <LeadForm copy={forms.contact} />
      </div>
    </Section>
  );
}
