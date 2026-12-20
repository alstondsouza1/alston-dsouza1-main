export const destinations = {
  Worlds: "/",
  "Alston OS": "/os",
  "Field Guide": "/guide",
  Engineering: "/projects",
  Operations: "/operations",
  Experience: "/experience",
  About: "/about",
  Résumés: "/resumes",
  Contact: "/contact",
};
export const list = [
  "Journey",
  "Projects",
  "Clock",
  "Golf",
  "Garage",
  "Fragrances",
  "Bookshelf",
  "Memories",
  "Community",
  "Soccer",
  "Passport",
  "Arcade",
  "Lab",
  "Kickoff",
  "Settings",
  "Terminal",
];

const work = [
  "Engineering",
  "Operations",
  "Experience",
  "Résumés",
  "Contact",
  "About",
];
export function commands(mode, query = "") {
  const options =
    mode === "Work"
      ? work
      : mode === "Explore"
        ? [
            "Worlds",
            "Field Guide",
            "Alston OS",
            "Work",
            "Passport",
            "Arcade",
            "Lab",
            "Settings",
            "Journey",
            "Clock",
            "Terminal",
            "Projects",
            "Golf",
            ...work,
          ]
        : [...Object.keys(destinations), ...list];
  return options.filter((label) =>
    label.toLowerCase().includes(query.trim().toLowerCase())
  );
}
