"use client";

import { useRef, useState, type FormEvent } from "react";
import { departmentContacts, type ContactReason } from "@/content/company";
import { buildMailtoUrl } from "@/lib/mailto";
import { validateContact, type ContactFormValues } from "@/lib/validation";

type ContactFormProps = {
  onHandoff?: (url: string) => void;
};

const emptyValues: ContactFormValues = {
  name: "",
  email: "",
  reason: "",
  message: "",
};

export function ContactForm({ onHandoff }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(emptyValues);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormValues, boolean>>>({});
  const [handoff, setHandoff] = useState<{ url: string; email: string } | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const errors = validateContact(values);
  const formRefs = { name: nameRef, email: emailRef, reason: reasonRef, message: messageRef };
  const generalEmail = departmentContacts.find(({ reason }) => reason === "general")!.email;

  function updateField<Field extends keyof ContactFormValues>(field: Field, value: ContactFormValues[Field]) {
    setValues((current) => ({ ...current, [field]: value }));
    setHandoff(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const formErrors = validateContact(values);
    const firstInvalid = (Object.keys(formRefs) as (keyof ContactFormValues)[])
      .find((field) => formErrors[field]);

    if (firstInvalid) {
      formRefs[firstInvalid].current?.focus();
      return;
    }

    const reason = values.reason as ContactReason;
    const contact = departmentContacts.find((entry) => entry.reason === reason)!;
    const url = buildMailtoUrl({
      to: contact.email,
      subject: `[Web] ${contact.label} — ${values.name.trim()}`,
      body: `Nombre: ${values.name.trim()}\r\nEmail: ${values.email.trim()}\r\nMotivo: ${contact.label}\r\n\r\n${values.message.trim()}`,
    });
    setHandoff({ url, email: contact.email });
    onHandoff?.(url);
    if (!onHandoff) window.location.href = url;
  }

  function fieldError(field: keyof ContactFormValues) {
    return submitted || touched[field] ? errors[field] : undefined;
  }

  return (
    <div className="contact-form-wrap">
      <p className="privacy-notice">
        Este formulario no envía ni guarda datos: prepara un correo en tu propia aplicación.
      </p>
      <form
        className="contact-form"
        noValidate
        action={`mailto:${generalEmail}`}
        method="post"
        encType="text/plain"
        onSubmit={handleSubmit}
      >
        <div className="form-field">
          <label htmlFor="contact-name">Nombre</label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            value={values.name}
            aria-invalid={fieldError("name") ? "true" : undefined}
            aria-describedby={fieldError("name") ? "contact-name-error" : undefined}
            onBlur={() => setTouched((current) => ({ ...current, name: true }))}
            onChange={(event) => updateField("name", event.target.value)}
          />
          {fieldError("name") && <span className="field-error" id="contact-name-error">Error: {fieldError("name")}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <span className="field-hint" id="contact-email-hint">Usaremos esta dirección para responderte.</span>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            aria-invalid={fieldError("email") ? "true" : undefined}
            aria-describedby={["contact-email-hint", fieldError("email") && "contact-email-error"].filter(Boolean).join(" ")}
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            onChange={(event) => updateField("email", event.target.value)}
          />
          {fieldError("email") && <span className="field-error" id="contact-email-error">Error: {fieldError("email")}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-reason">Motivo</label>
          <select
            ref={reasonRef}
            id="contact-reason"
            name="reason"
            required
            value={values.reason}
            aria-invalid={fieldError("reason") ? "true" : undefined}
            aria-describedby={fieldError("reason") ? "contact-reason-error" : undefined}
            onBlur={() => setTouched((current) => ({ ...current, reason: true }))}
            onChange={(event) => updateField("reason", event.target.value as ContactReason | "")}
          >
            <option value="">Selecciona un motivo</option>
            {departmentContacts.map((contact) => (
              <option key={contact.reason} value={contact.reason}>{contact.label}</option>
            ))}
          </select>
          {fieldError("reason") && <span className="field-error" id="contact-reason-error">Error: {fieldError("reason")}</span>}
        </div>
        <div className="form-field">
          <div className="form-field__label-row">
            <label htmlFor="contact-message">Mensaje</label>
            <span className="field-hint">{values.message.length}/2000</span>
          </div>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            required
            minLength={20}
            maxLength={2000}
            rows={6}
            value={values.message}
            aria-invalid={fieldError("message") ? "true" : undefined}
            aria-describedby={fieldError("message") ? "contact-message-error" : undefined}
            onBlur={() => setTouched((current) => ({ ...current, message: true }))}
            onChange={(event) => updateField("message", event.target.value)}
          />
          {fieldError("message") && <span className="field-error" id="contact-message-error">Error: {fieldError("message")}</span>}
        </div>
        <button className="project-action" type="submit">Enviar mensaje</button>
      </form>
      {handoff && (
        <div className="contact-handoff" role="status" aria-live="polite">
          <p>Se ha preparado tu correo. Si no se abrió tu aplicación, escríbenos a <a href={`mailto:${handoff.email}`}>{handoff.email}</a>.</p>
          <a href={handoff.url}>Abrir correo ahora</a>
        </div>
      )}
    </div>
  );
}