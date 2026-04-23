import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "WorldDigital AI Terms and Conditions — the rules and agreements governing use of our platform.",
};

export default function TermsPage() {
  const updated = "April 1, 2025";

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: {updated}</p>

        <div className="prose prose-gray max-w-none text-gray-600 text-sm leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using WorldDigital AI&apos;s platform and services, you agree to be bound by these
              Terms and Conditions. If you do not agree, you may not use our services. These terms constitute
              a legally binding agreement between you and WorldDigital AI.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Description of Services</h2>
            <p>
              WorldDigital AI provides an AI-powered digital marketing automation platform that manages
              advertising campaigns on third-party platforms including Google, Meta, and Snapchat on your
              behalf. You retain full ownership of your ad accounts and campaign data at all times.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Account Responsibilities</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
              <li>You must provide accurate and complete information during registration.</li>
              <li>You must notify us immediately of any unauthorized access to your account.</li>
              <li>You are responsible for all activity that occurs under your account.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Billing and Payment</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Subscriptions are billed monthly or annually in advance.</li>
              <li>Advertising spend is billed directly by the respective ad platforms, not by WorldDigital AI.</li>
              <li>You authorize us to charge your payment method on a recurring basis.</li>
              <li>Prices may be updated with 30 days&apos; notice for existing subscribers.</li>
              <li>Subscription fees are non-refundable except as required by applicable law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Acceptable Use</h2>
            <p>You agree not to use our services to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>Violate any applicable law or regulation.</li>
              <li>Promote illegal products, services, or activities.</li>
              <li>Create deceptive or misleading advertising.</li>
              <li>Infringe on intellectual property rights of third parties.</li>
              <li>Attempt to gain unauthorized access to our systems or other users&apos; accounts.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, WorldDigital AI shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages arising from your use of the platform.
              Our total liability for any claim shall not exceed the amounts paid by you in the 12 months
              preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Termination</h2>
            <p>
              Either party may terminate this agreement at any time. We reserve the right to suspend or
              terminate accounts that violate these terms. Upon termination, your right to access the
              platform ceases immediately and your data will be retained per our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Governing Law</h2>
            <p>
              These terms are governed by the laws of the jurisdiction in which WorldDigital AI is
              incorporated, without regard to conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Contact</h2>
            <p>
              For questions about these terms, contact us at:{" "}
              <a href="mailto:legal@worlddigital.ai" className="text-brand-600 hover:underline">
                legal@worlddigital.ai
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
