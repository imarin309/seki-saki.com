"use client";

import { motion } from "motion/react";
import { BookLink } from "@/app/components/BookLink";
import { PageHeader } from "@/app/components/PageHeader";
import { PROSE, fadeIn } from "@/app/design";
import { withLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function TermsContent({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
      <PageHeader kicker={dict.terms.kicker} title={dict.terms.title} />

      <motion.div {...fadeIn(0.3)} className="max-w-2xl space-y-16">
        {dict.terms.sections.map(({ heading, body, items }) => (
          <section key={heading}>
            <h2 className="mb-5 font-display text-xl tracking-[0.06em] text-ink">
              {heading}
            </h2>
            {body && <p className={PROSE}>{body}</p>}
            {items && (
              <ul className={`${PROSE} list-disc space-y-1 pl-5`}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <BookLink href={withLocale(locale, "/contact")}>
          {dict.terms.contactLink}
        </BookLink>
      </motion.div>
    </div>
  );
}
