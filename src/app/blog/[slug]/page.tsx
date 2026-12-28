import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { PostList } from "@/components/sections/PostList";
import { JsonLd } from "@/components/ui/JsonLd";
import { formatDate, getPost, postPath, posts } from "@/content/posts";
import { articleSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: post.seoTitle, description: post.description, path: postPath(post.slug), publishedTime: post.date });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { Body, title, description, date, slug } = post;
  return (
    <>
      <article>
        <PageHero trail={[{ label: "Blog", href: "/blog/" }, { label: title, href: postPath(slug) }]} title={title} label={post.topic}>
          <p style={{ marginTop: 20 }}>By Mind2Pixel · <time dateTime={date}>{formatDate(date)}</time></p>
        </PageHero>
        <div className="section"><div className="container"><div className="prose"><Body /></div></div></div>
      </article>
      <section className="section section-soft section-before-band">
        <div className="container"><h2>Keep reading</h2><PostList posts={posts.filter((p) => p.slug !== slug)} /></div>
      </section>
      <CtaBand title="Ready to Grow Your Business?" text="Start a conversation with Mind2Pixel and tell us what you want to achieve." cta="Get a Free Consultation" />
      <JsonLd data={articleSchema({ title, description, date, path: postPath(slug) })} />
    </>
  );
}
