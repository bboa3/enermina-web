import { site } from '@/config/site';

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  reason: string;
  subject: string;
  message: string;
}

export type ContactResult = 'sent' | 'whatsapp';

/**
 * Com `contactEndpoint` definido, envia a mensagem por POST e lança erro se falhar.
 * Sem ele, abre o WhatsApp com a mensagem já escrita, para o visitante a enviar.
 */
export async function sendContactMessage(data: ContactMessage): Promise<ContactResult> {
  if (site.contactEndpoint) {
    const response = await fetch(site.contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Contact request failed: ${response.status}`);
    return 'sent';
  }

  const text = [
    `*${data.reason}*`,
    data.subject && `Assunto: ${data.subject}`,
    `Nome: ${data.name}`,
    `Email: ${data.email}`,
    data.phone && `Telefone: ${data.phone}`,
    `\n${data.message}`,
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  // Se o browser bloquear a janela nova, abre na mesma.
  const popup = window.open(url, '_blank');
  if (popup) popup.opener = null;
  else window.location.assign(url);
  return 'whatsapp';
}
