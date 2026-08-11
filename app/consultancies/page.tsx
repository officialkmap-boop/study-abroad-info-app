import { notFound } from "next/navigation";
import { ConsultancyBrowser } from "@/components/consultancy-browser";
import { MotionReveal } from "@/components/motion-reveal";
import { isConsultancyDirectoryEnabled } from "@/lib/feature-flags";
import { getPublicConsultancyProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Consultancies",
};

export default function ConsultanciesPage() {
  const consultancies = getPublicConsultancyProfiles();

  if (!isConsultancyDirectoryEnabled() || !consultancies.length) {
    notFound();
  }

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Consultancies</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Compare consultancy profiles before you trust the pitch.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            These pages show where a consultancy is based, which destinations it
            serves, what it claims to help with, and whether the public record
            supports those claims.
          </p>
        </div>

        <div data-motion-item>
          <ConsultancyBrowser consultancies={consultancies} />
        </div>
      </section>
    </MotionReveal>
  );
}
