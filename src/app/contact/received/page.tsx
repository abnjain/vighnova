import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactLeftPanel, ContactRightPanel } from "@/components/contact/ContactPanel";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { buildMetadata } from "@/lib/seo";
import { BUDGETS, PROJECT_TYPES } from "@/lib/validation";

export const metadata: Metadata = buildMetadata({
  title: "Brief Received — Thank You for Inquiring",
  description:
    "Your project brief has been received by Vighnova Studio. Our team reviews every inquiry personally and responds within 24 hours.",
  path: "/contact/received",
  noIndex: true,
});

export default async function InquiryReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{ scope?: string; budget?: string }>;
}) {
  const params = await searchParams;
  const scope = PROJECT_TYPES.includes(params.scope as (typeof PROJECT_TYPES)[number])
    ? (params.scope as string)
    : "Brand Identity";
  const budget = BUDGETS.includes(params.budget as (typeof BUDGETS)[number])
    ? (params.budget as string)
    : "$8k – $15k";

  return (
    <>
      <section aria-label="Inquiry confirmation" className="bg-bone pb-16 pt-[100px] lg:pb-24 lg:pt-[112px]">
        <div className="container-page">
          <div className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-obsidian/15 lg:grid-cols-12">
            <ContactLeftPanel as="p" />
            <ContactRightPanel>
              <div className="flex min-h-[620px] flex-col items-center justify-center gap-6 py-6 text-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-vermilion/40 bg-vermilion/10">
                  <Image
                    src="/images/graphics/lotus-bud-icon.svg"
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="size-7"
                  />
                </span>

                <p className="type-label flex items-center gap-2.5 text-obsidian">
                  <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                  / Received — ०९
                  <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                </p>

                <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]">
                  Brief received.
                  <br />
                  We&apos;re on it.
                </h1>

                <p className="max-w-[520px] text-[18px] leading-[27px] text-obsidian/85">
                  Divya and our team review every inquiry personally. Expect a thoughtful
                  response and calendar link within 24 hours.
                </p>

                <div className="mt-4 w-full max-w-[560px] rounded-[12px] border border-obsidian/10 bg-bone p-6 text-left">
                  <div className="flex items-center justify-between gap-4">
                    <p className="type-label text-obsidian/70">Inquiry summary</p>
                    <p className="type-label flex items-center gap-2 text-obsidian">
                      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-sage" />
                      Confirmed
                    </p>
                  </div>
                  <dl className="mt-5 grid grid-cols-1 gap-5 border-t border-obsidian/10 pt-5 sm:grid-cols-3">
                    <div>
                      <dt className="type-label text-obsidian/75">Selected scope</dt>
                      <dd className="mt-1.5 text-[16px] font-medium leading-5 text-obsidian">{scope}</dd>
                    </div>
                    <div className="sm:border-l sm:border-obsidian/10 sm:pl-5">
                      <dt className="type-label text-obsidian/75">Estimated budget</dt>
                      <dd className="mt-1.5 text-[16px] font-medium leading-5 text-obsidian">{budget}</dd>
                    </div>
                    <div className="sm:border-l sm:border-obsidian/10 sm:pl-5">
                      <dt className="type-label text-obsidian/75">Response SLA</dt>
                      <dd className="mt-1.5 text-[16px] font-medium leading-5 text-obsidian">&lt; 24 Hours</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-6">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-full border border-obsidian px-[25px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
                  >
                    Explore Case Studies →
                  </Link>
                  <Link
                    href="/contact"
                    className="text-[15px] font-medium text-obsidian underline underline-offset-4 transition-colors duration-150 hover:text-vermilion"
                  >
                    Submit another inquiry
                  </Link>
                </div>
              </div>
            </ContactRightPanel>
          </div>
        </div>
      </section>
      <OrnamentStrip />
      <Footer />
    </>
  );
}
