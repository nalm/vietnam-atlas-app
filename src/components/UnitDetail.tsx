import React from 'react';
import {
  Award,
  Building2,
  GitCompare,
  HeartHandshake,
  History,
  Landmark,
  MapPin,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import { AREA_RANK, GDP_RANK, MACRO_REGIONS, POPULATION_RANK } from '../data/atlasData';
import type { AdminUnitInfo } from '../types/atlas';

interface UnitDetailProps {
  unit: AdminUnitInfo;
  selectedCityId: string | null;
  onSelectCity: (cityId: string | null) => void;
  onOpenCompare: (unitId: string) => void;
}

export const UnitDetail: React.FC<UnitDetailProps> = ({
  unit,
  selectedCityId,
  onSelectCity,
  onOpenCompare,
}) => {
  const regionMeta = MACRO_REGIONS[unit.regionId];
  const activeCity =
    unit.cities.find((c) => c.id === selectedCityId) ?? unit.cities[0] ?? null;

  const mergerLabel =
    unit.mergerStatus === 'unchanged'
      ? '2025 단독 유지 (11개 성·시 중 하나)'
      : `${unit.formerUnitsKo.length}개 성·시 대통합 (${unit.formerUnitsKo.join(' + ')})`;

  return (
    <section
      id="detail-section"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Dark Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 px-5 py-5 text-white sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${regionMeta.badge}`}>
                {regionMeta.nameKo}
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                {unit.type}
              </span>
              <span className="rounded-full bg-indigo-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                {mergerLabel}
              </span>
              {unit.hasUnesco && (
                <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                  유네스코 유산 보유
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{unit.nameKo}</h2>
              <span className="text-sm font-medium text-slate-300">
                {unit.nameVi} ({unit.nameEn})
              </span>
              <span className="rounded bg-slate-700/80 px-2 py-0.5 text-xs font-mono text-slate-200">
                {unit.code}
              </span>
            </div>
            <p className="text-xs font-medium text-amber-200/95">{unit.nicknameKo}</p>
            <p className="text-xs text-slate-300">{unit.slogan}</p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCompare(unit.id)}
            className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            <GitCompare className="h-4 w-4 text-sky-300" />
            <span>다른 성·직할시와 비교</span>
          </button>
        </div>

        {/* 4 Core Metric Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-[11px] text-slate-400">통합 인구 (2025 기준)</div>
            <div className="mt-1 text-lg font-extrabold text-white">{unit.populationText}</div>
            <div className="mt-0.5 text-[11px] text-sky-300">
              전국 {POPULATION_RANK[unit.id]}위 / 34개 성·시
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-[11px] text-slate-400">통합 면적</div>
            <div className="mt-1 text-lg font-extrabold text-white">
              {unit.areaKm2.toLocaleString()} km²
            </div>
            <div className="mt-0.5 text-[11px] text-emerald-300">
              전국 {AREA_RANK[unit.id]}위 / 34개 성·시
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-[11px] text-slate-400">1인당 GRDP (추정)</div>
            <div className="mt-1 text-lg font-extrabold text-white">
              ${unit.gdpPerCapitaUsd.toLocaleString()}
            </div>
            <div className="mt-0.5 text-[11px] text-amber-300">
              전국 {GDP_RANK[unit.id]}위 / 34개 성·시
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-[11px] text-slate-400">행정중심지(성도) · 최대거점</div>
            <div className="mt-1 text-base font-extrabold text-white">{unit.capitalKo}</div>
            <div className="mt-0.5 text-[11px] text-rose-300">
              {unit.isAdminCenterShifted
                ? '★ 통합으로 성명≠성도 분리 사례'
                : `최대거점: ${unit.largestCityKo}`}
            </div>
          </div>
        </div>
      </div>

      {/* Signature Highlight & 2025 Reform Note Banner */}
      <div className="border-b border-amber-100 bg-gradient-to-r from-amber-50/90 via-orange-50/60 to-rose-50/60 px-5 py-3.5 sm:px-6">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div className="space-y-1 text-xs leading-relaxed text-slate-800">
            <p className="font-semibold text-slate-900">{unit.highlightStory}</p>
            <p className="text-[11.5px] text-indigo-800">
              <strong>[2025 행정개편 포인트]</strong> {unit.adminCenterNote}
            </p>
          </div>
        </div>
      </div>

      {/* City Quick-Selector Tabs + Spotlight */}
      <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-bold text-slate-600">
            <Building2 className="h-3.5 w-3.5 text-indigo-600" />
            주요 도시·거점·특구 스포트라이트:
          </span>
          {unit.cities.map((city) => {
            const isSelected = activeCity?.id === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city.id)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                <MapPin className="h-3 w-3" />
                <span>{city.nameKo}</span>
              </button>
            );
          })}
        </div>

        {activeCity && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-extrabold text-slate-900">{activeCity.nameKo}</span>
                <span className="text-xs text-slate-400">{activeCity.nameEn}</span>
                {activeCity.formerProvinceKo && (
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                    {activeCity.formerProvinceKo}
                  </span>
                )}
              </div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                {activeCity.populationText} · 약 {activeCity.populationMan}만 명
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{activeCity.note}</p>
            {activeCity.landmarks && activeCity.landmarks.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeCity.landmarks.map((lm) => (
                  <span
                    key={lm}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700"
                  >
                    📍 {lm}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3-Column Detail Dashboard */}
      <div className="grid gap-5 p-5 sm:px-6 lg:grid-cols-3">
        {/* Column 1: Geography, Industries, Landmarks & UNESCO */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <Landmark className="h-4 w-4 text-sky-600" />
              지리·경제 특성 & 핵심 산업
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {unit.characteristicsSummary}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {unit.keyIndustries.map((ind) => (
                <span
                  key={ind}
                  className="rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-800"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <Award className="h-4 w-4 text-emerald-600" />
              대표 명소 · 유네스코 · 국립공원
            </h3>
            {unit.unescoSites && unit.unescoSites.length > 0 && (
              <div className="mt-2 space-y-1 rounded-lg bg-emerald-50 p-2.5">
                {unit.unescoSites.map((site) => (
                  <div key={site} className="text-[11px] font-bold text-emerald-800">
                    🏛️ {site}
                  </div>
                ))}
              </div>
            )}
            <ul className="mt-2.5 space-y-1 text-xs text-slate-700">
              {unit.landmarks.map((lm) => (
                <li key={lm} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{lm}</span>
                </li>
              ))}
            </ul>
            {unit.nationalParksAndHeritage.length > 0 && (
              <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                <strong className="text-slate-700">자연·생태 보전:</strong>{' '}
                {unit.nationalParksAndHeritage.join(' · ')}
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Historical Role, Events & Figures */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <History className="h-4 w-4 text-amber-600" />
              역사적 위상 & 결정적 장면
            </h3>
            {unit.dynastyTag && (
              <div className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900">
                👑 {unit.dynastyTag}
              </div>
            )}
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {unit.historicalRoleSummary}
            </p>
            <div className="mt-3 space-y-2.5 border-l-2 border-amber-300 pl-3">
              {unit.historicalEvents.map((ev) => (
                <div key={ev.title} className="text-xs">
                  <span className="font-bold text-amber-700">{ev.era}</span> ·{' '}
                  <span className="font-bold text-slate-900">{ev.title}</span>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-600">{ev.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <Users className="h-4 w-4 text-indigo-600" />
              역사 인물 & 연고자
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {unit.famousPeople.map((person) => (
                <div key={person.name} className="rounded-lg bg-slate-50 p-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-extrabold text-slate-900">
                      {person.name}{' '}
                      <span className="font-normal text-slate-500">({person.nameVi})</span>
                    </span>
                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800">
                      {person.connectionType}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {person.era} · {person.role}
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-700">
                    {person.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3: Korean Ties & Local Cuisine / Culture */}
        <div className="space-y-4">
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-rose-900">
              <HeartHandshake className="h-4 w-4 text-rose-600" />
              한국-베트남 인연 & 진출 현황
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {unit.koreanHistory.map((kh) => (
                <div
                  key={kh.title}
                  className="rounded-lg border border-rose-100 bg-white p-3 text-xs shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                      {kh.category}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">{kh.year}</span>
                  </div>
                  <div className="mt-1.5 font-extrabold text-slate-900">{kh.title}</div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                    {kh.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <Utensils className="h-4 w-4 text-orange-600" />
              대표 미식 · 커피 · 무형문화
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {unit.specialtyAndCulture.map((sp) => (
                <span
                  key={sp}
                  className="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-900"
                >
                  🍜 {sp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
