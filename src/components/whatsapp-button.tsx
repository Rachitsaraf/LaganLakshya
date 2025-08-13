'use client';

import Link from 'next/link';

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-8 w-8"
  >
    <path
      d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.34 4.94l-1.36 4.95 5.07-1.34c1.44.83 3.09 1.26 4.86 1.26h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.47 14.38c-.2-.1-1.2-.59-1.38-.66-.19-.07-.32-.1-.46.1s-.52.66-.64.79c-.12.13-.24.15-.44.05-.2-.1-1.25-.46-2.38-1.47-.88-.78-1.48-1.73-1.65-2.02-.17-.29-.01-.45.09-.59.09-.12.2-.3.3-.4.1-.12.15-.2.23-.33.07-.13.04-.25-.02-.35-.06-.1-.46-1.1-1.84-2.28-.15-.12-.3-.12-.41-.12-.12 0-.24-.02-.36-.02s-.3.04-.46.2c-.15.15-.59.58-.59 1.42s.61 1.65.69 1.77c.09.12 1.19 1.82 2.89 2.54.4.17.65.28.88.35.48.17.91.14 1.25.09.38-.06.74-.24.88-.47.14-.23.14-.43.1-.53-.05-.09-.18-.15-.38-.25z"
    />
  </svg>
);


export function WhatsAppButton({ phoneNumber }: { phoneNumber: string }) {
  const whatsappLink = `https://wa.me/91${phoneNumber}`;

  return (
    <Link
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </Link>
  );
}
