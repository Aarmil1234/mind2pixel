import { ServicePage } from "@/components/sections/ServicePage";
import { SearchDemo } from "@/components/visuals/SearchDemo";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("seo");

export const metadata = pageMetadata({ ...service.seo, path: service.href });

export default function Page() {
  return <ServicePage service={service} accent="Google and AI Search." visual={<SearchDemo />} />;
}
