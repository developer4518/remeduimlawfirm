import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/lib/content";
import { PageHero, TextLink, ContactBand } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbData } from "@/components/structured-data";
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return pageMetadata({
    path: `/insights/${article.slug}`,
    title: article.title,
    description: article.excerpt,
    article: true,
    keywords: ["legal awareness", article.category.toLowerCase()],
  });
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = articles.findIndex((a) => a.slug === slug);
  const article = articles[index];
  if (!article) notFound();
  return (
    <>
      <BreadcrumbData
        items={[
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
      />
      <PageHero
        eyebrow={article.category}
        breadcrumbs={[{ label: "Insights", href: "/insights" }]}
        breadcrumbLabel={article.title}
        title={article.title}
        description={article.excerpt}
        imageSrc={
          [
            "/images/legal-desk.png",
            "/images/reading-room.png",
            "/images/confidential-documents.png",
          ][index]
        }
      />
      <section className="section container article-layout">
        <aside>
          <p className="eyebrow">READING NOTE</p>
          <p>{article.readTime}</p>
          <p>
            Sample editorial
            <br />
            Awaiting firm approval
          </p>
          <TextLink href="/insights">All insights</TextLink>
        </aside>
        <article className="article-body">
          <p className="lead">{article.excerpt}</p>
          {article.sections.map((section) => (
            <Reveal key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </Reveal>
          ))}
          <div className="notice">
            <strong>For general awareness only</strong>
            <p>
              This sample article is not legal advice and does not address a
              specific matter. Please seek advice appropriate to your
              circumstances. Content requires the firm’s review before
              publication.
            </p>
          </div>
        </article>
      </section>
      <ContactBand />
    </>
  );
}
