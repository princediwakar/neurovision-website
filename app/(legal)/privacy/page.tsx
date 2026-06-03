import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy - Neurovision Clinic",
  },
  description: "Learn how Neurovision Clinic collects, uses, and protects your data.",
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="text-muted-foreground">
        Last updated: May 18, 2025
      </p>

      <section>
        <h2 className="text-2xl font-semibold">1. Introduction</h2>
        <p>
          Welcome to Neurovision Clinic! This Privacy Policy explains how we collect, use, and protect your
          personal information when you use our services. By engaging with Neurovision Clinic, you agree to the terms
          outlined in this policy.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">2. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Personal Information:</strong> Name, email address, phone number, and other details you
            provide when booking an appointment or using our services.
          </li>
          <li>
            <strong>Medical Information:</strong> Health history, symptoms, and treatment details relevant to your care.
          </li>
          <li>
            <strong>Usage Data:</strong> Information about how you interact with our website, such as pages visited and time spent.
          </li>
          <li>
            <strong>Cookies and Tracking:</strong> We use cookies and similar technologies to enhance your experience and analyze website usage.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">3. How We Use Your Information</h2>
        <p>We use your information for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>To provide, maintain, and improve our medical services.</li>
          <li>To communicate with you about appointments, follow-ups, and health updates.</li>
          <li>To personalize your experience and provide relevant health information.</li>
          <li>To comply with legal obligations and protect patient rights.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">4. Data Sharing and Disclosure</h2>
        <p>We do not sell your personal information. However, we may share it in the following cases:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Medical Professionals:</strong> With doctors and specialists involved in your care.
          </li>
          <li>
            <strong>Legal Requirements:</strong> When required by law or to protect patient safety.
          </li>
          <li>
            <strong>Service Providers:</strong> With third-party vendors who assist in operating our clinic (e.g., IT support, billing).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">5. Data Security</h2>
        <p>
          We take reasonable measures to protect your data from unauthorized access, alteration, or
          destruction. All medical records are stored securely and accessed only by authorized personnel.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">6. Your Rights</h2>
        <p>You have the following rights regarding your data:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Access and update your personal information.</li>
          <li>Request deletion of your data, subject to legal and medical retention requirements.</li>
          <li>Opt-out of non-essential communications.</li>
          <li>Withdraw consent for data processing, where applicable.</li>
        </ul>
        <p>
          To exercise these rights, contact us at [Insert Contact Email].
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">7. Third-Party Links</h2>
        <p>
          Our website may contain links to third-party websites or services. We are not responsible for
          their privacy practices. Please review their policies before providing any information.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of significant
          changes by posting the new policy on our website or sending you an email.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">9. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at:
        </p>
        <p className="font-semibold">hello@neurovision.app</p>
        <p className="font-semibold">Phone: +91 8983229469</p>
        <p className="font-semibold">Address: 1st floor, above DCB Bank, Vikas Sadar, Neori, Ranchi, Jharkhand 835217</p>
      </section>
    </div>
  );
}