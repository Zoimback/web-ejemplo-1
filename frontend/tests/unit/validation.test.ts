import { describe, expect, it } from "vitest";
import { validateContact, type ContactFormValues } from "@/lib/validation";

const validValues: ContactFormValues = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  reason: "general",
  message: "Me gustaría hablar sobre un proyecto web para mi empresa.",
};

describe("validateContact", () => {
  it("requires a name with 2 to 100 characters after trimming", () => {
    expect(validateContact({ ...validValues, name: " " }).name).toBeTruthy();
    expect(validateContact({ ...validValues, name: "A" }).name).toBeTruthy();
    expect(validateContact({ ...validValues, name: " Ada " }).name).toBeUndefined();
    expect(validateContact({ ...validValues, name: "a".repeat(101) }).name).toBeTruthy();
  });

  it("validates email and contact reason", () => {
    expect(validateContact({ ...validValues, email: "a@b" }).email).toBeTruthy();
    expect(validateContact({ ...validValues, email: "ada@example.com" }).email).toBeUndefined();
    expect(validateContact({ ...validValues, reason: "" }).reason).toBeTruthy();
  });

  it("requires a message between 20 and 2000 characters", () => {
    expect(validateContact({ ...validValues, message: "muy corto" }).message).toBeTruthy();
    expect(validateContact({ ...validValues, message: "x".repeat(2001) }).message).toBeTruthy();
    expect(validateContact(validValues).message).toBeUndefined();
  });
});