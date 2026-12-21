import { BRAND } from '../config/brand';
import { SectionTitle } from './SectionTitle';
import { ThemeButton } from './ThemeButton';

interface FinalCtaBannerProps {
  headingPrefix?: string;
  headingAccent?: string;
  description?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export function FinalCtaBanner({
  headingPrefix = "Let's Build Something",
  headingAccent = 'Meaningful Together.',
  description = `Have an idea, a complex engineering challenge or a product to launch? Let's discuss how ${BRAND.name} can help.`,
  ctaLabel = 'Start Your Project',
  ctaTo = '/start-a-project',
}: FinalCtaBannerProps) {
  return (
    <section className="bg-[#0D0D0D] py-16 lg:py-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[40px] bg-[#151414] border border-white/15 p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="ed-radial-glow absolute -right-40 -top-40 w-[640px] h-[640px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <SectionTitle
                eyebrow="Start a Conversation"
                titlePrefix={headingPrefix}
                titleAccent={headingAccent}
                className="mb-4"
              />
              <p className="text-base sm:text-lg text-white/65 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <ThemeButton label={ctaLabel} to={ctaTo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
