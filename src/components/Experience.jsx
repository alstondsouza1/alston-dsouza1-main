import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="ds-surface px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="section-title ds-primary mb-12 text-3xl font-bold">
          Experience
        </h2>

        <div className="ds-border relative ml-6 space-y-10 border-l-2">
          {experiences.map((item) => (
            <div key={item.id} className="relative pl-8">
              <div className="ds-border ds-surface absolute top-1 -left-[11px] h-5 w-5 rounded-full border-2" />

              <div className="ds-card ds-primary rounded-xl border p-6 shadow transition">
                <h3 className="text-xl font-bold">{item.company}</h3>
                <p className="ds-muted mb-4 text-sm italic">
                  {item.role} | {item.date} | {item.location}
                </p>

                <ul className="ds-secondary list-disc space-y-2 pl-5 text-sm leading-relaxed">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
