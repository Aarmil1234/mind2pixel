import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatDate, postPath, type Post } from "@/content/posts";
import { PostCover } from "../visuals/PostCover";
import styles from "./sections.module.css";

export function PostList({ posts, headingLevel: Heading = "h3" }: { posts: Post[]; headingLevel?: "h2" | "h3" }) {
  return (
    <div className={styles.posts} data-reveal="stagger">
      {posts.map((p) => (
        <article key={p.slug} className={styles.postCard} data-pointer="tilt">
          <div className={styles.media}><PostCover cover={p.cover} /></div>
          <div className={styles.postBody}>
            <p className={styles.meta}>{p.topic} · <time dateTime={p.date}>{formatDate(p.date)}</time></p>
            <Heading><Link href={postPath(p.slug)}>{p.title}</Link></Heading>
            <p>{p.description}</p>
            <span className="arrow-link" aria-hidden="true">Read More <ArrowRight size={17} /></span>
          </div>
        </article>
      ))}
    </div>
  );
}
