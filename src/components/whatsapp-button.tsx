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
      fillRule="evenodd"
      d="M18.403 5.633A8.919 8.919 0 0012.053 3c-4.948 0-8.976 4.027-8.976 8.975 0 1.582.413 3.126 1.198 4.488L3 21l4.629-1.224a8.948 8.948 0 004.424 1.122h.004c4.947 0 8.975-4.027 8.975-8.975a8.926 8.926 0 00-2.629-6.315zM12.053 19.582c-1.35 0-2.652-.34-3.795-.957l-.272-.162-2.824.741.753-2.753-.177-.282a7.14 7.14 0 01-1.14-3.973c0-4.006 3.248-7.254 7.254-7.254a7.26 7.26 0 015.133 2.125 7.254 7.254 0 012.125 5.133c0 4.006-3.248 7.254-7.254 7.254zm3.93-5.225c-.21-.105-1.233-.609-1.425-.678s-.33-.105-.47.105c-.135.21-.54.678-.66.813s-.24.15-.45.045c-.21-.105-.893-.33-1.7-.1.05-.63.63-1.29.81-1.5s.33-.27.45-.105c.105.09.24.21.315.33.075.12.105.195.15.33s.015.24-.03.345c-.045.105-.09.12-.195.21-.105.09-.21.15-.315.21-.105.06-.21.12-.3.06-.09-.06-1.02-1.08-1.02-2.04s-.75-1.44-.75-1.44c0-.36.33-.51.51-.51s.315-.015.42-.015c.105 0 .21-.015.33-.015s.315.015.47.015c.15 0 .33-.03.47-.045s.33-.105.47-.105c.135 0 .27-.015.39-.015s.33-.015.47-.015c.135 0 .27-.015.39-.015l.12.015c.3.03.45.165.6.39.15.225.21.45.21.69s.015.54-.03.69c-.045.15-.15.27-.33.405z"
      clipRule="evenodd"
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
