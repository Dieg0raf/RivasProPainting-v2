const facts = [
  { label: "Painting since", value: "1985" },
  { label: "Founded", value: "2015" },
  { label: "Based in", value: "Antioch, California" },
  { label: "Service area", value: "East Bay and greater Bay Area" },
  { label: "Hours", value: "Monday–Friday, 8 am–5 pm" },
  { label: "Languages", value: "English and Spanish" },
  { label: "License", value: "# 1025434" },
];

export default function AboutFacts() {
  return (
    <section className="mx-auto w-full max-w-[1480px] px-[18px] py-[25px] sm:px-[42px] sm:py-9">
      <h2 className="text-[29px] font-bold tracking-[-1.4px] sm:text-[42px] sm:tracking-[-2px]">
        At a glance
      </h2>
      <dl className="mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label} className="border-t border-[#ced5dc] py-4">
            <dt className="text-sm font-bold uppercase tracking-[2px] text-[#526178]">
              {fact.label}
            </dt>
            <dd className="mt-1 text-lg">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
