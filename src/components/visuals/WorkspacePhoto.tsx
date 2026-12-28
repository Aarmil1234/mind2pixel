import styles from "../sections/sections.module.css";

/** Workspace photo in the organic shape used across the site. */
export function WorkspacePhoto() {
  return (
    <div className={styles.blob} data-reveal="left">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <clipPath id="blob" clipPathUnits="objectBoundingBox">
          <path d="M0 .22C0 .07 .07 .01 .19 .02C.36 .04 .44 .1 .58 .06C.71 .02 .81 .02 .9 .04C.98 .06 1 .14 .99 .26C.97 .42 1 .5 1 .7C1 .9 .93 1 .79 1C.6 1 .5 .98 .36 .98C.22 .98 .2 .89 .09 .88C.02 .87 0 .82 0 .74Z" />
        </clipPath>
      </svg>
      <img src="/images/workspace.webp" alt="Mind2Pixel on a laptop in a bright workspace" width={1200} height={706} loading="lazy" />
    </div>
  );
}
