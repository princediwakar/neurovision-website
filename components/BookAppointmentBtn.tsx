import Link from 'next/link';
import React from 'react';
import { Icons } from './shared/icons';

const BookAppointmentBtn = ({ buttonText = "Book on WhatsApp" }: { buttonText?: string }) => {
  return (
    <Link
      href="https://wa.me/+919955707207?text=Hi,%20I%20want%20to%20book%20an%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-green-500 text-white rounded-full transition-all hover:bg-primary/90 text-sm sm:text-base"
    >
      <Icons.whatsapp className="mr-2 size-4 sm:size-5 text-white" /> {/* Added text-green-500 for green color */}
      {buttonText}
    </Link>
  );
};

export default BookAppointmentBtn;