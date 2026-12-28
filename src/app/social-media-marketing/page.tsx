import { ServicePage } from "@/components/sections/ServicePage";
import { SocialGrid } from "@/components/visuals/SocialGrid";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("social");

export const metadata = pageMetadata({ ...service.seo, path: service.href });

export default function Page() {
  return <ServicePage service={service} accent="Social Media." visual={<SocialGrid />} />;
}
