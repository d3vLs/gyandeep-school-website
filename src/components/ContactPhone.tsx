import { Phone } from "lucide-react";
import { schoolData } from "@/data/school";

interface ContactPhoneProps {
  className?: string;
  iconClassName?: string;
}

/**
 * Renders the school phone number:
 * - On mobile (< lg): opens WhatsApp chat with the school number
 * - On desktop (>= lg): non-interactive text (no click action)
 */
export function ContactPhone({
  className = "",
  iconClassName = "w-4 h-4",
}: ContactPhoneProps) {
  return (
    <>
      <a
        href={schoolData.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`lg:hidden inline-flex items-center gap-1.5 ${className}`}
      >
        <Phone className={iconClassName} />
        <span>{schoolData.contact.phone}</span>
      </a>
      <span className={`hidden lg:inline-flex items-center gap-1.5 ${className}`}>
        <Phone className={iconClassName} />
        <span>{schoolData.contact.phone}</span>
      </span>
    </>
  );
}
