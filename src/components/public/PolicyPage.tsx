import type { Metadata } from "next";
import Link from "next/link";
import { POLICIES, POLICY_BUSINESS } from "@/lib/policies";

type Policy = (typeof POLICIES)[keyof typeof POLICIES];

export function policyMetadata(policy: Policy, description: string): Metadata {
  return {
    title: `${policy.title} | Wasana Bakers`,
    description,
    alternates: { canonical: `${POLICY_BUSINESS.website}${policy.href}` },
  };
}

export function PolicyPage({ policy, children }: { policy: Policy; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 text-stone-800 sm:px-8 sm:py-16">
      <header className="mb-8 border-b border-amber-200 pb-6">
        <h1 className="font-serif text-3xl font-bold text-stone-950 sm:text-5xl">{policy.title}</h1>
      </header>
      <div className="space-y-7 break-words leading-relaxed [&_h2]:mb-2 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-stone-950 [&_li+li]:mt-2 [&_p+ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
      <nav aria-label="Related policies" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-amber-200 pt-5 text-sm">
        {Object.values(POLICIES).filter(({ href }) => href !== policy.href).map((related) => (
          <PolicyLink key={related.href} policy={related} />
        ))}
      </nav>
    </article>
  );
}

export function PolicyLink({ policy }: { policy: Policy }) {
  return <Link href={policy.href} className="font-semibold text-amber-900 underline underline-offset-4 hover:text-amber-700">{policy.title}</Link>;
}

export function PolicyContact() {
  return (
    <section>
      <h2>Contact us</h2>
      <p>{POLICY_BUSINESS.name}</p>
      <p>Phone: <a className="underline" href={`tel:${POLICY_BUSINESS.phoneInternational.replaceAll(" ", "")}`}>{POLICY_BUSINESS.phone}</a> ({POLICY_BUSINESS.phoneInternational})</p>
      <p>Email: <a className="underline break-all" href={`mailto:${POLICY_BUSINESS.email}`}>{POLICY_BUSINESS.email}</a></p>
    </section>
  );
}
