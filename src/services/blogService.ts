import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPost } from '../data/posts';

// TODO(backend): Replace mock promises with GET /api/posts and /api/posts/:slug
export const blogService = {
  async listPosts(): Promise<BlogPost[]> {
    return Promise.resolve(BLOG_POSTS);
  },

  async getCategories(): Promise<readonly string[]> {
    return Promise.resolve(BLOG_CATEGORIES);
  },

  async getPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Promise.resolve(BLOG_POSTS.find((post) => post.slug === slug));
  },
};
