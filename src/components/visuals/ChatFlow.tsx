"use client";

import { useState, type CSSProperties } from "react";
import styles from "./visuals.module.css";

const topics = [
  { label: "Website", ask: "Great. Which city is your business in?", answer: "Vadodara", team: "website team" },
  { label: "SEO", ask: "Happy to help. What is your website address?", answer: "I'll share the link now", team: "SEO team" },
  { label: "Social media", ask: "Sure. Which platforms do you use today?", answer: "Instagram and Facebook", team: "social media team" },
];

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/** Example WhatsApp conversation. Choosing a reply changes how it continues. */
export function ChatFlow() {
  const [choice, setChoice] = useState({ index: 0, started: false });
  const topic = topics[choice.index];
  const from = choice.started ? 0 : 1.6;

  return (
    <figure className={styles.chatFigure} data-reveal="chat">
      <div className={styles.chat}>
        <p className={styles.chatHead}>Your business</p>
        <p className={styles.in} style={at(0.2)}>Hi, I need help with my business.</p>
        <div className={styles.out} style={at(0.9)}>
          <small>Automated reply</small>
          <p>Hello! Thanks for your message. What can we help you with?</p>
          <div className={styles.options} role="group" aria-label="Choose a reply to try the conversation">
            {topics.map((t, i) => (
              <button key={t.label} type="button" aria-pressed={i === choice.index} onClick={() => setChoice({ index: i, started: true })}>{t.label}</button>
            ))}
          </div>
        </div>
        <div className={styles.thread} key={choice.index} aria-live="polite">
          <p className={styles.in} style={at(from)}>{topic.label}</p>
          <div className={styles.out} style={at(from + 0.7)}>
            <small>Automated reply</small>
            <p>{topic.ask}</p>
          </div>
          <p className={styles.in} style={at(from + 1.5)}>{topic.answer}</p>
          <p className={styles.handover} style={at(from + 2.2)}>Enquiry passed to the {topic.team}</p>
        </div>
      </div>
      <figcaption>Example conversation. Tap a reply to try it.</figcaption>
    </figure>
  );
}
