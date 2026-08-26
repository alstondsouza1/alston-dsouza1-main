import { education } from "@/data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-white px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold text-gray-800 dark:text-gray-100">
          Education
        </h2>

        <div className="relative ml-6 space-y-10 border-l-2 border-gray-400 dark:border-gray-600">
          {education.map((item) => (
            <div key={item.school} className="relative pl-8">
              <div className="absolute top-1 -left-[11px] h-5 w-5 rounded-full border-2 border-white bg-gray-700" />

              <div className="rounded-lg border bg-gray-50 p-6 text-black shadow dark:bg-gray-900 dark:text-white">
                <h3 className="text-xl font-bold">{item.school}</h3>
                <p className="mb-4 text-sm text-gray-500 italic dark:text-gray-400">
                  {item.degree} | {item.date}
                </p>

                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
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
