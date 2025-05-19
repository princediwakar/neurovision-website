import BookAppointmentBtn from "../BookAppointmentBtn";

export default function CTA() {
  return (
    <section className="bg-gradient-to-br from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc] dark:bg-gradient-to-br dark:from-[#1e3a8a] dark:via-[#1e40af] dark:to-[#1d4ed8] py-20 sm:py-24 lg:py-28 w-full relative mt-16">
      <div className="absolute inset-0 -mx-[calc((100vw-100%)/2)] bg-gradient-to-br from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc] dark:bg-gradient-to-br dark:from-[#1e3a8a] dark:via-[#1e40af] dark:to-[#1d4ed8]" />
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              Book Your Visit Today
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Get expert care for brain, eye, and spine conditions in Ranchi. Serving Jharkhand, Bihar, West Bengal, and Chhattisgarh. Book now on WhatsApp—we’re here to help.
            </p>
            <div className="mt-8">
              <BookAppointmentBtn
                buttonText="Book on WhatsApp"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}