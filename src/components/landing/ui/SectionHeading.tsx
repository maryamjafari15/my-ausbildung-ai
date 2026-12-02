type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`mx-auto flex max-w-2xl flex-col gap-4 ${
        align === "center"
          ? "items-center text-center"
          : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <span className='rounded-full border border-[#B9D6D9] bg-white/60 px-4 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#568C99] sm:text-xs'>
          {eyebrow}
        </span>
      )}

      <h2 className='text-3xl font-semibold leading-tight tracking-tight text-[#293A43] sm:text-4xl lg:text-[44px]'>
        {title}
      </h2>

      {description && (
        <p className='max-w-xl text-sm leading-7 text-[#71838A] sm:text-base'>
          {description}
        </p>
      )}
    </div>
  );
}
