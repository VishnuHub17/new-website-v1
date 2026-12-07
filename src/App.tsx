import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';

const RoadmapsPage = lazy(() => import('./pages/RoadmapsPage'));
const RoadmapDetailPage = lazy(() => import('./pages/RoadmapDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const UpdatesPage = lazy(() => import('./pages/UpdatesPage'));
const IdeasPage = lazy(() => import('./pages/IdeasPage'));
const SignInPage = lazy(() => import('./pages/SignInPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function PageFallback() {
  return (
    <div className="max-w-[1180px] mx-auto px-5 sm:px-8 py-24 text-center text-[14px] text-[#6B6B76]">
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-bg text-ink">
        <Nav />
        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/roadmaps" element={<RoadmapsPage />} />
              <Route path="/roadmaps/:slug" element={<RoadmapDetailPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/blogs" element={<BlogsPage />} />
              <Route path="/blogs/:slug" element={<BlogArticlePage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/updates" element={<UpdatesPage />} />
              <Route path="/ideas" element={<IdeasPage />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
