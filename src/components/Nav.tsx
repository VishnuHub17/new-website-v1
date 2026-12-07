import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ROADMAPS } from '../data/roadmaps';
import { Button } from './Button';

export function Nav() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<'roadmaps' | 'community' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isRoadmaps = pathname.startsWith('/roadmaps');
  const isProjects = pathname.startsWith('/projects');
  const isCommunity =
    pathname.startsWith('/community') ||
    pathname.startsWith('/updates') ||
    pathname.startsWith('/ideas');
  const isBlogs = pathname.startsWith('/blogs');
  const isPricing = pathname.startsWith('/pricing');

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECECE6]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center gap-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-extrabold text-[19px] tracking-[-0.02em] text-[#17171A] shrink-0"
        >
          <span className="w-[30px] h-[30px] rounded-[9px] bg-violet text-white grid place-items-center text-[15px] font-extrabold">
            P
          </span>
          <span>Pathwisse</span>
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#3A3A44] ml-2"
        >
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'roadmaps' ? null : 'roadmaps')
              }
              aria-expanded={openMenu === 'roadmaps'}
              className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-ink ${
                isRoadmaps ? 'text-violet font-semibold' : ''
              }`}
            >
              <span>Roadmaps</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>
            {openMenu === 'roadmaps' && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-white border border-[#E7E7E0] shadow-xl p-2 z-50">
                <Link
                  to="/roadmaps"
                  className="block px-3.5 py-2.5 rounded-xl text-[13.5px] font-semibold text-ink hover:bg-[#F5F5F0]"
                >
                  All roadmaps
                </Link>
                <div className="my-1 border-t border-[#F0F0EA]" />
                {ROADMAPS.map((rm) => (
                  <Link
                    key={rm.id}
                    to={`/roadmaps/${rm.slug}`}
                    className="flex items-center justify-between px-3.5 py-2 rounded-xl text-[13.5px] hover:bg-[#F5F5F0]"
                  >
                    <span className="font-medium text-ink">{rm.name}</span>
                    <span
                      className="mono-label text-[9.5px] px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: rm.tint, color: rm.colour }}
                    >
                      {rm.status === 'open' ? 'OPEN' : 'SOON'}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/projects"
            className={`py-2 transition-colors hover:text-ink ${
              isProjects ? 'text-violet font-semibold' : ''
            }`}
          >
            Projects
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'community' ? null : 'community')
              }
              aria-expanded={openMenu === 'community'}
              className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-ink ${
                isCommunity ? 'text-violet font-semibold' : ''
              }`}
            >
              <span>Community</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>
            {openMenu === 'community' && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl bg-white border border-[#E7E7E0] shadow-xl p-2 z-50">
                <Link
                  to="/community"
                  className="block px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium text-ink hover:bg-[#F5F5F0]"
                >
                  Community overview
                </Link>
                <Link
                  to="/updates"
                  className="block px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium text-ink hover:bg-[#F5F5F0]"
                >
                  Updates feed
                </Link>
                <Link
                  to="/ideas"
                  className="block px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium text-ink hover:bg-[#F5F5F0]"
                >
                  Ideas board
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/blogs"
            className={`py-2 transition-colors hover:text-ink ${
              isBlogs ? 'text-violet font-semibold' : ''
            }`}
          >
            Learning blogs
          </Link>

          <Link
            to="/pricing"
            className={`py-2 transition-colors hover:text-ink ${
              isPricing ? 'text-violet font-semibold' : ''
            }`}
          >
            Pricing
          </Link>
        </nav>

        <div className="flex-1" />

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Button to="/signin" variant="outline" size="sm">
            Sign in
          </Button>
          <Button to="/signin" variant="primary" size="sm">
            Start free
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden p-2 rounded-lg text-ink hover:bg-[#F2F2EC]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#ECECE6] bg-white px-5 py-4 space-y-2">
          <Link
            to="/roadmaps"
            className="block py-2 text-[15px] font-semibold text-ink"
          >
            Roadmaps
          </Link>
          <div className="pl-3 space-y-1 border-l-2 border-[#ECECE6]">
            {ROADMAPS.map((rm) => (
              <Link
                key={rm.id}
                to={`/roadmaps/${rm.slug}`}
                className="block py-1.5 text-[14px] text-[#4A4A55]"
              >
                {rm.name}
              </Link>
            ))}
          </div>
          <Link
            to="/projects"
            className="block py-2 text-[15px] font-semibold text-ink"
          >
            Projects
          </Link>
          <Link
            to="/community"
            className="block py-2 text-[15px] font-semibold text-ink"
          >
            Community
          </Link>
          <div className="pl-3 space-y-1 border-l-2 border-[#ECECE6]">
            <Link to="/updates" className="block py-1.5 text-[14px] text-[#4A4A55]">
              Updates
            </Link>
            <Link to="/ideas" className="block py-1.5 text-[14px] text-[#4A4A55]">
              Ideas
            </Link>
          </div>
          <Link
            to="/blogs"
            className="block py-2 text-[15px] font-semibold text-ink"
          >
            Learning blogs
          </Link>
          <Link
            to="/pricing"
            className="block py-2 text-[15px] font-semibold text-ink"
          >
            Pricing
          </Link>
          <div className="pt-3 flex gap-2.5">
            <Button to="/signin" variant="outline" size="sm" className="flex-1">
              Sign in
            </Button>
            <Button to="/signin" variant="primary" size="sm" className="flex-1">
              Start free
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
