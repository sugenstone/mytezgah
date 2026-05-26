import { getSettings } from "@/lib/actions/settings";

export default async function WhatsAppButton() {
  const s = await getSettings(["whatsapp_number", "whatsapp_message"]);
  const raw = s["whatsapp_number"] ?? "";

  if (!raw.trim()) return null;

  // Sadece rakamlar — "+" varsa koru, boşluk ve tire temizle
  const number = raw.replace(/[^\d+]/g, "");
  const message = encodeURIComponent(
    s["whatsapp_message"] ?? "Merhaba, bilgi almak istiyorum."
  );
  const waHref = `https://wa.me/${number}?text=${message}`;
  const telHref = `tel:${number}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      {/* Telefon butonu */}
      <a
        href={telHref}
        aria-label="Telefon ile ara"
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg bg-black hover:bg-neutral-800 transition-colors group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-white"
          aria-hidden="true"
        >
          <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.47 11.47 0 003.58.57 1 1 0 011 1V21a1 1 0 01-1 1C10.06 22 2 13.94 2 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
        </svg>
        <span className="absolute right-16 whitespace-nowrap bg-black/80 text-white text-xs px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Hemen ara
        </span>
      </a>

      {/* WhatsApp butonu */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geç"
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#20bd5a] transition-colors group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white"
          aria-hidden="true"
        >
          <path d="M16 2C8.27 2 2 8.27 2 16c0 2.44.65 4.82 1.88 6.9L2 30l7.32-1.86A13.9 13.9 0 0016 30c7.73 0 14-6.27 14-14S23.73 2 16 2zm0 25.4a11.37 11.37 0 01-5.8-1.58l-.41-.25-4.34 1.1 1.13-4.22-.27-.44A11.37 11.37 0 014.6 16C4.6 9.7 9.7 4.6 16 4.6S27.4 9.7 27.4 16 22.3 27.4 16 27.4zm6.28-8.52c-.34-.17-2.02-1-2.34-1.11-.32-.11-.55-.17-.78.17-.23.34-.9 1.11-1.1 1.34-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.58-.78-.59h-.67c-.23 0-.6.09-.91.43-.31.34-1.19 1.16-1.19 2.84s1.22 3.3 1.39 3.52c.17.23 2.4 3.66 5.82 5.14.81.35 1.44.56 1.94.72.81.26 1.55.22 2.14.13.65-.1 2.02-.83 2.3-1.62.29-.8.29-1.48.2-1.62-.08-.14-.31-.23-.65-.4z" />
        </svg>
        <span className="absolute right-16 whitespace-nowrap bg-black/80 text-white text-xs px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          WhatsApp&apos;tan yaz
        </span>
      </a>
    </div>
  );
}
