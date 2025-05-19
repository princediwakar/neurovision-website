import Link from 'next/link';
import React from 'react';
import { Icons } from './shared/icons';

const BookAppointmentBtn = ({ buttonText = "Book on WhatsApp" }: { buttonText?: string }) => {
  return (
    <Link
      href="https://wa.me/+919955707207?text=Hi,%20I%20want%20to%20book%20an%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-primary text-primary-foreground rounded-full transition-all hover:bg-primary/90 text-sm sm:text-base"
    >
      {buttonText}
      <Icons.arrowRight className="ml-2 size-3 sm:size-4" />
    </Link>
  );
};

export default BookAppointmentBtn;
