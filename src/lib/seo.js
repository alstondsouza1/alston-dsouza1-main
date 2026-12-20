import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/siteUrl";

export const homeTitle =
  "Alston Dsouza | Software Engineering, AI & Operations";
export const homeDescription =
  "Seattle-based software engineering and operations professional with experience at Spotify, PACCAR Parts, Expo 2020 Dubai and Green River College. Explore my work and leadership.";
export const socialImage = "/social-preview.png";

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        url: siteUrl,
        image: `${siteUrl}/images/professional-portrait-optimized.webp`,
        jobTitle: "Software Engineering and Operations Professional",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Seattle",
          addressRegion: "WA",
          addressCountry: "US",
        },
        sameAs: [profile.links.linkedin, profile.links.github],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Green River College" },
          { "@type": "CollegeOrUniversity", name: "MODUL University Dubai" },
        ],
        knowsAbout: [
          "Software engineering",
          "Applied AI",
          "Backend development",
          "Full-stack development",
          "Program coordination",
          "Leadership",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Alston Dsouza",
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: homeTitle,
        description: homeDescription,
        mainEntity: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
    ],
  };
}

export function projectStructuredData(project) {
  const url = `${siteUrl}/projects/${project.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.caseStudy.purpose,
        url,
        author: { "@type": "Person", name: profile.name, url: siteUrl },
      },
    ],
  };
}

export function jsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
