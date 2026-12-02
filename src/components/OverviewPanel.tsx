import React from 'react';
import { Compass, Layers, Lightbulb, Route } from 'lucide-react';
import {
  ADMIN_UNITS,
  CORRIDORS,
  LENS_OPTIONS,
  MACRO_REGION_ORDER,
  MACRO_REGIONS,
  TRIVIA_CARDS,
  UNIT_BY_ID,
} from '../data/atlasData';
import type { Lens, MacroRegionId } from '../types/atlas';

interface OverviewPanelProps {
  activeLens: Lens;
  activeRegionFilter: MacroRegionId | 'all';
  onSelectRegionFilter: (rid: MacroRegionId | 'all') => void;
  onSelectUnit: (unitId: string) => void;
}

export const OverviewPanel: React.FC<OverviewPanelProps> = ({
  activeLens,
  activeRegionFilter,
  onSelectRegionFilter,
  onSelectUnit,
}) => {
  const activeLensMeta = LENS_OPTIONS.find((l) => l.id === activeLens) ?? LENS_OPTIONS[0];

  return (
    <section className="space-y-5">
      {/* Active Lens Guide Banner */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-white to-sky-50/80 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-indigo-600 p-2 text-white shadow-sm">
            <Compass className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
              현재 활성 테마 렌즈 가이드
            </div>
            <h3 className="text-base font-extrabold text-slate-900">{activeLensMeta.guideTitle}</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              {activeLensMeta.guideDescription}
            </p>
          </div>
        </div>

        {activeLens === 'corridors' && (
          <div className="mt-4 grid gap-2.5 border-t border-indigo-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORRIDORS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-sm"
              >
                <div className="flex items-center gap-2 font-extrabold text-slate-900">
                  <Route className="h-3.5 w-3.5 shrink-0" style={{ color: c.color }} />
                  <span>{c.nameKo}</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{c.summary}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {c.keyNodesKo.map((node) => (
                    <span
                      key={node}
                      className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6 Macro-Region Cards */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3.5 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <Layers className="h-4 w-4 text-indigo-600" />
            베트남 6대 지리·경제 권역 개요 (총 34개 성·중앙직할시)
          </h3>
          {activeRegionFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectRegionFilter('all')}
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              전체 권역 보기 초기화
            </button>
          )}
        </div>

        <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {MACRO_REGION_ORDER.map((rid) => {
            const m = MACRO_REGIONS[rid];
            const units = ADMIN_UNITS.filter((u) => u.regionId === rid);
            const totalPop = units.reduce((s, u) => s + u.populationMan, 0);
            const isSelected = activeRegionFilter === rid;

            return (
              <div
                key={rid}
                onClick={() => onSelectRegionFilter(isSelected ? 'all' : rid)}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50 ring-2 ring-slate-900/10'
                    : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: m.color }}
                    />
                    <span className="text-sm font-extrabold text-slate-900">{m.nameKo}</span>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${m.badge}`}>
                    {units.length}개 성·시 · {totalPop.toLocaleString()}만 명
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">{m.nameVi}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{m.summary}</p>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {units.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectUnit(u.id);
                      }}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      {u.shortNameKo}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Vietnam Trivia & 2025 Reform Insight Cards */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3.5 flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Lightbulb className="h-4 w-4 text-amber-500" />
          알아두면 단번에 이해되는 베트남 지리·역사·2025 대개편 핵심 포인트
        </h3>

        <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {TRIVIA_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div>
                <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                  {card.badge}
                </span>
                <h4 className="mt-2 text-sm font-extrabold text-slate-900">{card.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.summary}</p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/80 pt-2.5">
                <span className="text-[10.5px] font-semibold text-slate-400">관련 지역 바로가기:</span>
                {card.relatedUnitIds.map((uid) => {
                  const u = UNIT_BY_ID[uid];
                  if (!u) return null;
                  return (
                    <button
                      key={uid}
                      type="button"
                      onClick={() => {
                        onSelectUnit(uid);
                        document.getElementById('detail-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100"
                    >
                      {u.shortNameKo} →
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
