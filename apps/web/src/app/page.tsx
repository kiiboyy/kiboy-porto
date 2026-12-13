import { portfolio } from "@rizki/content";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { ExperienceSection } from "@/components/experience";
import { Gallery } from "@/components/gallery";
import { Organizations } from "@/components/organizations";
import { EducationSkills } from "@/components/education-skills";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { PersonJsonLd } from "@/components/json-ld";

export default function Home() {
  return (
    <>
      <PersonJsonLd profile={portfolio.profile} />
      <Nav name={portfolio.profile.name} cvUrl={portfolio.profile.cvUrl} />
      <main id="konten">
        <Hero data={portfolio} />
        <About profile={portfolio.profile} education={portfolio.education} />
        <ExperienceSection items={portfolio.experience} />
        <Gallery items={portfolio.gallery} />
        <Organizations items={portfolio.organizations} />
        <EducationSkills education={portfolio.education} skills={portfolio.skills} />
        <Contact profile={portfolio.profile} />
      </main>
      <Footer profile={portfolio.profile} />
    </>
  );
}
