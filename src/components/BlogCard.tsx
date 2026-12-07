import { Link } from 'react-router-dom';
import {
  Brain,
  CheckCircle2,
  Code2,
  Box,
  FlaskConical,
  Gauge,
  Link2,
  Network,
  Search,
  Share2,
} from 'lucide-react';
import type { BlogPost } from '../data/posts';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogTopicIcon({
  iconType,
  className = 'w-5 h-5 text-white',
}: {
  iconType: BlogPost['iconType'];
  className?: string;
}) {
  switch (iconType) {
    case 'search':
      return <Search className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'share':
      return <Share2 className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
    case 'gauge':
      return <Gauge className={className} />;
    case 'cube':
      return <Box className={className} />;
    case 'link':
      return <Link2 className={className} />;
    case 'brain':
      return <Brain className={className} />;
  }
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      to={`/blogs/${post.slug}`}
      className="group rounded-[24px] p-6 flex flex-col justify-between min-h-[250px] transition-transform duration-200 hover:-translate-y-1"
      style={{ backgroundColor: post.cardTint }}
    >
      <div>
        <div
          className="w-10 h-10 rounded-[11px] grid place-items-center mb-5"
          style={{ backgroundColor: post.iconBg }}
        >
          <BlogTopicIcon iconType={post.iconType} />
        </div>

        <div
          className="mono-label text-[10px] mb-2"
          style={{ color: post.roadmapColor }}
        >
          {post.roadmapLabel}
        </div>

        <h3 className="text-[19px] font-semibold tracking-[-0.02em] leading-[1.25] text-ink group-hover:underline">
          {post.title}
        </h3>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-white/85 text-[12px] font-medium text-[#3A3A44]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mono-label text-[10px] text-[#5A5A66]">
          {post.isSample ? 'SAMPLE . ' : ''}
          {post.readTimeMinutes} MIN READ
        </div>
      </div>
    </Link>
  );
}
