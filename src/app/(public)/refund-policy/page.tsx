import type { Viewport } from "next";
import { PolicyContact, PolicyPage, policyMetadata } from "@/components/public/PolicyPage";
import { POLICIES, POLICY_BUSINESS } from "@/lib/policies";

export const viewport: Viewport = { maximumScale: 5 };

export const metadata = policyMetadata(POLICIES.refund, "Wasana Bakers cancellation, order change and refund policy.");

export default function RefundPolicyPage() {
  return (
    <PolicyPage policy={POLICIES.refund}>
      <p>Every cake ordered on wasanaonline.lk is baked and decorated fresh for you. Because cakes are perishable and made to order, we cannot accept returns in the usual way. This policy explains when you can cancel or change an order, and when you are entitled to a refund.</p>
      <section>
        <h2>Cancelling your order</h2>
        <ul>
          <li>More than 72 hours before your pickup date: you can cancel, and we will refund the amount paid minus a LKR 100 cancellation fee.</li>
          <li>Less than 72 hours before your pickup date: preparation has already started, so the order cannot be refunded.</li>
          <li>Cancellations are accepted by phone only. Call us on {POLICY_BUSINESS.phone} with your order number.</li>
        </ul>
      </section>
      <section>
        <h2>Changing your order</h2>
        <p>You can change the pickup date, branch, flavour or cake message up to 72 hours before pickup, subject to availability. If a change affects the price, we will charge or refund the difference.</p>
      </section>
      <section>
        <h2>If something is wrong with your cake</h2>
        <ul>
          <li>Please check your cake when you collect it, before you leave the branch.</li>
          <li>Any problem must be reported to our staff at the time of pickup. We cannot accept complaints after the cake has left the branch.</li>
          <li>We do not replace cakes. We will give a refund if the cake does not match the design you ordered, or if it has major physical damage.</li>
          <li>We cannot accept responsibility for damage after the cake has left our branch, for example during transport or storage.</li>
        </ul>
      </section>
      <section>
        <h2>What is not covered by a refund</h2>
        <ul>
          <li>Small differences in colour, decoration or shape compared with the website photos. Every cake is handmade, so no two are exactly alike.</li>
          <li>Cakes not collected on the chosen pickup date. Uncollected cakes are kept until closing time that day.</li>
          <li>Incorrect details, such as the cake message, entered by the customer when ordering.</li>
        </ul>
      </section>
      <section>
        <h2>If we have to cancel</h2>
        <p>If we cannot fulfil your order for any reason, we will contact you as soon as possible and give you a full refund.</p>
      </section>
      <section>
        <h2>How refunds are paid</h2>
        <p>Once PayHere is activated, approved refunds for PayHere payments will be paid back to your original payment method through PayHere. Simulated payments do not collect money and do not generate refunds. Refunds are usually processed within 7–14 working days. The time for the money to reach your account depends on your bank.</p>
      </section>
      <PolicyContact />
    </PolicyPage>
  );
}
