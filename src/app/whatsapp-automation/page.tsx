import { ServicePage } from "@/components/sections/ServicePage";
import { ChatFlow } from "@/components/visuals/ChatFlow";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("whatsapp");

export const metadata = pageMetadata({ ...service.seo, path: service.href });

export default function Page() {
  return <ServicePage service={service} accent="Better Customer Experiences." visual={<ChatFlow />} />;
}
