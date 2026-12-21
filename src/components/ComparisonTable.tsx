import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ComparisonTableData } from '../data/comparisons';

interface ComparisonTableProps {
  data: ComparisonTableData;
  surface?: 'black' | 'obsidian';
}

export function ComparisonTable({ data, surface = 'obsidian' }: ComparisonTableProps) {
  const sectionBg = surface === 'black' ? 'bg-black' : 'bg-[#0D0D0D]';

  return (
    <section
      id={data.id}
      aria-labelledby={`${data.id}-heading`}
      className={`${sectionBg} text-white py-16 lg:py-24 border-b border-white/15`}
    >
      <div className="max-w-[1350px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">
            {data.eyebrow}
          </p>
          <h2
            id={`${data.id}-heading`}
            className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
          >
            {data.title}
          </h2>
          <p className="text-base text-white/75 leading-relaxed">{data.directAnswer}</p>
        </div>

        <div className="overflow-x-auto rounded-[28px] border border-white/15 bg-[#151414]">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <caption className="sr-only">{data.title} comparison table</caption>
            <thead>
              <tr className="border-b border-white/15 bg-black/60">
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-white/55 w-[22%]"
                >
                  Evaluation Factor
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 text-sm font-display font-semibold text-[#88FF2A] w-[39%]"
                >
                  {data.optionALabel}
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 text-sm font-display font-semibold text-white w-[39%]"
                >
                  {data.optionBLabel}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {data.rows.map((row) => (
                <tr key={row.dimension} className="align-top hover:bg-white/[0.02] transition-colors">
                  <th
                    scope="row"
                    className="py-4 px-6 font-display font-semibold text-white text-sm"
                  >
                    {row.dimension}
                  </th>
                  <td className="py-4 px-6 text-white/75 leading-relaxed">{row.optionA}</td>
                  <td className="py-4 px-6 text-white/70 leading-relaxed">{row.optionB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#151414] border border-white/15 rounded-[28px] p-7">
            <h3 className="font-display text-lg font-semibold text-[#88FF2A] mb-4">
              When {data.optionALabel} Fits Best
            </h3>
            <ul className="space-y-3">
              {data.whenOptionAFits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#151414] border border-white/15 rounded-[28px] p-7">
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              When {data.optionBLabel} Fits Best
            </h3>
            <ul className="space-y-3">
              {data.whenOptionBFits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-white/70 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {data.relatedLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-semibold">
            {data.relatedLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex items-center gap-1.5 text-[#88FF2A] hover:underline"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
