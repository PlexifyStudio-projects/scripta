export interface ContactMessage {
  name: string;
  organization: string;
  message: string;
}

/** Prepara un correo. El sitio es estático: no recibe ni guarda lo que se escribe. */
export function buildMailto(to: string, { name, organization, message }: ContactMessage) {
  const subject = `Scripta walkthrough for ${organization.trim()}`;
  const body = `${message.trim()}\n\n${name.trim()}\n${organization.trim()}`.trim();
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
