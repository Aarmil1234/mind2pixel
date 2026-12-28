import styles from "./visuals.module.css";

type Shot = { src: string; alt: string };

/** A real client website in a browser window, with its mobile view alongside. */
export function BrowserFrame({ address, desktop, mobile, eager }: { address: string; desktop: Shot; mobile?: Shot; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <figure className={styles.browser} data-reveal="zoom">
      <div className={styles.window} data-pointer="tilt">
        <div className={styles.bar}><i /><i /><i /><span>{address}</span></div>
        <img src={desktop.src} alt={desktop.alt} width={1440} height={900} loading={loading} />
      </div>
      {mobile && <img className={styles.phone} src={mobile.src} alt={mobile.alt} width={390} height={780} loading={loading} />}
    </figure>
  );
}
