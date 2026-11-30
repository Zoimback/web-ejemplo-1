import type { ContactReason } from "@/content/company";

export type ContactFormValues = {
  name: string;
  email: string;
  reason: ContactReason | "";
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContact(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = "Introduce un nombre de entre 2 y 100 caracteres.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Introduce un email con el formato nombre@dominio.com.";
  }
  if (!values.reason) {
    errors.reason = "Selecciona el motivo de tu consulta.";
  }
  if (message.length < 20 || message.length > 2000) {
    errors.message = "Escribe un mensaje de entre 20 y 2000 caracteres.";
  }

  return errors;
}