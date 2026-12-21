import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader, seo } from "@/components/site/Layout";
import { consultationBooking, faqs } from "@/data/site";
import { contactSchema } from "@/lib/contact-schema";
import { submitContactEnquiry } from "@/lib/contact.functions";
import { trackEnquiryConversion } from "@/lib/analytics";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact & FAQ", "Book a free in-person consultation at one of four ReFormd Studios, send us your details, or read answers to common questions about training with us."),
  component: Contact,
});

function Contact() {
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [saved, setSaved] = useState(false);
  const submitEnquiry = useServerFn(submitContactEnquiry);
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeader eyebrow="Contact" title="Book your free consultation" text="Choose whichever option you prefer." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-ink p-8 text-ink-foreground">
            <CalendarDays className="size-8 text-cta" />
            <h2 className="mt-6 text-3xl font-black uppercase">Book an in-person consultation</h2>
            <p className="mt-3 opacity-80">Choose from 4 of our private Studios for a 1-hour consultation.</p>
            <iframe
              src={consultationBooking?.url ?? "https://reformdpersonaltraining.setmore.com"}
              title="Book an in-person consultation with ReFormd"
              className="mt-6 h-[620px] w-full rounded-md border border-ink-foreground/20 bg-background"
              loading="lazy"
            />
          </div>
          <div className="rounded-lg border border-border bg-card p-8">
            <MessageCircle className="size-8 text-cta" />
            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">Option 2</p>
            <h2 className="mt-1 text-3xl font-black uppercase">Fill in the form</h2>
            <p className="mt-3 text-muted-foreground">Leave your details and message, and we'll get in touch.</p>
            {saved ? <p className="mt-6 rounded-md bg-secondary p-6 font-semibold" role="status">Thank you. Your enquiry has been received.</p> : (
              <form className="mt-6 space-y-4" onSubmit={async (e) => {
                e.preventDefault();
                if (sending) return;
                const form = new FormData(e.currentTarget);
                const result = contactSchema.safeParse({
                  name: String(form.get("name") ?? ""),
                  email: String(form.get("email") ?? ""),
                  phone: String(form.get("phone") ?? ""),
                  message: String(form.get("message") ?? ""),
                });
                if (!result.success) {
                  setError(result.error.issues[0]?.message ?? "Please check your details.");
                  return;
                }
                setError("");
                setSending(true);
                try {
                  await submitEnquiry({ data: result.data });
                  setSaved(true);
                  trackEnquiryConversion();
                } catch {
                  setError("We couldn't save your enquiry. Please try again. Your details are still here.");
                } finally {
                  setSending(false);
                }
              }}>
                <div><Label htmlFor="name">Name</Label><Input id="name" name="name" autoComplete="name" maxLength={100} required className="mt-1.5 h-12" /></div>
                <div><Label htmlFor="email">Email</Label><Input id="email" name="email" autoComplete="email" maxLength={255} type="email" required className="mt-1.5 h-12" /></div>
                <div><Label htmlFor="phone">Phone number</Label><Input id="phone" name="phone" autoComplete="tel" maxLength={30} type="tel" required className="mt-1.5 h-12" /></div>
                <div><Label htmlFor="msg">Message</Label><Textarea id="msg" name="message" maxLength={2000} rows={4} className="mt-1.5" /></div>
                <Button type="submit" variant="cta" size="xl" disabled={sending} className="w-full"><Send className="size-5" />{sending ? "Sending…" : "Send enquiry"}</Button>
              </form>
            )}
            {error && <p role="alert" className="mt-4 text-destructive">{error}</p>}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <SectionHeader eyebrow="FAQ" title="Frequently asked questions" text="Can't find your answer? Send us your question through the form above." />
          <Accordion type="single" collapsible className="mt-12">
            {(faqs ?? []).map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left font-display text-lg font-bold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
