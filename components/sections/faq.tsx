import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { HeaderSection } from "@/components/shared/header-section";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What conditions do you treat at Neurovision Clinic?",
    answer: "At Neurovision Clinic in Ranchi, we specialize in neurology and ophthalmology, treating conditions such as migraines, epilepsy, stroke, Parkinson’s disease, cataracts, glaucoma, and retinal disorders. Our team of experts provides comprehensive care for patients from Jharkhand, Bihar, West Bengal, and Chhattisgarh.",
  },
  {
    question: "How do I book an appointment?",
    answer: "You can book an appointment by clicking the 'Book on WhatsApp' button on our website or calling us directly at +91 99557 07207. We also offer online scheduling for your convenience.",
  },
  {
    question: "Do you offer video consultations?",
    answer: "Yes, we offer video consultations for patients who cannot visit the clinic in person. This service is ideal for follow-ups, second opinions, and non-emergency consultations, especially for patients traveling from Bihar, West Bengal, or Chhattisgarh.",
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring your ID, medical records, any previous test results, and a list of current medications. If you have insurance, bring your insurance card as well. For patients traveling from other states, we recommend carrying all relevant medical documents.",
  },
  {
    question: "What are your clinic hours?",
    answer: "Our clinic in Ranchi is open Monday to Saturday from 9:00 AM to 8:00 PM. We are closed on Sundays and public holidays.",
  },
  {
    question: "How do I reach Neurovision Clinic from the railway station or airport?",
    answer: "Our clinic is conveniently located in Ranchi and is easily accessible from the railway station and airport. You can take a taxi or auto-rickshaw. Our address: 1st floor, above DCB Bank, Vikas Sadar, Neori, Ranchi. You can call us at +91 99557 07207.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-12 bg-background">
      <MaxWidthWrapper>
        <HeaderSection
          label="FAQs"
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services in Ranchi, Jharkhand."
        />
        <Accordion type="single" collapsible className="mt-8 space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </MaxWidthWrapper>
    </section>
  );
}