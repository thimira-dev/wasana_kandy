import type { Viewport } from "next";
import { PolicyContact, PolicyPage, policyMetadata, PolicyLink } from "@/components/public/PolicyPage";
import { POLICIES, POLICY_BUSINESS } from "@/lib/policies";

export const viewport: Viewport = { maximumScale: 5 };

export const metadata = policyMetadata(POLICIES.terms, "Terms for ordering and collecting cakes from Wasana Bakers.");

export default function TermsPage() {
  return (
    <PolicyPage policy={POLICIES.terms}>
      <p>These terms apply to all orders placed on wasanaonline.lk, operated by {POLICY_BUSINESS.name}, {POLICY_BUSINESS.franchise}. By placing an order, you agree to these terms.</p>
      <section>
        <h2>Orders</h2>
        <ul>
          <li>All cakes are made to order. Orders must be placed at least 4 days before the pickup date.</li>
          <li>Your order is confirmed only when payment is successful and checkout shows that the order is confirmed. Simulated payments do not confirm an order for fulfilment.</li>
          <li>We may decline or cancel an order, with a full refund, if an item is unavailable, a branch is closed, or the order cannot be fulfilled.</li>
        </ul>
      </section>
      <section>
        <h2>Prices and payment</h2>
        <ul>
          <li>All prices are in Sri Lankan Rupees (LKR) and include applicable taxes unless stated otherwise.</li>
          <li>Once PayHere is activated, payment will be made online through PayHere using the methods shown at checkout. Checkout currently uses a simulation and does not collect real payments. We do not store your card details.</li>
          <li>The price you pay is the price shown at checkout for the cake and options you selected.</li>
        </ul>
      </section>
      <section>
        <h2>Pickup</h2>
        <ul>
          <li>Orders are for pickup only, at the branch and on the date you choose. We do not currently deliver.</li>
          <li>Please bring your order number or confirmation message when collecting.</li>
          <li>Cakes not collected by closing time on the pickup date may not be kept and are not refundable.</li>
        </ul>
      </section>
      <section>
        <h2>Cake designs and photos</h2>
        <ul>
          <li>Website photos show the design style. Because each cake is handmade, colours and decorations may vary slightly.</li>
          <li>For printed photo cakes, you confirm that you have the right to use any photo you upload. We may refuse images or messages that are offensive, unlawful or infringe someone else&#x27;s rights.</li>
        </ul>
      </section>
      <section>
        <h2>Allergies and storage</h2>
        <ul>
          <li>Our cakes may contain, or come into contact with, eggs, milk, wheat (gluten), nuts, soy and other allergens. Please contact us before ordering if you have an allergy.</li>
          <li>Store cakes in a cool place or refrigerator, and eat them within the time advised by our staff.</li>
        </ul>
      </section>
      <section>
        <h2>Cancellations and refunds</h2>
        <p>Cancellations, changes and refunds are covered by our <PolicyLink policy={POLICIES.refund} />.</p>
      </section>
      <section>
        <h2>Privacy</h2>
        <p>How we handle your personal information is explained in our <PolicyLink policy={POLICIES.privacy} />.</p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>We are responsible for providing the cake you ordered in good condition at pickup. To the extent allowed by law, our liability for any order is limited to the amount paid for that order.</p>
      </section>
      <section>
        <h2>Changes to these terms</h2>
        <p>We may update these terms from time to time. The version on this page when you place your order applies to that order.</p>
      </section>
      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka.</p>
      </section>
      <PolicyContact />
    </PolicyPage>
  );
}
