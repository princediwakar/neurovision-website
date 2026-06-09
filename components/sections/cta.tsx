import BookAppointmentBtn from "../BookAppointmentBtn";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { getTranslations } from "next-intl/server";

export default async function CTA({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.cta");
  return (
    <section className="py-20 w-full relative mt-16 overflow-hidden">
      <div className="absolute inset-0 w-screen left-1/2 -translate-x-1/2 bg-gradient-to-br from-blue-500 to-teal-400 dark:bg-gradient-to-br dark:from-blue-700 dark:to-teal-500" />
      <div className="relative z-10">
        <MaxWidthWrapper>
          <div className="text-center space-y-8">
            <h2 className="text-4xl font-bold text-white dark:text-white sm:text-5xl lg:text-6xl">
              {t("heading")}
            </h2>
            <p className="text-lg text-gray-100 dark:text-gray-300 max-w-2xl mx-auto">
              {t("description")}
            </p>
            <div className="mt-8">
              <BookAppointmentBtn buttonText={t("buttonText")} />
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
    </section>
  );
}
