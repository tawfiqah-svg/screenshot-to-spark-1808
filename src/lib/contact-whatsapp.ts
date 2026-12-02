import { contactWhatsApp } from "@/data/site";

export function contactWhatsAppUrl(details: { name: string; email: string; phone: string; message: string }) {
  const number = contactWhatsApp?.number;
  if (!number) return null;
  const text = [
    "Hi, I'd like to enquire about personal training.",
    `Name: ${details.name.trim()}`,
    `Email: ${details.email.trim()}`,
    `Phone / WhatsApp number: ${details.phone.trim()}`,
    ...(details.message.trim() ? [`Message: ${details.message.trim()}`] : []),
  ].join("\n");
  return `https://web.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(text)}`;
}