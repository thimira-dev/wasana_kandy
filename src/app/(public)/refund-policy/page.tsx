import type { Viewport } from "next";
import { PolicyContact, PolicyPage, policyMetadata } from "@/components/public/PolicyPage";
import { POLICIES } from "@/lib/policies";

export const viewport: Viewport = { maximumScale: 5 };

export const metadata = policyMetadata(POLICIES.refund, "Wasana Bakers cancellation, order change and refund policy.");

export default function RefundPolicyPage() {
  return (
    <PolicyPage policy={POLICIES.refund}>
      <p>Every cake ordered on wasanaonline.lk is baked and decorated fresh for you. Because our cakes are perishable and made to order, we do not accept returns or customer-requested cancellations after an order has been placed.</p>
      <section>
        <h2>Cancelling your order</h2>
        <ul>
          <li>All orders are final once placed and cannot be cancelled by the customer.</li>
          <li>Payments made for orders are non-refundable except in circumstances specified in this policy or as required by applicable law.</li>
          <li>Customers are advised to carefully review their order details before placing an order.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2>Changing your order</h2>
        <p>Once payment has been completed, your order is final and cannot be modified. This includes changes to the pickup date, pickup branch, cake design, flavour, size, cake message or any other order details.</p>
        <p>Please carefully review all order details before completing your payment.</p>
      </section>
      <section>
        <h2>If something is wrong with your cake</h2>
        <ul>
          <li>Please carefully inspect your cake when collecting it, before leaving the branch.</li>
          <li>Any visible major physical damage must be reported to our staff at the time of pickup.</li>
          <li>Refunds for collected cakes will only be provided where major physical damage is identified and verified by our staff, except where otherwise required by applicable law.</li>
          <li>We do not offer cake replacements under our standard refund policy.</li>
          <li>We cannot accept responsibility for damage caused by transportation, handling or improper storage after the cake has been collected.</li>
        </ul>
      </section>
      <section>
        <h2>What is not covered by a refund</h2>
        <ul>
          <li>Customer-requested cancellations after an order has been placed.</li>
          <li>Changes of mind or personal preferences.</li>
          <li>Minor differences in colour, decoration, design or shape compared with website photographs. Every cake is handmade, so no two are exactly alike.</li>
          <li>Cakes not collected on the chosen pickup date. Uncollected cakes are kept until closing time that day.</li>
          <li>Incorrect details, such as the cake message, entered by the customer when ordering.</li>
          <li>Damage caused after collection due to transportation, handling or improper storage.</li>
        </ul>
      </section>
      <section>
        <h2>If we have to cancel</h2>
        <p>If we cannot fulfil your order for any reason, we will contact you as soon as possible and provide a full refund of any payment received.</p>
      </section>
      <section className="space-y-2">
        <h2>How refunds are paid</h2>
        <p>Once PayHere is activated, approved refunds for PayHere payments will be paid back to your original payment method through PayHere.</p>
        <p>Simulated payments do not collect money and do not generate refunds.</p>
        <p>Refunds are usually processed within 7–14 working days. The time for the money to reach your account depends on your bank.</p>
      </section>
      <section>
        <h2>Consumer rights</h2>
        <p>Nothing in this policy excludes or restricts any consumer rights or remedies available under applicable Sri Lankan law.</p>
      </section>
      <PolicyContact />
    </PolicyPage>
  );
}
