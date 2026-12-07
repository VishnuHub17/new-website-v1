import { PLANS, PRICING_COMPARISON } from '../data/plans';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';

export default function PricingPage() {
  return (
    <>
      <PageMeta
        title="Pricing | Pathwisse"
        description="Start free. Pay once a year when you are ready. Free lessons in every module."
      />

      <section
        className="pt-16 pb-10 sm:pt-20 sm:pb-12 text-center"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="mono-label text-[#7C7C88]">PRICING</div>
          <h1 className="mt-4 text-[40px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.06] text-ink max-w-[760px] mx-auto">
            Start free. Pay once a year when you are ready.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55] max-w-[560px] mx-auto leading-relaxed">
            Free lessons in every module. Annual access unlocks everything.
          </p>
        </div>
      </section>

      <section className="max-w-[780px] mx-auto px-5 sm:px-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-[24px] p-8 flex flex-col justify-between ${
                plan.highlighted
                  ? 'border-2 border-violet'
                  : 'border border-[#E7E7E0]'
              }`}
            >
              <div>
                <div
                  className={`mono-label ${
                    plan.highlighted ? 'text-violet' : 'text-[#7C7C88]'
                  }`}
                >
                  {plan.eyebrow}
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-[44px] font-bold tracking-[-0.03em] text-ink">
                    {plan.priceDisplay}
                  </span>
                  {plan.periodLabel && (
                    <span className="text-[15px] text-[#6B6B76]">
                      {plan.periodLabel}
                    </span>
                  )}
                </div>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-[15px] text-[#3A3A44]"
                    >
                      <span className="text-violet font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  to="/signin"
                  variant={plan.highlighted ? 'green' : 'outline'}
                  size="md"
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-12 bg-white border border-[#E7E7E0] rounded-[20px] overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F6F6F1] border-b border-[#EEEEE8]">
                <th className="py-4 px-6 mono-label text-[10.5px] text-[#8A8A80]">
                  COMPARE
                </th>
                <th className="py-4 px-6 mono-label text-[10.5px] text-[#8A8A80] text-center">
                  FREE
                </th>
                <th className="py-4 px-6 mono-label text-[10.5px] text-[#8A8A80] text-center">
                  ANNUAL
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEEEE8]">
              {PRICING_COMPARISON.map((row) => (
                <tr key={row.feature} className="text-[15px] text-ink">
                  <td className="py-4 px-6 font-medium">{row.feature}</td>
                  <td className="py-4 px-6 text-center text-[#5A5A66]">
                    {row.free ? '✓' : '-'}
                  </td>
                  <td className="py-4 px-6 text-center text-ink font-semibold">
                    {row.annual ? '✓' : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
