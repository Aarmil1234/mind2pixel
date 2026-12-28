import { Globe, Search } from "lucide-react";
import type { Post } from "@/content/posts";
import { BrandTile } from "./ServiceCardArt";
import styles from "./visuals.module.css";

export function PostCover({ cover }: { cover: Post["cover"] }) {
  if (cover === "workspace") {
    return <img className={styles.cover} src="/images/workspace.webp" alt="" width={1200} height={706} loading="lazy" />;
  }
  if (cover === "search") {
    return (
      <div className={`${styles.cover} ${styles.searchCover}`} aria-hidden="true">
        <div className={styles.searchBar}><Search size={20} /><span>seo company in ahmedabad</span></div>
        <div className={styles.result}><i /><i /><i /></div>
        <div className={styles.result}><i /><i /><i /></div>
      </div>
    );
  }
  return (
    <div className={`${styles.cover} ${styles.channelCover}`} aria-hidden="true">
      <span className={styles.webTile}><Globe size={36} /></span>
      <BrandTile name="instagram" size={92} />
      <BrandTile name="whatsapp" size={66} />
      <BrandTile name="facebook" size={46} />
    </div>
  );
}
