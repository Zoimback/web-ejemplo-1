import { departmentContacts } from "@/content/company";

const allowedRecipients = new Set(departmentContacts.map(({ email }) => email));

export function buildMailtoUrl({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}): string {
  if (!allowedRecipients.has(to)) {
    throw new Error("Invalid mailto recipient");
  }

  const safeSubject = subject.replace(/[\r\n]/g, "");
  const normalizedBody = body.replace(/\r?\n/g, "\r\n");

  return `mailto:${to}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(normalizedBody)}`;
}