import PageFrame from "@/components/PageFrame";
import Contact from "@/components/ContactSection";

export const metadata = {
  title: "Contact | Alston Dsouza",
  description:
    "Contact Alston Dsouza about software engineering, AI, operations, or professional collaboration.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <PageFrame title="Contact">
      <Contact />
    </PageFrame>
  );
}
