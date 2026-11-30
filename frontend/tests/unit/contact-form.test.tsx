import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/contact/contact-form";

afterEach(cleanup);

describe("ContactForm", () => {
  it("associates labels, explains privacy, and focuses the first invalid field", async () => {
    render(<ContactForm />);

    expect(screen.getByText(/no envía ni guarda datos/i)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    await waitFor(() => expect(screen.getByLabelText("Nombre")).toHaveFocus());
    expect(screen.getByLabelText("Nombre")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("builds a department mailto and announces the handoff for valid values", async () => {
    const onHandoff = vi.fn();
    render(<ContactForm onHandoff={onHandoff} />);

    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Ada Lovelace" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.change(screen.getByLabelText("Motivo"), { target: { value: "prensa" } });
    fireEvent.change(screen.getByLabelText("Mensaje"), {
      target: { value: "Quisiera solicitar información para una entrevista." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    await waitFor(() => expect(onHandoff).toHaveBeenCalledOnce());
    expect(onHandoff.mock.calls[0][0]).toMatch(/^mailto:prensa@meridian-orbital\.example/);
    expect(screen.getByRole("status")).toHaveTextContent(/Se ha preparado tu correo/);
  });
});