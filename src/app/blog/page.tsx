import { PageHero } from "@/components/sections/PageHero";
import { PostList } from "@/components/sections/PostList";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Digital Marketing & Technology Insights | Mind2Pixel",
  description: "Explore expert insights from Mind2Pixel on website development, social media marketing, WhatsApp automation and digital business growth.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <PageHero trail={[{ label: "Blog", href: "/blog/" }]} label="Blog" accent="Digital Growth." title="Ideas, Insights & Digital Growth." lead="Explore practical insights, guides and ideas to help your business build a stronger online presence, connect with customers and make better use of digital technology." />
      <section className="section"><div className="container"><PostList posts={posts} headingLevel="h2" /></div></section>
    </>
  );
}
