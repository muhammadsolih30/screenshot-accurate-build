import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
const valid = {
  name: "Azizbek",
  phone: "+998 90 123 45 67",
  message: "Quvurlar narxini bilmoqchiman.",
  website: "",
};
describe("Contact intake validation", () => {
  it("accepts a complete Uzbek contact request", () => {
    expect(contactSchema.parse(valid).phone).toBe("+998 90 123 45 67");
  });
  it("rejects invalid phone numbers", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "not a phone" }).success).toBe(false);
  });
  it("rejects empty messages", () => {
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
  it("rejects a filled spam trap", () => {
    expect(contactSchema.safeParse({ ...valid, website: "spam.example" }).success).toBe(false);
  });
});
