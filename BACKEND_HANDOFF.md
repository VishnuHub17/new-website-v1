# Backend Handoff

All data fetching and auth actions currently live in `src/services/` and return resolved `Promise`s backed by typed mock data in `src/data/`. Each stub is marked with a `TODO(backend)` comment.

## Service Functions

| Service & Function | Current Return (Mock) | Expected Backend Endpoint & Response Schema |
| --- | --- | --- |
| `roadmapService.listRoadmaps()` | `Promise<Roadmap[]>` from `ROADMAPS` in `src/data/roadmaps.ts` | `GET /api/roadmaps` returning `Roadmap[]` (`id`, `orderLabel`, `slug`, `name`, `shortDesc`, `heroDesc`, `status: 'open' \| 'soon'`, `colour`, `tint`, `cardBg`, `iconName`, `moduleCount`, `lessonCount`, `stepsPerLesson`, `freeLessonsOrProjectsLabel`, `freeLessonsOrProjectsCount`, `metaSummary`, `modules`, `outcomes`, `projects`, `toolIds`, `faq`, `closingTitle`, `closingBody`). |
| `roadmapService.getRoadmapBySlug(slug)` | `Promise<Roadmap \| undefined>` | `GET /api/roadmaps/:slug` returning `Roadmap` (404 when not found). |
| `roadmapService.getToolsForRoadmap(slug)` | `Promise<ToolItem[]>` resolved from `TOOLS` in `src/data/tools.ts` | `GET /api/roadmaps/:slug/tools` returning `ToolItem[]` (`id`, `name`, `url`, `initials`, `tint`, `color`, optional `iconPath`, optional `iconTitle`). |
| `blogService.listPosts()` | `Promise<BlogPost[]>` from `BLOG_POSTS` in `src/data/posts.ts` | `GET /api/posts` returning `BlogPost[]` (`slug`, `roadmapId`, `roadmapLabel`, `roadmapColor`, `cardTint`, `iconBg`, `iconType`, `title`, `tags`, `category`, `readTimeMinutes`, `isSample`, `author`, `intro`, `blocks: BlogArticleBlock[]`, `faq`). |
| `blogService.getCategories()` | `Promise<readonly string[]>` from `BLOG_CATEGORIES` | `GET /api/posts/categories` returning `string[]`. |
| `blogService.getPostBySlug(slug)` | `Promise<BlogPost \| undefined>` | `GET /api/posts/:slug` returning `BlogPost` (404 when not found). |
| `communityService.listProfessionals()` | `Promise<ProfessionalSample[]>` from `PROFESSIONALS` | `GET /api/community/professionals` returning `{ id, initial, role, status, avatarColor, roadmapId, isSample }[]`. |
| `communityService.listSampleQuestions()` | `Promise<CommunityQuestionSample[]>` from `COMMUNITY_QUESTIONS` | `GET /api/community/questions` returning `{ id, question, repliesCount, roadmapLabel, isSample }[]`. |
| `communityService.listUpdates()` | `Promise<UpdateEntry[]>` from `UPDATES` | `GET /api/updates` returning `{ id, monthGroup, monthShort, title, summary, gradient, href }[]`. |
| `communityService.listIdeas()` | `Promise<IdeaItem[]>` from `IDEAS` | `GET /api/ideas` returning `{ id, title, description, status: 'Open' \| 'Planned' \| 'Shipped', votes: number \| null }[]`. |
| `communityService.submitIdea(title, description)` | `Promise<IdeaItem>` (client-only echo) | `POST /api/ideas` with `{ title: string, description: string }` returning created `IdeaItem`. |
| `pricingService.getPlans()` | `Promise<PricingPlan[]>` from `PLANS` in `src/data/plans.ts` | `GET /api/pricing` returning `{ id: 'free' \| 'annual', eyebrow, priceDisplay, periodLabel?, features: string[], homeFeatures: string[], ctaLabel, highlighted, isPlaceholderPrice }[]`. |
| `pricingService.getComparisonRows()` | `Promise<PricingComparisonRow[]>` from `PRICING_COMPARISON` | `GET /api/pricing/comparison` returning `{ feature: string, free: boolean, annual: boolean }[]`. |
| `authService.signIn(payload)` | `Promise<SignInResult>` validating non-empty email/password | `POST /api/auth/signin` with `{ email: string, password: string }` returning `{ ok: boolean, email: string, message: string }` plus session/cookie handling. |
