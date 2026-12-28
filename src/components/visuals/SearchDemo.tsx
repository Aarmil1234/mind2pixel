"use client";

import { Bot, MessageCircleQuestion, Search } from "lucide-react";
import { useState } from "react";
import styles from "./search.module.css";

const views = [
  { id: "seo", label: "SEO", query: "interior designer near me", Icon: Search, note: "Your page in the search results" },
  { id: "aeo", label: "AEO", query: "how much does a modular kitchen cost?", Icon: MessageCircleQuestion, note: "Your content as the direct answer" },
  { id: "geo", label: "GEO", query: "suggest an interior designer in Ahmedabad", Icon: Bot, note: "Your business mentioned by an AI tool" },
] as const;

/** Interactive illustration of the three kinds of search visibility. */
export function SearchDemo() {
  const [active, setActive] = useState(0);
  const { id, query, Icon, note } = views[active];

  return (
    <figure className={styles.demo} data-reveal="zoom">
      <div className={styles.tabs} role="group" aria-label="Choose a type of search">
        {views.map((v, i) => (
          <button key={v.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{v.label}</button>
        ))}
      </div>
      <div className={styles.screen} key={id} aria-live="polite">
        <p className={styles.query}><Icon size={19} aria-hidden="true" /><span>{query}</span></p>
        {id === "seo" && (
          <ul className={styles.results}>
            <li className={styles.mine}><b>Your business</b><i /><i /></li>
            <li aria-hidden="true"><i /><i /><i /></li>
            <li aria-hidden="true"><i /><i /><i /></li>
          </ul>
        )}
        {id === "aeo" && (
          <div className={styles.answer}>
            <p>It depends on the kitchen size, materials and fittings. A clear price guide on your website can answer this directly.</p>
            <b>Source: your business</b>
          </div>
        )}
        {id === "geo" && (
          <div className={styles.ai}>
            <span><Bot size={18} aria-hidden="true" /></span>
            <p>Here are some options to compare. <b>Your business</b> lists its services, location and recent projects.</p>
          </div>
        )}
        <p className={styles.note}>{note}</p>
      </div>
      <figcaption>Illustration. Tap SEO, AEO or GEO to compare.</figcaption>
    </figure>
  );
}
