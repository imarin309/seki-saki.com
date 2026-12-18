import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TermsContent from "@/app/components/pages/TermsContent";
import { getDictionary } from "@/i18n/dictionaries";

describe("TermsContent", () => {
  it.each([
    { locale: "ja", contactHref: "/contact" },
    { locale: "en", contactHref: "/en/contact" },
  ] as const)(
    "renders every section and the contact link in $locale",
    ({ locale, contactHref }) => {
      const { terms } = getDictionary(locale);
      render(<TermsContent locale={locale} />);

      expect(
        screen.getByRole("heading", { level: 1, name: terms.title })
      ).toBeInTheDocument();
      for (const { heading, body, items = [] } of terms.sections) {
        expect(
          screen.getByRole("heading", { level: 2, name: heading })
        ).toBeInTheDocument();
        for (const text of body ? [body, ...items] : items) {
          expect(screen.getByText(text)).toBeInTheDocument();
        }
      }
      expect(
        screen.getByRole("link", { name: terms.contactLink })
      ).toHaveAttribute("href", contactHref);
    }
  );
});
