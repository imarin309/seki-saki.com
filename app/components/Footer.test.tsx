import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/app/components/Footer";
import { getDictionary } from "@/i18n/dictionaries";

describe("Footer", () => {
  it.each([
    { locale: "ja", pathname: "/illust", termsHref: "/terms" },
    { locale: "en", pathname: "/en/illust", termsHref: "/en/terms" },
  ] as const)(
    "renders the artwork notice and terms link in $locale",
    ({ locale, pathname, termsHref }) => {
      vi.mocked(usePathname).mockReturnValue(pathname);
      const { footer } = getDictionary(locale);
      render(<Footer />);

      expect(screen.getByText(footer.artworkNotice)).toBeInTheDocument();
      expect(screen.getByRole("link", { name: footer.terms })).toHaveAttribute(
        "href",
        termsHref
      );
    }
  );
});
