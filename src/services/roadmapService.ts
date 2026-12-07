import { ROADMAPS, type Roadmap } from '../data/roadmaps';
import { getRoadmapTools, type ToolItem } from '../data/tools';

// TODO(backend): Replace mock promises with GET /api/roadmaps and /api/roadmaps/:slug
export const roadmapService = {
  async listRoadmaps(): Promise<Roadmap[]> {
    return Promise.resolve(ROADMAPS);
  },

  async getRoadmapBySlug(slug: string): Promise<Roadmap | undefined> {
    return Promise.resolve(ROADMAPS.find((r) => r.slug === slug));
  },

  async getToolsForRoadmap(slug: string): Promise<ToolItem[]> {
    const roadmap = ROADMAPS.find((r) => r.slug === slug);
    if (!roadmap) return Promise.resolve([]);
    return Promise.resolve(getRoadmapTools(roadmap.toolIds));
  },
};
