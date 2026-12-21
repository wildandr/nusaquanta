import ProjectListing from "@components/project/ProjectListing";
import { getProjectCards } from "@/lib/queries";

export const metadata = {
  title: "Projects & Case Studies",
  description:
    "Try our CCTV safety demo and explore projects in dental screening, university orientation, travel bookings and more.",
  alternates: { canonical: "/project" },
};

export default async function ProjectPage() {
  const { cards, capabilityOptions, industryOptions } = await getProjectCards();
  return <ProjectListing cards={cards} capabilityOptions={capabilityOptions} industryOptions={industryOptions} />;
}
