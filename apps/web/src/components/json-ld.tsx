import type { Profile } from "@rizki/content";

export function PersonJsonLd({ profile }: { profile: Profile }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    email: `mailto:${profile.contact.email}`,
    telephone: profile.contact.phone,
    address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "ID" },
    sameAs: [profile.contact.linkedin],
    alumniOf: "UIN Sunan Gunung Djati Bandung",
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
