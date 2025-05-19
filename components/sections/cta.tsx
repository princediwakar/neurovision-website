import BookAppointmentBtn from "../BookAppointmentBtn";

export default function CTA() {
  return (
    <section className="bg-gradient-to-br from-[#f0f4ff] via-[#e0e9ff] to-[#d0dfff] dark:bg-gradient-to-br dark:from-[#1a1a2e] dark:via-[#16213e] dark:to-[#0f3460] py-20 sm:py-24 lg:py-28 w-full relative mt-16">
      <div className="absolute inset-0 -mx-[calc((100vw-100%)/2)] bg-gradient-to-br from-[#f0f4ff] via-[#e0e9ff] to-[#d0dfff] dark:bg-gradient-to-br dark:from-[#1a1a2e] dark:via-[#16213e] dark:to-[#0f3460]" />
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              Book Your Visit Today
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Message us on WhatsApp or call to book your brain or eye visit. We provide in-person or online care for Ranchi, Jharkhand, Bihar, West Bengal, and Chhattisgarh, with flexible scheduling. Easily reachable from Patna, Durgapur, Raipur, and more. Reply within 2 hours.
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