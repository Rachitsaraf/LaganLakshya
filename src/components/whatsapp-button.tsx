'use client';

import Link from 'next/link';

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    className="h-8 w-8 text-white"
  >
    <path
      fill="currentColor"
      d="M16.1,0A16,16,0,0,0,0,16.1C0,25.1,7.2,32,16.1,32h0a16.1,16.1,0,0,0,11.2-4.2L32,32l-1.3-4.5A15.9,15.9,0,0,0,16.1,0Z"
    ></path>
    <path
      fill="#43d854"
      d="M26.2,24.1a1,1,0,0,1-1.4.2l-3.5-2.2a1,1,0,0,1-.5-1.1,10.1,10.1,0,0,0,1.2-4.8,10.4,10.4,0,0,0-10.3-10.3,10.3,10.3,0,0,0-10.3,10.3,10.3,10.3,0,0,0,10.3,10.3,9.5,9.5,0,0,0,5.3-1.6l3.5,2.2a1,1,0,0,1,.6.9,1,1,0,0,1-.2.7Z"
    ></path>
    <path
      fill="currentColor"
      d="M19.3,16.8a2.5,2.5,0,0,1-3.2.9,7.6,7.6,0,0,1-4.2-4.2,2.5,2.5,0,0,1,.9-3.2L11.9,9l-1-1.7-1.3.8a4.8,4.8,0,0,0-1.7,4.3,9.6,9.6,0,0,0,9.6,9.6,4.8,4.8,0,0,0,4.3-1.7l.8-1.3L20.9,18Z"
    ></path>
  </svg>
);


export function WhatsAppButton({ phoneNumber }: { phoneNumber: string }) {
  const whatsappLink = `https://wa.me/91${phoneNumber}`;

  return (
    <Link
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 shadow-lg transition-transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </Link>
  );
}
