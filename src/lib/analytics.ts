type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

/** Sends a conversion event when Google Analytics is enabled; otherwise does nothing. */
export function track(name: string) {
  const { gtag } = window as Window & { gtag?: Gtag };
  gtag?.("event", name, { page_path: window.location.pathname });
}
