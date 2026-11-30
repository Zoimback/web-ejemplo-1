# Contract: `buildMailtoUrl` y formulario de contacto

## Función

```ts
buildMailtoUrl(input: {
  to: string;            // email del DepartmentContact según el motivo
  subject: string;
  body: string;
}): string
```

- Devuelve `mailto:{to}?subject={enc(subject)}&body={enc(body)}`, donde `enc` es `encodeURIComponent`.
- `to` debe coincidir con uno de los emails de `DepartmentContact`; si no, lanza un `Error`. Nunca se usa un destinatario introducido por el usuario.
- Del `subject` se eliminan `\r` y `\n` antes de codificarlo. En el `body` los saltos de línea se normalizan a `\r\n` (RFC 6068).
- No se aceptan `cc`, `bcc` ni otros parámetros.

## Mensaje del formulario de contacto

| Parte | Valor |
|---|---|
| `to` | email del departamento del `reason` elegido |
| `subject` | `[Web] {label del motivo} — {name}` |
| `body` | `Nombre: {name}\r\nEmail: {email}\r\nMotivo: {label}\r\n\r\n{message}` |

## Candidatura a vacante

| Parte | Valor |
|---|---|
| `to` | email del contacto `talento` |
| `subject` | `Candidatura {reference} — {title}` |
| `body` | plantilla breve con espacios para el nombre y el enlace al CV |

## Comportamiento de la UI

1. Si el envío es inválido, no se navega. Los campos inválidos muestran su error y quedan con `aria-invalid="true"`, y el foco pasa al primero.
2. Si el envío es válido, se asigna `window.location.href = url` y se muestra en un `role="status"` el texto: «Se ha abierto tu aplicación de correo. Si no se ha abierto, escríbenos a {to}.»
3. Junto al formulario se muestra siempre el aviso: «Este formulario no envía ni guarda datos: prepara un correo en tu propia aplicación».
