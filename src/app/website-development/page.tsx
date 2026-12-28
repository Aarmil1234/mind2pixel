import { ServicePage } from "@/components/sections/ServicePage";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { keshavShots } from "@/components/visuals/shots";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("website");

export const metadata = pageMetadata({ ...service.seo, path: service.href });

export default function Page() {
  return <ServicePage service={service} accent="Digital Identity." visual={<BrowserFrame {...keshavShots} eager />} />;
}
