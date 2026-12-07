import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, FileText, MessageSquare, Search, TrendingUp } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/posts';
import { PageMeta } from '../components/PageMeta';
import { BlogCard } from '../components/BlogCard';
import { Button } from '../components/Button';

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('View all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);

  const gridPosts = useMemo(() => {
    const base = BLOG_POSTS.filter(
      (p) => p.slug !== 'which-ai-roadmap-is-right-for-you'
    );
    return base.filter((post) => {
      const matchesCat =
        selectedCategory === 'View all' ||
        post.category.toLowerCase() === selectedCategory.toLowerCase() ||
        post.tags.some(
          (t) => t.toLowerCase() === selectedCategory.toLowerCase()
        ) ||
        post.roadmapLabel.toLowerCase().includes(selectedCategory.toLowerCase());

      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.roadmapLabel.toLowerCase().includes(q);

      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const shownPosts = gridPosts.slice(0, visibleCount);
  const hasMore = visibleCount < gridPosts.length;

  return (
    <>
      <PageMeta
        title="Learning blogs | Pathwisse"
        description="Short, clear guides on AI, Python, projects and careers. Written to help you get hired."
      />

      {/* Hero with floating icon chips */}
      <section
        className="relative pt-16 pb-10 sm:pt-20 sm:pb-12 text-center overflow-hidden"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 relative">
          <div
            className="hidden md:grid place-items-center w-11 h-11 rounded-[12px] bg-[#FAD2D4] text-[#E5484D] absolute left-16 top-2 shadow-sm"
            aria-hidden="true"
          >
            <MessageSquare className="w-5 h-5" />
          </div>
          <div
            className="hidden md:grid place-items-center w-11 h-11 rounded-[12px] bg-[#CDEFD9] text-[#16A34A] absolute left-4 bottom-2 shadow-sm"
            aria-hidden="true"
          >
            <FileText className="w-5 h-5" />
          </div>
          <div
            className="hidden md:grid place-items-center w-11 h-11 rounded-[12px] bg-[#F6E7B0] text-[#C58A00] absolute right-16 top-2 shadow-sm"
            aria-hidden="true"
          >
            <TrendingUp className="w-5 h-5" />
          </div>
          <div
            className="hidden md:grid place-items-center w-11 h-11 rounded-[12px] bg-[#CFE0FF] text-[#2F6BFF] absolute right-4 bottom-2 shadow-sm"
            aria-hidden="true"
          >
            <Brain className="w-5 h-5" />
          </div>

          <div className="mono-label text-[#7C7C88]">LEARNING BLOGS</div>
          <h1 className="mt-4 text-[40px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.05] text-ink max-w-[740px] mx-auto">
            Learn something new, one read at a time.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55] max-w-[540px] mx-auto leading-relaxed">
            Short, clear guides on AI, Python, projects and careers. Written to
            help you get hired.
          </p>
        </div>
      </section>

      {/* Featured row */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-5">
          <Link
            to="/blogs/how-to-pick-your-first-project"
            className="group rounded-[24px] p-8 sm:p-10 text-white flex flex-col justify-between min-h-[260px]"
            style={{
              background: 'linear-gradient(135deg, #1B1650 0%, #3E2FD6 100%)',
            }}
          >
            <div>
              <div className="mono-label text-[10.5px] text-white/75">
                START HERE . SAMPLE
              </div>
              <h2 className="mt-3 text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.12] max-w-[440px] group-hover:underline">
                How to go from zero to your first AI project
              </h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-[13px] font-medium">
                1 . Pick a path
              </span>
              <span className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-[13px] font-medium">
                2 . Build one thing
              </span>
              <span className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-[13px] font-medium">
                3 . Share it
              </span>
            </div>
          </Link>

          <Link
            to="/blogs/which-ai-roadmap-is-right-for-you"
            className="group rounded-[24px] overflow-hidden bg-white border border-[#E7E7E0] flex flex-col"
          >
            <div
              className="h-[140px] grid place-items-center"
              style={{
                background: 'linear-gradient(135deg, #16A34A, #52D180)',
              }}
            >
              <Brain className="w-12 h-12 text-white" strokeWidth={1.6} />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-center">
              <div className="mono-label text-[10px] text-[#7C7C88]">
                SAMPLE . 5 MIN READ
              </div>
              <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink mt-2 group-hover:text-violet transition-colors">
                Which AI roadmap is right for you?
              </h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Filter bar + search */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-8 pb-5">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter guides by topic"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(9);
                  }}
                  className={`h-9 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap border transition-colors ${
                    active
                      ? 'bg-ink text-white border-ink'
                      : 'bg-white text-ink border-[#DADAE3] hover:bg-[#F4F4EE]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative shrink-0">
            <Search className="w-4 h-4 text-[#8A8A96] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <label htmlFor="blog-search" className="sr-only">
              Search guides
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides"
              className="h-9 w-full lg:w-[210px] rounded-full border border-[#DADAE3] bg-white pl-9 pr-4 text-[13px] text-ink placeholder:text-[#9A9A90]"
            />
          </div>
        </div>
      </section>

      {/* 3-col BlogCard grid */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pb-8">
        {shownPosts.length === 0 ? (
          <div className="bg-white border border-[#E7E7E0] rounded-[22px] p-12 text-center text-[#5A5A66]">
            No guides match that filter. Try clearing the search or choosing
            &ldquo;View all&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shownPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          {hasMore ? (
            <Button
              variant="primary"
              size="md"
              onClick={() => setVisibleCount((c) => c + 6)}
            >
              Load more guides
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => setVisibleCount(9)}
            >
              Load more guides
            </Button>
          )}
          <div className="mono-label text-[10px] text-[#8A8A96] mt-4">
            SAMPLE TITLES, REPLACE WITH REAL POSTS
          </div>
        </div>
      </section>
    </>
  );
}
