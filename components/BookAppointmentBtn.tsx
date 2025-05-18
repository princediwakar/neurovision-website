import Link from 'next/link'
import React from 'react'
import { Icons } from './shared/icons'

const BookAppointmentBtn = ({ buttonText = "Book on WhatsApp" }: { buttonText?: string }) => {
  return (
<Link
  href="https://wa.me/+918983229469?text=Hi,%20I%20want%20to%20book%20an%20appointment."
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-full transition-all hover:bg-primary/90"
>
  {buttonText}
  <Icons.arrowRight className="ml-2 size-4" />
</Link>
  )
}

export default BookAppointmentBtn