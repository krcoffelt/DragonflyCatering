import type { Metadata } from "next";
import { TownCateringPage } from "@/components/TownCateringPage";
import { buildMetadata } from "@/lib/seo";
import { getTownArea } from "@/lib/service-areas";

const area = getTownArea("west-chester-catering");

export const metadata: Metadata = buildMetadata({
  title: area.metaTitle,
  description: area.metaDescription,
  path: `/service-areas/${area.slug}`,
});

export default function Page() {
  return <TownCateringPage area={area} />;
}
