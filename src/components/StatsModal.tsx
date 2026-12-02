import React, { useMemo, useState } from 'react';
import { ArrowUpDown, BarChart3, X } from 'lucide-react';
import {
  ADMIN_UNITS,
  MACRO_REGION_ORDER,
  MACRO_REGIONS,
  TOTAL_AREA_KM2,
  TOTAL_POPULATION_MAN,
} from '../data/atlasData';
import type { MacroRegionId } from '../types/atlas';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUnit: (unitId: string) => void;
}

type SortKey = 'population' | 'area' | 'gdp' | 'density' | 'formerCount';

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  onSelectUnit,
}) => {
  const [sortKey, setSortKey] = useState<SortKey>('population');
  const [sortDesc, setSortDesc] = useState(true);
  const [regionFilter, setRegionFilter] = useState<MacroRegionId | 'all'>('all');

  const sortedUnits = useMemo(() => {
    const list =
      regionFilter === 'all'
        ? ADMIN_UNITS
        : ADMIN_UNITS.filter((u) => u.regionId === regionFilter);

    return [...list].sort((a, b) => {
      const getVal = (u: (typeof ADMIN_UNITS)[number]) => {
        if (sortKey === 'population') return u.populationMan;
        if (sortKey === 'area') return u.areaKm2;
        if (sortKey === 'gdp') return u.gdpPerCapitaUsd;
        if (sortKey === 'density') return (u.populationMan * 10000) / u.areaKm2;
        return u.formerUnitsKo.length;
      };
      return sortDesc ? getVal(b) - getVal(a) : getVal(a) - getVal(b);
    });
  }, [sortKey, sortDesc, regionFilter]);

  if (!isOpen) return null;

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDesc((v) => !v);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 backdrop-blur-sm sm:p-5">
      <div className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 className="text-base font-extrabold sm:text-lg">
                베트남 34개 성·중앙직할시 종합 통계 랭킹
              </h2>
              <p className="text-[11px] text-slate-400">
                총인구 약 {(TOTAL_POPULATION_MAN / 10000).toFixed(2)}억 명({TOTAL_POPULATION_MAN.toLocaleString()}만 명) · 총면적 {TOTAL_AREA_KM2.toLocaleString()} km² · 컬럼 헤더 클릭 정렬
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

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* 6 Macro-Region Summary Cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {MACRO_REGION_ORDER.map((rid) => {
              const m = MACRO_REGIONS[rid];
              const list = ADMIN_UNITS.filter((u) => u.regionId === rid);
              const pop = list.reduce((s, u) => s + u.populationMan, 0);
              const area = Math.round(list.reduce((s, u) => s + u.areaKm2, 0));
              const active = regionFilter === rid;
              return (
                <button
                  key={rid}
                  type="button"
                  onClick={() => setRegionFilter(active ? 'all' : rid)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.color }} />
                    <span className="truncate">{m.nameKo}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-extrabold">
                    {pop.toLocaleString()}만 명
                  </div>
                  <div
                    className={`text-[10.5px] ${active ? 'text-slate-300' : 'text-slate-500'}`}
                  >
                    {list.length}개 단위 · {area.toLocaleString()} km²
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sortable Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-slate-100 text-[11px] font-extrabold text-slate-700">
                <tr>
                  <th className="px-3 py-2.5 text-center">#</th>
                  <th className="px-3 py-2.5">성·중앙직할시</th>
                  <th className="px-3 py-2.5">권역</th>
                  <th className="px-3 py-2.5">행정중심지</th>
                  <th className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('population')}
                      className="inline-flex items-center gap-1 font-extrabold hover:text-indigo-600"
                    >
                      <span>통합 인구</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('area')}
                      className="inline-flex items-center gap-1 font-extrabold hover:text-indigo-600"
                    >
                      <span>면적 (km²)</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('density')}
                      className="inline-flex items-center gap-1 font-extrabold hover:text-indigo-600"
                    >
                      <span>인구밀도</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('gdp')}
                      className="inline-flex items-center gap-1 font-extrabold hover:text-indigo-600"
                    >
                      <span>1인당 GRDP</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 text-center">
                    <button
                      type="button"
                      onClick={() => toggleSort('formerCount')}
                      className="inline-flex items-center gap-1 font-extrabold hover:text-indigo-600"
                    >
                      <span>통합 수</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedUnits.map((u, idx) => {
                  const density = Math.round((u.populationMan * 10000) / u.areaKm2);
                  const rm = MACRO_REGIONS[u.regionId];
                  return (
                    <tr
                      key={u.id}
                      onClick={() => {
                        onSelectUnit(u.id);
                        onClose();
                      }}
                      className="cursor-pointer transition hover:bg-indigo-50/70"
                    >
                      <td className="px-3 py-2.5 text-center font-mono text-slate-400">
                        {idx + 1}
                      </td>
                      <td className="px-3 py-2.5 font-extrabold text-slate-900">
                        {u.nameKo}
                        <span className="ml-1.5 text-[10.5px] font-normal text-slate-400">
                          {u.code}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${rm.badge}`}
                        >
                          {rm.nameKo}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">{u.capitalKo}</td>
                      <td className="px-3 py-2.5 text-right font-bold text-slate-900">
                        {u.populationText}
                      </td>
                      <td className="px-3 py-2.5 text-right text-slate-700">
                        {u.areaKm2.toLocaleString()}
                      </td>
                      <td className="px-3 py-2.5 text-right text-slate-600">
                        {density.toLocaleString()}명/km²
                      </td>
                      <td className="px-3 py-2.5 text-right font-bold text-emerald-700">
                        ${u.gdpPerCapitaUsd.toLocaleString()}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                          {u.formerUnitsKo.length === 1 ? '단독' : `${u.formerUnitsKo.length}개`}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
