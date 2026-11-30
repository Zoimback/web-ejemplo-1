import { describe, expect, it } from "vitest";
import { departmentContacts } from "@/content/company";
import { buildMailtoUrl } from "@/lib/mailto";

describe("buildMailtoUrl", () => {
  const recipient = departmentContacts[0].email;

  it("encodes the recipient, subject, and body and normalizes body line endings", () => {
    const url = buildMailtoUrl({
      to: recipient,
      subject: "Consulta: misión orbital",
      body: "Línea uno\nLínea dos",
    });
    const parsed = new URL(url);

    expect(parsed.protocol).toBe("mailto:");
    expect(parsed.pathname).toBe(recipient);
    expect(parsed.searchParams.get("subject")).toBe("Consulta: misión orbital");
    expect(parsed.searchParams.get("body")).toBe("Línea uno\r\nLínea dos");
    expect(parsed.searchParams.has("cc")).toBe(false);
    expect(parsed.searchParams.has("bcc")).toBe(false);
  });

  it("removes CR/LF from the subject", () => {
    const url = buildMailtoUrl({ to: recipient, subject: "uno\r\ndos", body: "mensaje" });

    expect(new URL(url).searchParams.get("subject")).toBe("unodos");
  });

  it("rejects recipients not defined for a department", () => {
    expect(() => buildMailtoUrl({
      to: "attacker@example.com",
      subject: "hola",
      body: "mensaje",
    })).toThrow(/recipient/i);
  });
});