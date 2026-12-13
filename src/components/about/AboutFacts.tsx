const facts = [
  { label: "Hours", value: "Monday–Friday, 8 am–5 pm" },
  { label: "Languages", value: "English and Spanish" },
  { label: "License", value: "# 1025434" },
];

export default function AboutFacts() {
  return (
    <dl className="mt-8 grid max-w-[640px] border-t border-[#ced5dc] sm:mt-10 sm:grid-cols-[auto_auto_auto] sm:justify-between sm:gap-x-6">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex items-baseline justify-between gap-4 border-b border-[#ced5dc] py-3 sm:block sm:border-b-0 sm:pb-0 sm:pt-4"
        >
          <dt className="text-xs font-bold uppercase tracking-[2px] text-[#526178] sm:text-[13px]">
            {fact.label}
          </dt>
          <dd className="text-right text-base sm:mt-1 sm:whitespace-nowrap sm:text-left lg:text-base xl:text-[17px]">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
