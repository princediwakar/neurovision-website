import Link from 'next/link';
import React from 'react';
import { Icons } from './shared/icons';

const BookAppointmentBtn = ({ buttonText = "Book on WhatsApp", className = "" }: { buttonText?: string; className?: string }) => {
  return (
    <Link
      href="https://wa.me/919955707207"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 bg-green-700 text-white rounded-full transition-all hover:bg-primary/90 text-sm sm:text-base ${className}`}
    >
      <Icons.whatsapp className="mr-2 size-4 sm:size-5 text-white" />
      {buttonText}
    </Link>
  );
};

export default BookAppointmentBtn;