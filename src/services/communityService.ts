import {
  COMMUNITY_QUESTIONS,
  IDEAS,
  PROFESSIONALS,
  UPDATES,
  type CommunityQuestionSample,
  type IdeaItem,
  type ProfessionalSample,
  type UpdateEntry,
} from '../data/professionals';

// TODO(backend): Replace mock promises with /api/community/*, /api/updates, /api/ideas endpoints
export const communityService = {
  async listProfessionals(): Promise<ProfessionalSample[]> {
    return Promise.resolve(PROFESSIONALS);
  },

  async listSampleQuestions(): Promise<CommunityQuestionSample[]> {
    return Promise.resolve(COMMUNITY_QUESTIONS);
  },

  async listUpdates(): Promise<UpdateEntry[]> {
    return Promise.resolve(UPDATES);
  },

  async listIdeas(): Promise<IdeaItem[]> {
    return Promise.resolve(IDEAS);
  },

  async submitIdea(title: string, description: string): Promise<IdeaItem> {
    // TODO(backend): POST /api/ideas
    return Promise.resolve({
      id: `idea-${Date.now()}`,
      title,
      description,
      status: 'Open',
      votes: null,
    });
  },
};
