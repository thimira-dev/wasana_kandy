import type { Viewport } from "next";
import { PolicyContact, PolicyPage, policyMetadata } from "@/components/public/PolicyPage";
import { POLICIES, POLICY_BUSINESS } from "@/lib/policies";

export const viewport: Viewport = { maximumScale: 5 };

export const metadata = policyMetadata(POLICIES.privacy, "How Wasana Bakers handles personal information.");

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage policy={POLICIES.privacy}>
      <p>{POLICY_BUSINESS.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what personal information we collect when you use wasanaonline.lk, how we use it, and the choices you have. We handle personal data in line with Sri Lanka&#x27;s Personal Data Protection Act No. 9 of 2022.</p>
      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>Contact details: your name, email address and phone number(s).</li>
          <li>Order details: the cake you choose, your options, cake message, pickup branch and pickup date.</li>
          <li>Photos you provide for printed cakes, if any.</li>
          <li>Payment information: checkout currently simulates payments and does not collect card or bank details. Once PayHere is activated, you will enter your card or bank details on PayHere&#x27;s secure page. Our website will receive information about the transaction and its status and will not store your full card or bank details.</li>
          <li>Technical data: we use cookies to maintain your checkout session and browser storage to keep your cart and checkout details available while you shop.</li>
        </ul>
      </section>
      <section>
        <h2>How we use your information</h2>
        <ul>
          <li>To prepare your order and have it ready at your chosen branch.</li>
          <li>To show your order and payment status and to contact you about your order.</li>
          <li>To process payments and refunds.</li>
          <li>To improve our website and service.</li>
          <li>To send you offers, only if you have agreed to receive them. You can opt out at any time.</li>
        </ul>
      </section>
      <section>
        <h2>Who we share it with</h2>
        <p>We do not sell or rent your personal information. We only share it with:</p>
        <ul>
          <li>PayHere, to process your payment once PayHere is activated.</li>
          <li>Service providers that help us run the website, such as hosting and storage, who may only use it for that purpose.</li>
          <li>Government authorities, if required by law.</li>
        </ul>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>We keep order records for as long as needed to provide our service and to meet legal and accounting requirements.</p>
      </section>
      <section>
        <h2>Security</h2>
        <p>Our website uses HTTPS encryption. Staff access to order records is restricted by account roles.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You can ask to see, correct or delete the personal information we hold about you, or stop marketing messages, by contacting us using the details below.</p>
      </section>
      <section>
        <h2>Changes to this policy</h2>
        <p>We may update this policy from time to time. The latest version will always be on this page.</p>
      </section>
      <PolicyContact />
    </PolicyPage>
  );
}
