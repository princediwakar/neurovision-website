import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Terms of Service - Neurovision Clinic",
  },
  description: "Learn the rules and guidelines for using Neurovision Clinic's services.",
};

export default function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <p className="text-muted-foreground">
        Last updated: May 18, 2025
      </p>

      <section>
        <h2 className="text-2xl font-semibold">1. Acceptance of Terms</h2>
        <p>
          By accessing or using Neurovision Clinic (&quot;the Clinic&quot;), you agree to be bound by these Terms of Service
          (&quot;Terms&quot;). If you do not agree to these Terms, you may not use our services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">2. Use of Services</h2>
        <p>You agree to use the Clinic&apos;s services only for lawful purposes and in accordance with these Terms:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>You must provide accurate and complete information when booking appointments or using our services.</li>
          <li>You are responsible for maintaining the confidentiality of your medical records and account information.</li>
          <li>You agree not to use the Clinic&apos;s services for any illegal or unauthorized purpose.</li>
          <li>You must not interfere with or disrupt the operation of the Clinic&apos;s services.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">3. Intellectual Property</h2>
        <p>
          All content, features, and functionality of the Clinic&apos;s website and services, including but not limited to text,
          graphics, logos, and software, are the property of Neurovision Clinic or its licensors and are
          protected by intellectual property laws.
        </p>
        <p>
          You may not reproduce, distribute, modify, or create derivative works of any content
          without our prior written consent.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">4. Patient Responsibilities</h2>
        <p>
          As a patient, you are responsible for providing accurate health information, attending scheduled appointments,
          and following the treatment plans prescribed by our doctors.
        </p>
        <p>
          You agree not to misuse the Clinic&apos;s services or engage in any behavior that could harm the Clinic or its staff.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">5. Prohibited Activities</h2>
        <p>You agree not to engage in any of the following activities:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Violating any applicable laws or regulations.</li>
          <li>Harassing, abusing, or harming Clinic staff or other patients.</li>
          <li>Uploading viruses or malicious code to the Clinic&apos;s systems.</li>
          <li>Attempting to gain unauthorized access to the Clinic&apos;s records or systems.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">6. Limitation of Liability</h2>
        <p>
          Neurovision Clinic and its affiliates shall not be liable for any indirect, incidental, or
          consequential damages arising out of your use of our services. In no event shall our total
          liability exceed the amount you paid for the services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">7. Termination</h2>
        <p>
          We reserve the right to terminate or suspend your access to the Clinic&apos;s services at any time, without
          notice, for any reason, including but not limited to a violation of these Terms.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">8. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. We will notify you of significant changes by
          posting the new Terms on our website or sending you an email. Your continued use of the Clinic&apos;s
          services after such changes constitutes your acceptance of the updated Terms.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">9. Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of Ranchi, Jharkhand, without regard to its conflict of law principles.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">10. Contact Us</h2>
        <p>
          If you have any questions about these Terms of Service, please contact us at:
        </p>
        <p className="font-semibold">hello@neurovision.app</p>
        <p className="font-semibold">Phone: +91 8983229469</p>
        <p className="font-semibold">Address: 1st floor, above DCB Bank, Vikas Sadar, Neori, Ranchi, Jharkhand 835217</p>
      </section>
    </div>
  );
}