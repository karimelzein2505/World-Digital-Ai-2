import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "WorldDigital AI Privacy Policy — how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  const updated = "April 1, 2025";

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: {updated}</p>

        <div className="prose prose-gray max-w-none text-gray-600 text-sm leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>
              WorldDigital AI (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you use our platform
              and services. Please read this policy carefully. If you disagree with any part of it, please
              discontinue use of our service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h2>
            <p className="mb-3">We collect information in the following ways:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Account information:</strong> Name, email address, company name, and billing details when you register.</li>
              <li><strong>Usage data:</strong> Log files, pages visited, features used, and timestamps of interactions.</li>
              <li><strong>Ad platform data:</strong> Campaign performance metrics and audience data from your connected Google, Meta, and Snapchat accounts.</li>
              <li><strong>Communications:</strong> Support tickets, email correspondence, and chat logs.</li>
              <li><strong>Device and technical data:</strong> IP address, browser type, operating system, and device identifiers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To provide, operate, and improve our AI marketing platform.</li>
              <li>To process payments and manage subscriptions.</li>
              <li>To optimize and automate your advertising campaigns.</li>
              <li>To send transactional emails, billing notices, and product updates.</li>
              <li>To respond to support requests and communicate with you.</li>
              <li>To detect, prevent, and address fraud and security incidents.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Data Sharing</h2>
            <p>
              We do not sell your personal data. We may share your information with:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li><strong>Service providers:</strong> Cloud infrastructure, payment processors, and analytics tools that help us operate the platform.</li>
              <li><strong>Ad platforms:</strong> Google, Meta, and Snapchat receive data necessary to manage campaigns on your behalf.</li>
              <li><strong>Legal authorities:</strong> When required by law, regulation, or valid legal process.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Data Retention</h2>
            <p>
              We retain your personal data for as long as your account is active and for a reasonable period
              thereafter to comply with legal obligations and resolve disputes. You may request deletion of
              your account and data by contacting us at privacy@worlddigital.ai.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>Access the personal data we hold about you.</li>
              <li>Correct inaccurate or incomplete data.</li>
              <li>Request deletion of your data.</li>
              <li>Object to certain processing activities.</li>
              <li>Data portability in a machine-readable format.</li>
            </ul>
            <p className="mt-3">To exercise these rights, contact us at privacy@worlddigital.ai.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Security</h2>
            <p>
              We implement industry-standard security measures including encryption at rest and in transit,
              access controls, and regular security audits. However, no method of transmission over the
              Internet is 100% secure and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Contact Us</h2>
            <p>
              For privacy-related inquiries, contact us at:{" "}
              <a href="mailto:privacy@worlddigital.ai" className="text-brand-600 hover:underline">
                privacy@worlddigital.ai
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
