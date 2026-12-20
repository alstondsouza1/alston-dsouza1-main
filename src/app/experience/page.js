import PageFrame from "@/components/PageFrame";
import ExperienceList from "@/components/ExperienceList";
import { experiences } from "@/data/experience";

export const metadata = {
  title: "Experience | Alston Dsouza",
  description:
    "Engineering, AI, operations, and program coordination experience of Alston Dsouza.",
  alternates: { canonical: "/experience" },
};
export default function ExperiencePage() {
  return (
    <PageFrame
      title="Experience"
      intro="Roles across software engineering, enterprise technology, program delivery, recruiting, and international events."
    >
      <ExperienceList experiences={experiences} />
    </PageFrame>
  );
}
