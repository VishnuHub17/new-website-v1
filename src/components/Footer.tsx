import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-16">
      {/* Dawn gradient band with rolling hills */}
      <div
        className="relative h-[200px] sm:h-[230px] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #FAFAF8 0%, #E8E4FF 38%, #B9AEFF 72%, #5B4BF0 100%)',
        }}
        aria-hidden="true"
      >
        <span className="absolute left-[14%] top-[44%] w-1 h-1 rounded-full bg-white/80" />
        <span className="absolute left-[28%] top-[34%] w-1 h-1 rounded-full bg-white/70" />
        <span className="absolute left-[54%] top-[40%] w-1 h-1 rounded-full bg-white/80" />
        <span className="absolute left-[74%] top-[30%] w-1 h-1 rounded-full bg-white/70" />
        <span className="absolute left-[88%] top-[48%] w-1 h-1 rounded-full bg-white/80" />

        <div className="absolute -bottom-20 -left-24 w-[640px] h-[200px] rounded-[50%] bg-[#28208A]" />
        <div className="absolute -bottom-24 left-[28%] w-[640px] h-[190px] rounded-[50%] bg-[#221A78]" />
        <div className="absolute -bottom-20 -right-24 w-[640px] h-[210px] rounded-[50%] bg-[#28208A]" />
      </div>

      {/* Navy footer */}
      <div className="bg-navy text-[#CFCBF5] pt-12 pb-10">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-[19px] tracking-[-0.02em] text-white"
            >
              <span className="w-[30px] h-[30px] rounded-[9px] bg-white text-navy grid place-items-center text-[15px] font-extrabold">
                P
              </span>
              <span>Pathwisse</span>
            </Link>
            <p className="text-[14px] leading-[1.6] text-[#B8B3E6] max-w-[340px] mt-3.5">
              An AI-powered career readiness platform from Shaquantum Labs.
              Roadmaps, projects and a community, built to get learners hired.
            </p>
          </div>

          <div>
            <h5 className="mono-label text-white mb-3.5">LEARN</h5>
            <ul className="space-y-2 text-[14.5px]">
              <li>
                <Link to="/roadmaps" className="hover:text-white transition-colors">
                  Roadmaps
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mono-label text-white mb-3.5">COMMUNITY</h5>
            <ul className="space-y-2 text-[14.5px]">
              <li>
                <Link to="/updates" className="hover:text-white transition-colors">
                  Feed
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-white transition-colors">
                  People
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-white transition-colors">
                  Learning blogs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mono-label text-white mb-3.5">COMPANY</h5>
            <ul className="space-y-2 text-[14.5px]">
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-white transition-colors">
                  For colleges
                </Link>
              </li>
              <li>
                <Link to="/signin" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Terms and privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 mt-9 pt-5 border-t border-[#3A3380] text-[13px] text-[#9C97DB]">
          © 2026 Pathwisse, Shaquantum Labs Pvt. Ltd.
        </div>
      </div>
    </footer>
  );
}
