import styles from "./visuals.module.css";
import { LogoMark } from "../layout/Logo";

/** Sample creative in Mind2Pixel's own brand: formats we produce, not client work. */
export function SocialGrid() {
  return (
    <figure className={styles.socialFigure}>
      <div className={styles.social} data-reveal="stagger">
        <div className={`${styles.tile} ${styles.reel}`}>
          <span className={styles.format}>Reel</span>
          <div className={styles.reelArt}><LogoMark size={110} /></div>
          <p>From a clear idea to a real digital result.</p>
        </div>
        <div className={`${styles.tile} ${styles.post}`}>
          <span className={styles.format}>Post</span>
          <p>Your customers are online. Your business should be there too.</p>
        </div>
        <div className={`${styles.tile} ${styles.carousel}`}>
          <span className={styles.format}>Carousel</span>
          <p>WordPress or custom website?</p>
          <div className={styles.dots}><i /><i /><i /><i /></div>
        </div>
        <div className={`${styles.tile} ${styles.ad}`}>
          <span className={styles.format}>Meta ad</span>
          <p>Ready to grow your business?</p>
          <span className={styles.adButton}>Send message</span>
        </div>
      </div>
      <figcaption>Sample formats in our own brand style</figcaption>
    </figure>
  );
}
