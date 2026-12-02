import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = { name: "Test Visitor", email: "visitor@example.com", phone: "+65 9000 0000", message: "Training enquiry" };
describe("saved enquiry validation", () => {
  it("accepts all four enquiry fields", () => {
    expect(contactSchema.parse(valid)).toEqual(valid);
  });
  it("rejects blank names, invalid emails and non-phone input", () => {
    for (const input of [{ ...valid, name: " " }, { ...valid, email: "invalid" }, { ...valid, phone: "not a number" }]) {
      expect(contactSchema.safeParse(input).success).toBe(false);
    }
  });
  it("rejects excessively long messages", () => {
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });
});