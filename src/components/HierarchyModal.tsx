import React, { useMemo, useState } from 'react';
import { BookOpen, Crown, Layers, Search, Shuffle, X } from 'lucide-react';
import {
  ADMIN_TIER_LEVELS,
  DYNASTY_CAPITALS,
  MACRO_REGIONS,
  REFORM_COMPARISON_ROWS,
} from '../data/atlasData';

interface HierarchyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUnit: (unitId: string) => void;
}

type ReformFilter = 'all' | 'municipality' | 'merged_3' | 'merged_2' | 'unchanged' | 'shifted';

export const HierarchyModal: React.FC<HierarchyModalProps> = ({
  isOpen,
  onClose,
  onSelectUnit,
}) => {
  const [activeTab, setActiveTab] = useState<'reform' | 'tiers' | 'dynasty'>('reform');
  const [reformFilter, setReformFilter] = useState<ReformFilter>('all');
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    return REFORM_COMPARISON_ROWS.filter((r) => {
      if (reformFilter === 'municipality' && !r.unitType.startsWith('중앙직할시')) return false;
      if (reformFilter === 'merged_3' && r.mergerStatus !== 'merged_3') return false;
      if (reformFilter === 'merged_2' && r.mergerStatus !== 'merged_2') return false;
      if (reformFilter === 'unchanged' && r.mergerStatus !== 'unchanged') return false;
      if (reformFilter === 'shifted' && !r.isShifted) return false;

      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        r.newNameKo.toLowerCase().includes(q) ||
        r.newNameVi.toLowerCase().includes(q) ||
        r.adminCenterKo.toLowerCase().includes(q) ||
        r.formerUnitsKo.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [reformFilter, query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 backdrop-blur-sm sm:p-5">
      <div className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-base font-extrabold sm:text-lg">
                베트남 2025 행정구역 대개편(63→34) & 천년 고도 백과
              </h2>
              <p className="text-[11px] text-slate-400">
                국회 결의 제202/2025/QH15호(2025.7.1 발효) 전수 대조표 · 2단계 지방행정 · 왕조 수도 변천사
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 3 Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-slate-50 px-5 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('reform')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              activeTab === 'reform'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>① 구 63개 ↔ 신 34개 통폐합 대조표</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tiers')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              activeTab === 'tiers'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>② 현·군 폐지 & 2단계 행정체제</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dynasty')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              activeTab === 'dynasty'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Crown className="h-3.5 w-3.5" />
            <span>③ 천년 왕조 수도 & 남진(Nam Tiến) 백과</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'reform' && (
            <div className="space-y-4">
              {/* Filter & Search Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['all', '전체 (34)'],
                      ['municipality', '6대 중앙직할시 (6)'],
                      ['merged_3', '3개 성·시 대통합 (6)'],
                      ['merged_2', '2개 성·시 통합 (17)'],
                      ['unchanged', '단독 유지 (11)'],
                      ['shifted', '성명≠성도 분리 주목 (7)'],
                    ] as [ReformFilter, string][]
                  ).map(([fid, label]) => (
                    <button
                      key={fid}
                      type="button"
                      onClick={() => setReformFilter(fid)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        reformFilter === fid
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="구 지명 검색 (예: 빈즈엉, 꽝남, 끼엔장)"
                    className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-slate-100 text-[11px] font-extrabold text-slate-700">
                    <tr>
                      <th className="px-3 py-2.5">신설 34개 성·직할시</th>
                      <th className="px-3 py-2.5">권역</th>
                      <th className="px-3 py-2.5">구 63개 구성 성·시</th>
                      <th className="px-3 py-2.5">통합 성도(행정중심지)</th>
                      <th className="px-3 py-2.5 text-right">인구 / 면적</th>
                      <th className="px-3 py-2.5">핵심 개편 배경</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRows.map((row) => {
                      const rm = MACRO_REGIONS[row.regionId];
                      return (
                        <tr
                          key={row.unitId}
                          onClick={() => {
                            onSelectUnit(row.unitId);
                            onClose();
                          }}
                          className="cursor-pointer transition hover:bg-indigo-50/70"
                        >
                          <td className="px-3 py-2.5 font-extrabold text-slate-900">
                            <div>{row.newNameKo}</div>
                            <div className="text-[10.5px] font-normal text-slate-400">
                              {row.newNameVi}
                            </div>
                          </td>
                          <td className="px-3 py-2.5">
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${rm.badge}`}
                            >
                              {rm.nameKo}
                            </span>
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex flex-wrap gap-1">
                              {row.formerUnitsKo.map((f) => (
                                <span
                                  key={f}
                                  className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                                >
                                  {f}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 font-bold text-slate-800">
                            <span>{row.adminCenterKo}</span>
                            {row.isShifted && (
                              <span className="ml-1.5 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                                성명≠성도
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-3 py-2.5 text-right text-slate-700">
                            <div className="font-bold">{row.populationMan.toLocaleString()}만 명</div>
                            <div className="text-[10.5px] text-slate-400">
                              {row.areaKm2.toLocaleString()} km²
                            </div>
                          </td>
                          <td className="max-w-xs px-3 py-2.5 text-[11px] leading-snug text-slate-600">
                            {row.keyReason}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'tiers' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <strong>핵심 요약:</strong> 베트남은 2025년 7월 1일부로 수십 년간 유지해 온{' '}
                <strong>3단계 지방행정(성 → 현·군·성직할시 → 사·프엉)</strong>에서 중간 단계인{' '}
                <strong>현·군(Cấp Huyện)을 전면 폐지</strong>하고,{' '}
                <strong>2단계 지방행정(34개 성·중앙직할시 → 3,321개 사·프엉·도서특구)</strong>으로 전격 전환했습니다.
              </div>

              <div className="grid gap-4">
                {ADMIN_TIER_LEVELS.map((lv) => (
                  <div
                    key={lv.tier}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-slate-900">{lv.tier}</h3>
                      <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                        {lv.vietnameseTerms}
                      </span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg bg-slate-50 p-3 text-xs">
                        <div className="font-bold text-slate-500">개편 이전 (~2025.6)</div>
                        <div className="mt-1 font-semibold text-slate-800">{lv.before2025}</div>
                      </div>
                      <div className="rounded-lg bg-emerald-50 p-3 text-xs">
                        <div className="font-bold text-emerald-700">개편 이후 (2025.7~)</div>
                        <div className="mt-1 font-extrabold text-emerald-950">{lv.after2025}</div>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">{lv.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'dynasty' && (
            <div className="space-y-3.5">
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                북부 홍강 유역(푸토·닌빈·하노이)에서 출발한 베트남 왕조사가 수백 년간 중부 참파 해양문명권과 남부 메콩 삼각주로 확장된{' '}
                <strong>남진(Nam Tiến · 南進)</strong>의 궤적을 역대 수도와 함께 정리했습니다. 행을 클릭하면 해당 현대 성·직할시로 이동합니다.
              </div>

              {DYNASTY_CAPITALS.map((d) => (
                <div
                  key={d.eraPeriod}
                  onClick={() => {
                    onSelectUnit(d.modernUnitId);
                    onClose();
                  }}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-amber-400 hover:bg-amber-50/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
                        {d.eraPeriod}
                      </span>
                      <span className="ml-2 text-sm font-extrabold text-slate-900">
                        {d.dynastyKo}
                      </span>
                      <span className="ml-1.5 text-xs text-slate-400">({d.dynastyVi})</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-600">
                      📍 {d.modernLocationKo} →
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-bold text-slate-800">
                    수도/중심: {d.capitalNameKo}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{d.significance}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
