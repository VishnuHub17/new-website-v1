import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/posts';
import { PageMeta } from '../components/PageMeta';
import { BlogCard, BlogTopicIcon } from '../components/BlogCard';
import { Button } from '../components/Button';

export default function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  const headings = useMemo(
    () =>
      post
        ? post.blocks.filter((b) => b.type === 'heading' && b.id && b.text)
        : [],
    [post]
  );

  const keepReading = useMemo(
    () =>
      BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3),
    [slug]
  );

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  return (
    <>
      <PageMeta
        title={`${post.title} | Pathwisse Learning blogs`}
        description={post.intro}
      />

      <article className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 items-start">
          {/* Sticky Table of Contents & sidebar */}
          <aside className="hidden lg:block sticky top-24 space-y-6">
            <div>
              <div className="mono-label text-[10px] text-[#8A8A96] mb-3">
                ON THIS PAGE
              </div>
              <nav aria-label="Table of contents" className="space-y-2 border-l border-[#E7E7E0]">
                {headings.map((h, i) => (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    className={`block pl-3.5 text-[13px] leading-snug transition-colors ${
                      i === 0
                        ? 'text-violet font-semibold border-l-2 border-violet -ml-[1px]'
                        : 'text-[#5A5A66] hover:text-ink'
                    }`}
                  >
                    {h.text}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-[18px] bg-[#F3F2FE] border border-[#E2DFFA] p-5">
              <div className="text-[14.5px] font-bold text-ink">
                Learn it hands-on
              </div>
              <p className="text-[12.5px] text-[#4A4A55] mt-1.5 leading-relaxed">
                Free lessons in every module of the AI Engineer roadmap.
              </p>
              <div className="mt-4">
                <Button to="/signin" variant="green" size="sm">
                  Start free
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {['↗', 'X', 'f', 'in'].map((icon) => (
                <button
                  key={icon}
                  type="button"
                  aria-label={`Share (${icon})`}
                  className="w-8 h-8 rounded-full border border-[#E3E3DC] bg-white text-[12px] font-semibold text-[#5A5A66] hover:text-ink"
                >
                  {icon}
                </button>
              ))}
            </div>
          </aside>

          {/* Main article body */}
          <div className="max-w-[680px]">
            <div className="mono-label text-[10.5px] text-[#8A8A80]">
              <Link to="/blogs" className="hover:text-ink">
                LEARNING BLOGS
              </Link>{' '}
              / {post.category.toUpperCase()}
            </div>

            <h1 className="mt-3 text-[34px] sm:text-[44px] font-semibold tracking-[-0.04em] leading-[1.08] text-ink">
              {post.title}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-violet text-white grid place-items-center text-[13px] font-bold">
                P
              </span>
              <div>
                <div className="text-[13.5px] font-semibold text-ink">
                  {post.author}
                </div>
                <div className="text-[12px] text-[#6B6B76]">
                  {post.readTimeMinutes} min read . Sample article
                </div>
              </div>
            </div>

            {/* Cover */}
            <div
              className="mt-6 h-[220px] sm:h-[260px] rounded-[22px] grid place-items-center"
              style={{
                background: `linear-gradient(135deg, ${post.iconBg}, #7DA4FF)`,
              }}
            >
              <BlogTopicIcon
                iconType={post.iconType}
                className="w-16 h-16 text-white"
              />
            </div>

            <p className="mt-7 text-[16.5px] leading-[1.7] text-[#3A3A44]">
              {post.intro}
            </p>

            {/* Structured blocks */}
            <div className="mt-6 space-y-6">
              {post.blocks.map((block, idx) => {
                if (block.type === 'heading') {
                  if (block.id === 'key-takeaways') {
                    return null;
                  }
                  return (
                    <h2
                      key={idx}
                      id={block.id}
                      className="pt-4 text-[24px] font-semibold tracking-[-0.025em] text-ink scroll-mt-24"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'paragraph') {
                  return (
                    <p
                      key={idx}
                      className="text-[16px] leading-[1.7] text-[#3A3A44]"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === 'diagram' && block.diagramRows) {
                  return (
                    <div
                      key={idx}
                      className="bg-white border border-[#E7E7E0] rounded-[18px] p-5 space-y-4 overflow-x-auto"
                    >
                      {block.diagramRows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-center gap-2.5 flex-wrap"
                        >
                          {row.map((node, nIdx) => {
                            const toneClass =
                              node.tone === 'violet'
                                ? 'bg-[#EEEDFD] border-[#D8D4FA] text-ink'
                                : node.tone === 'green'
                                ? 'bg-[#E5F7EC] border-[#BDE8CD] text-ink'
                                : 'bg-[#F8F8F5] border-[#E3E3DC] text-ink';
                            return (
                              <div
                                key={node.label}
                                className="flex items-center gap-2.5"
                              >
                                <span
                                  className={`px-3.5 py-2 rounded-[10px] border text-[13px] font-medium ${toneClass}`}
                                >
                                  {node.label}
                                </span>
                                {nIdx < row.length - 1 && (
                                  <span className="text-[#9A9A90]">→</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  );
                }

                if (block.type === 'callout') {
                  return (
                    <div
                      key={idx}
                      className="rounded-[12px] bg-[#F3F2FE] border-l-4 border-violet px-5 py-3.5 text-[14.5px] text-ink"
                    >
                      <strong className="text-violet font-semibold mr-1.5">
                        {block.label}
                      </strong>
                      <span>{block.text}</span>
                    </div>
                  );
                }

                if (block.type === 'code') {
                  return (
                    <pre
                      key={idx}
                      className="rounded-[16px] bg-[#151526] text-[#E6E8F5] p-5 text-[13.5px] leading-relaxed overflow-x-auto font-mono"
                    >
                      <code>{block.code}</code>
                    </pre>
                  );
                }

                if (block.type === 'list' && block.items) {
                  return (
                    <ul
                      key={idx}
                      className="list-disc pl-6 space-y-2 text-[15.5px] text-[#3A3A44]"
                    >
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'takeaways' && block.items) {
                  return (
                    <div
                      key={idx}
                      id="key-takeaways"
                      className="bg-white border border-[#E7E7E0] rounded-[18px] p-6 scroll-mt-24"
                    >
                      <div className="text-[16px] font-bold text-ink mb-3">
                        Key takeaways
                      </div>
                      <ul className="list-disc pl-5 space-y-2 text-[14.5px] text-[#3A3A44]">
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                }

                return null;
              })}
            </div>

            {/* Article FAQ */}
            {post.faq.length > 0 && (
              <div className="mt-10 border-t border-[#E7E7E0] divide-y divide-[#E7E7E0]">
                {post.faq.map((item) => (
                  <div key={item.question} className="py-5">
                    <h3 className="text-[15.5px] font-semibold text-ink">
                      {item.question}
                    </h3>
                    <p className="text-[14px] text-[#5A5A66] mt-1.5">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Build this yourself CTA */}
            <div
              className="mt-8 rounded-[20px] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-white"
              style={{
                background: 'linear-gradient(135deg, #5B4BF0, #7F72FF)',
              }}
            >
              <div>
                <h3 className="text-[20px] font-semibold">
                  Build this yourself
                </h3>
                <p className="text-[13.5px] text-white/85 mt-1">
                  The AI Engineer roadmap has a RAG module with free lessons.
                </p>
              </div>
              <Button to="/signin" variant="green" size="md">
                Start free
              </Button>
            </div>

            <div className="mono-label text-[10px] text-[#8A8A96] mt-6">
              SAMPLE ARTICLE, REPLACE WITH REAL CONTENT
            </div>
          </div>
        </div>
      </article>

      {/* Keep reading */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-10 pb-6 border-t border-[#ECECE6]">
        <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-ink mb-6">
          Keep reading
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {keepReading.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
