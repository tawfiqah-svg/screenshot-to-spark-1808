import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact-schema";

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert(data);
    if (error) {
      console.error("Contact enquiry storage failed", error.code);
      throw new Error("We couldn't save your enquiry. Please try again.");
    }
    return { saved: true };
  });