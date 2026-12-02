import React from 'react';
import { GitCompare, X } from 'lucide-react';
import {
  ADMIN_UNITS,
  AREA_RANK,
  COMPARE_PRESETS,
  GDP_RANK,
  MACRO_REGIONS,
  POPULATION_RANK,
  UNIT_BY_ID,
} from '../data/atlasData';

interface CompareModalProps {
  isOpen: boolean;
  compareIds: string[];
  onChangeCompareIds: (ids: string[]) => void;
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  compareIds,
  onChangeCompareIds,
  onClose,
}) => {
  if (!isOpen) return null;

  const selectedUnits = compareIds.map((id) => UNIT_BY_ID[id] ?? ADMIN_UNITS[0]);

  const handleSlotChange = (index: number, newId: string) => {
    const next = [...compareIds];
    next[index] = newId;
    onChangeCompareIds(next);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 backdrop-blur-sm sm:p-5">
      <div className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <GitCompare className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="text-base font-extrabold sm:text-lg">
                베트남 성·중앙직할시 3자 심층 비교
              </h2>
              <p className="text-[11px] text-slate-400">
                테마별 추천 조합 또는 원하는 3개 성·직할시를 선택해 인구·경제·2025 통합 구조·한-베 인연을 나란히 비교합니다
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
          {/* Presets */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <span className="text-xs font-extrabold text-slate-600">추천 비교 프리셋:</span>
            {COMPARE_PRESETS.map((preset) => {
              const isMatch =
                preset.unitIds[0] === compareIds[0] &&
                preset.unitIds[1] === compareIds[1] &&
                preset.unitIds[2] === compareIds[2];
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeCompareIds([...preset.unitIds])}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    isMatch
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                  title={preset.description}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* 3 Dropdown Selectors */}
          <div className="grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <label className="block text-[11px] font-bold text-slate-500">
                  비교 슬롯 #{idx + 1}
                </label>
                <select
                  value={compareIds[idx]}
                  onChange={(e) => handleSlotChange(idx, e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-indigo-500 focus:outline-none"
                >
                  {ADMIN_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nameKo} ({u.formerUnitsKo.join('+')})
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Side-by-Side Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="w-36 px-4 py-3 text-[11px] font-bold text-slate-300">비교 항목</th>
                  {selectedUnits.map((u, i) => (
                    <th key={`${u.id}-${i}`} className="px-4 py-3">
                      <div className="text-sm font-extrabold text-amber-300">{u.nameKo}</div>
                      <div className="text-[11px] font-normal text-slate-300">{u.nameVi}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">소속 권역 · 지위</td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${MACRO_REGIONS[u.regionId].badge}`}
                      >
                        {MACRO_REGIONS[u.regionId].nameKo}
                      </span>
                      <div className="mt-1 font-semibold text-slate-700">{u.type}</div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">
                    2025 통합 구성
                  </td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5 font-semibold text-indigo-800">
                      {u.formerUnitsKo.join(' + ')}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">
                    행정중심지(성도)
                  </td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5">
                      <span className="font-extrabold text-slate-900">{u.capitalKo}</span>
                      {u.isAdminCenterShifted && (
                        <span className="ml-1.5 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                          성명≠성도
                        </span>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">인구 (순위)</td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5">
                      <span className="text-sm font-extrabold text-slate-900">
                        {u.populationText}
                      </span>
                      <span className="ml-1.5 text-[11px] text-slate-500">
                        (전국 {POPULATION_RANK[u.id]}위)
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">면적 / 인구밀도</td>
                  {selectedUnits.map((u, i) => {
                    const density = Math.round((u.populationMan * 10000) / u.areaKm2);
                    return (
                      <td key={i} className="px-4 py-2.5">
                        <div className="font-bold text-slate-900">
                          {u.areaKm2.toLocaleString()} km² (전국 {AREA_RANK[u.id]}위)
                        </div>
                        <div className="text-[11px] text-slate-500">
                          밀도 약 {density.toLocaleString()}명/km²
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">1인당 GRDP</td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5">
                      <span className="text-sm font-extrabold text-emerald-700">
                        ${u.gdpPerCapitaUsd.toLocaleString()}
                      </span>
                      <span className="ml-1.5 text-[11px] text-slate-500">
                        (전국 {GDP_RANK[u.id]}위)
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">핵심 산업</td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5 text-slate-700">
                      {u.keyIndustries.join(' · ')}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">
                    대표 명소 · 유산
                  </td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5 text-slate-700">
                      {u.landmarks.slice(0, 4).join(', ')}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">미식 · 특산</td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="px-4 py-2.5 text-orange-900">
                      {u.specialtyAndCulture.join(' · ')}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="bg-rose-50 px-4 py-2.5 font-bold text-rose-900">
                    한국-베트남 인연
                  </td>
                  {selectedUnits.map((u, i) => (
                    <td key={i} className="bg-rose-50/30 px-4 py-2.5 text-slate-700">
                      {u.koreanHistory.map((kh) => (
                        <div key={kh.title} className="mb-1 last:mb-0">
                          <strong className="text-rose-800">{kh.title}</strong>
                        </div>
                      ))}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
