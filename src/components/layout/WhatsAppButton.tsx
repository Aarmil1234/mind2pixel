import { whatsappLink } from "@/content/site";
import { BrandIcon } from "../ui/BrandIcon";
import styles from "./layout.module.css";

export function WhatsAppButton() {
  return (
    <a className={styles.whatsapp} href={whatsappLink()} aria-label="Chat with Mind2Pixel on WhatsApp">
      <BrandIcon name="whatsapp" size={32} />
    </a>
  );
}
