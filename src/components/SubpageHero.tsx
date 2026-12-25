interface SubpageHeroProps {
  slug: "servicios" | "proyectos" | "proceso" | "cotizar";
  eyebrow: string;
  title: string;
  subtitle: string;
  imageAlt: string;
}

export function SubpageHero({
  slug,
  eyebrow,
  title,
  subtitle,
  imageAlt,
}: SubpageHeroProps) {
  return (
    <section className="relative flex min-h-[60vh] w-full overflow-hidden bg-[#071426] pt-24 pb-12 sm:min-h-[64vh] md:items-center md:pt-28 md:pb-16">
      <picture className="pointer-events-none absolute inset-0 h-full w-full">
        <source
          media="(min-width: 768px)"
          srcSet={`/media/desktop/subpage-${slug}.webp`}
        />
        <img
          src={`/media/mobile/subpage-${slug}.webp`}
          alt={imageAlt}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover"
        />
      </picture>

      {/* Directional scrims: top 45% on mobile, left half on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/82 via-[#071426]/30 to-transparent md:bg-gradient-to-r md:from-[#071426]/84 md:via-[#071426]/38 md:to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 sm:px-8 md:items-center lg:px-12">
        <div className="max-w-md md:max-w-[520px]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A438]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[2rem] leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] drop-shadow-[0_2px_16px_rgba(7,20,38,0.65)] sm:text-4xl lg:text-[3.15rem]">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] drop-shadow-[0_1px_10px_rgba(7,20,38,0.8)] sm:text-base lg:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
