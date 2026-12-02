interface SectionTitleProps {
  index?: string;
  label: string;
  italicWord?: string;
  subtitle?: string;
}

export function SectionTitle({
  index,
  label,
  italicWord,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="mb-10 border-t border-hairline pt-6 sm:mb-14">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          {index && (
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {index}
            </span>
          )}
          <h2 className="font-display text-[40px] font-light leading-none tracking-[-0.025em] text-ink sm:text-[50px]">
            {label}
            {italicWord && (
              <>
                {" "}
                <span className="italic font-normal text-ink/90">
                  {italicWord}
                </span>
              </>
            )}
          </h2>
        </div>
        {subtitle && (
          <p className="max-w-sm font-sans text-[13.5px] font-light leading-relaxed text-ink-muted">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
