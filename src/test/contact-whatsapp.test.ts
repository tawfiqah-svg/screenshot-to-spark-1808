import { describe, expect, it } from "vitest";
import { contactWhatsAppUrl } from "@/lib/contact-whatsapp";

describe("contact form WhatsApp destination", () => {
  it("addresses the owner's confirmed Singapore number and preserves all four fields", () => {
    const link = contactWhatsAppUrl({ name: "Test Visitor", email: "visitor@example.com", phone: "+65 9000 0000", message: "Strength & mobility?\nTwo sessions." });
    expect(link).not.toBeNull();
    const url = new URL(link ?? "https://invalid.example");
    expect(url.origin + url.pathname).toBe("https://web.whatsapp.com/send");
    expect(url.searchParams.get("phone")).toBe("6588128858");
    const text = url.searchParams.get("text");
    expect(text).toContain("Name: Test Visitor");
    expect(text).toContain("Email: visitor@example.com");
    expect(text).toContain("Phone / WhatsApp number: +65 9000 0000");
    expect(text).toContain("Message: Strength & mobility?\nTwo sessions.");
  });
});