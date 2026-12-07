import { useState, type FormEvent } from 'react';
import { IDEAS, type IdeaItem } from '../data/professionals';
import { communityService } from '../services/communityService';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';

const FILTERS = ['All', 'Open', 'Planned', 'Shipped'] as const;

export default function IdeasPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [ideas, setIdeas] = useState<IdeaItem[]>(IDEAS);
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const filtered = ideas.filter(
    (idea) => filter === 'All' || idea.status === filter
  );

  const toggleVote = (id: string) => {
    setVotedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmitIdea = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created = await communityService.submitIdea(
      newTitle.trim(),
      newDesc.trim() || 'Submitted from the ideas board.'
    );
    setIdeas((prev) => [created, ...prev]);
    setNewTitle('');
    setNewDesc('');
    setShowForm(false);
  };

  return (
    <>
      <PageMeta
        title="Ideas | Pathwisse"
        description="Suggest features and vote on what Pathwisse builds next."
      />

      <section
        className="pt-16 pb-10 sm:pt-20 sm:pb-12 text-center"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="mono-label text-[#7C7C88]">IDEAS</div>
          <h1 className="mt-4 text-[40px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.06] text-ink max-w-[740px] mx-auto">
            Suggest features. Vote on what we build next.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55]">
            Tell us what would make Pathwisse better for you.
          </p>
          <div className="mt-6">
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowForm((s) => !s)}
            >
              + Post an idea
            </Button>
          </div>
        </div>
      </section>

      <section className="max-w-[760px] mx-auto px-5 sm:px-8 pb-8">
        {showForm && (
          <form
            onSubmit={handleSubmitIdea}
            className="bg-white border border-[#E7E7E0] rounded-[20px] p-6 mb-6 space-y-3"
          >
            <div className="text-[15px] font-semibold text-ink">
              Post a feature idea (UI preview)
            </div>
            <label htmlFor="idea-title" className="sr-only">
              Idea title
            </label>
            <input
              id="idea-title"
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Short title for your idea"
              className="w-full h-11 rounded-[12px] border border-[#DADAD2] px-4 text-[14.5px] text-ink"
            />
            <label htmlFor="idea-desc" className="sr-only">
              Idea description
            </label>
            <input
              id="idea-desc"
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Optional short description"
              className="w-full h-11 rounded-[12px] border border-[#DADAD2] px-4 text-[14.5px] text-ink"
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Submit idea
              </Button>
            </div>
          </form>
        )}

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`h-9 px-4 rounded-full text-[13.5px] font-semibold border transition-colors ${
                  active
                    ? 'bg-ink text-white border-ink'
                    : 'bg-white text-ink border-[#DADAD2] hover:bg-[#F4F4EE]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#E7E7E0] rounded-[20px] divide-y divide-[#EEEEE8]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[14.5px] text-[#6B6B76]">
              No ideas in this status yet.
            </div>
          ) : (
            filtered.map((idea) => {
              const voted = votedIds.includes(idea.id);
              return (
                <div
                  key={idea.id}
                  className="flex items-center gap-4 px-6 py-5"
                >
                  <button
                    type="button"
                    onClick={() => toggleVote(idea.id)}
                    aria-pressed={voted}
                    aria-label={`Vote for ${idea.title}`}
                    className={`w-12 h-14 rounded-[10px] border grid place-items-center text-[14px] font-bold leading-tight shrink-0 transition-colors ${
                      voted
                        ? 'border-violet bg-violet-tint text-violet'
                        : 'border-[#E3E3DC] bg-white text-ink hover:bg-[#F6F6F1]'
                    }`}
                  >
                    <span>▲</span>
                    <span>{voted ? '1' : '-'}</span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-[16px] font-semibold text-ink">
                      {idea.title}
                    </h2>
                    <p className="text-[13.5px] text-[#6B6B76] mt-0.5">
                      {idea.description}
                    </p>
                  </div>

                  <span
                    className={`mono-label text-[10px] px-2.5 py-1 rounded-[6px] shrink-0 ${
                      idea.status === 'Planned'
                        ? 'bg-violet-tint text-violet'
                        : 'bg-[#F4F4EF] text-[#7C7C88]'
                    }`}
                  >
                    {idea.status.toUpperCase()}
                  </span>
                </div>
              );
            })
          )}
        </div>

        <p className="text-center text-[12.5px] text-[#8A8A96] mt-6">
          Votes are placeholders until live data is connected.
        </p>
      </section>
    </>
  );
}
