import React, { useRef, useState } from 'react';
import {
  Compass,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ADMIN_UNITS,
  CORRIDORS,
  LENS_OPTIONS,
  MACRO_REGIONS,
  NORTH_INSET_CENTROIDS,
  NORTH_INSET_PATHS,
  PHU_QUOC_INSET_CENTROID,
  PHU_QUOC_INSET_PATH,
  REGION_CENTROIDS,
  REGION_PATHS,
  SOUTH_INSET_CENTROIDS,
  SOUTH_INSET_PATHS,
  UNIT_BY_ID,
  projectCoord,
  projectNorthInset,
  projectSouthInset,
} from '../data/atlasData';
import type { AdminUnitInfo, Lens, MacroRegionId } from '../types/atlas';

interface CountryMapProps {
  selectedUnitId: string;
  selectedCityId: string | null;
  activeRegionFilter: MacroRegionId | 'all';
  activeLens: Lens;
  onSelectUnit: (id: string, cityId?: string) => void;
  onRegionFilterChange: (region: MacroRegionId | 'all') => void;
}

const KEY_MARKER_UNIT_IDS = new Set([
  'ha_noi',
  'hai_phong',
  'quang_ninh',
  'bac_ninh',
  'ninh_binh',
  'lao_cai',
  'dien_bien',
  'nghe_an',
  'quang_tri',
  'hue',
  'da_nang',
  'gia_lai',
  'dak_lak',
  'khanh_hoa',
  'lam_dong',
  'ho_chi_minh',
  'dong_nai',
  'can_tho',
  'an_giang',
  'ca_mau',
]);

// Fine-tuned label offsets on narrow S-curve provinces to prevent text overlap
const MAIN_LABEL_OFFSETS: Record<string, [number, number]> = {
  ha_noi: [-14, -2],
  bac_ninh: [14, -5],
  hung_yen: [10, 6],
  hai_phong: [24, 2],
  ninh_binh: [12, 10],
  quang_ninh: [10, -4],
  hue: [22, 0],
  da_nang: [22, 4],
  khanh_hoa: [24, 0],
  ho_chi_minh: [18, 8],
  can_tho: [6, 4],
  an_giang: [-14, 6],
};

const COFFEE_UNIT_IDS = new Set(['dak_lak', 'lam_dong', 'gia_lai', 'son_la', 'quang_tri']);
const TOP_KOREA_TIE_IDS = new Set([
  'ha_noi',
  'bac_ninh',
  'thai_nguyen',
  'hai_phong',
  'da_nang',
  'khanh_hoa',
  'lam_dong',
  'ho_chi_minh',
  'dong_nai',
  'an_giang',
  'ninh_binh',
]);

export const CountryMap: React.FC<CountryMapProps> = ({
  selectedUnitId,
  selectedCityId,
  activeRegionFilter,
  activeLens,
  onSelectUnit,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [showAllMarkers, setShowAllMarkers] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const hoveredUnit = hoveredId ? UNIT_BY_ID[hoveredId] : null;
  const activeLensMeta = LENS_OPTIONS.find((l) => l.id === activeLens) ?? LENS_OPTIONS[0];

  const getFillColor = (u: AdminUnitInfo): string => {
    const isDimmed = activeRegionFilter !== 'all' && u.regionId !== activeRegionFilter;
    if (isDimmed) return '#E2E8F0';

    if (activeLens === 'reform2025') {
      if (u.mergerStatus === 'merged_3') return '#7C3AED';
      if (u.mergerStatus === 'merged_2') return '#2563EB';
      return '#10B981';
    }

    if (activeLens === 'dynasty') {
      if (['ha_noi', 'ninh_binh', 'hue', 'phu_tho', 'thanh_hoa', 'bac_ninh'].includes(u.id)) {
        return '#B45309';
      }
      if (['da_nang', 'gia_lai', 'khanh_hoa', 'an_giang', 'quang_ngai'].includes(u.id)) {
        return '#0284C7';
      }
      if (['dien_bien', 'quang_tri', 'ho_chi_minh', 'cao_bang', 'tuyen_quang', 'nghe_an'].includes(u.id)) {
        return '#DC2626';
      }
      return '#CBD5E1';
    }

    if (activeLens === 'corridors') {
      if (u.corridors.includes('northern_tech_fdi')) return '#2563EB';
      if (u.corridors.includes('southern_megacity_port')) return '#7C3AED';
      if (u.corridors.includes('central_heritage_marine')) return '#0891B2';
      if (u.corridors.includes('mekong_agri_waterway')) return '#059669';
      if (u.corridors.includes('north_south_axis')) return '#EA580C';
      return '#E2E8F0';
    }

    if (activeLens === 'heritage') {
      if (COFFEE_UNIT_IDS.has(u.id) && ['dak_lak', 'lam_dong'].includes(u.id)) return '#92400E';
      if (u.hasUnesco) return '#047857';
      return '#6EE7B7';
    }

    if (activeLens === 'korea') {
      if (TOP_KOREA_TIE_IDS.has(u.id)) return '#E11D48';
      if (u.koreanHistory.length > 0) return '#FB7185';
      return '#F1F5F9';
    }

    return MACRO_REGIONS[u.regionId].color;
  };

  const getFillOpacity = (u: AdminUnitInfo): number => {
    if (activeRegionFilter !== 'all' && u.regionId !== activeRegionFilter) return 0.4;
    if (u.id === selectedUnitId) return 0.96;
    if (u.id === hoveredId) return 0.88;
    return 0.76;
  };

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative bg-gradient-to-br from-sky-50 via-slate-50 to-indigo-50/50">
        {/* Top-Left Collapsible HUD */}
        <div className="pointer-events-auto absolute left-3 top-3 z-20 max-w-[215px] rounded-xl border border-slate-200/90 bg-white/95 p-2.5 shadow-md backdrop-blur">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
              <Compass className="h-3.5 w-3.5 text-red-600" />
              <span>2025 신(新) 베트남 34도</span>
            </div>
            <button
              type="button"
              onClick={() => setHudCollapsed((v) => !v)}
              className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              title={hudCollapsed ? '안내 펼치기' : '안내 접기'}
            >
              {hudCollapsed ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
          {!hudCollapsed && (
            <div className="mt-1.5 space-y-1.5 text-[11px] leading-snug text-slate-600">
              <p className="font-semibold text-indigo-700">{activeLensMeta.label}</p>
              <p className="text-[10.5px] text-slate-500">{activeLensMeta.shortDesc}</p>
              <div className="border-t border-slate-100 pt-1 text-[10px] text-slate-500">
                <div>★ 6대 중앙직할시 · 28개 성</div>
                <div>우측 인셋: 북부 수도권 · 푸꾸옥 · 호찌민</div>
              </div>
            </div>
          )}
        </div>

        {/* Top-Center Hover Tooltip */}
        {hoveredUnit && (
          <div className="pointer-events-none absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-xl border border-slate-800 bg-slate-900/95 px-3.5 py-2 text-xs text-white shadow-xl">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-amber-300">{hoveredUnit.nameKo}</span>
              <span className="text-[11px] text-slate-300">{hoveredUnit.nameVi}</span>
              <span className="rounded bg-slate-700 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                {hoveredUnit.mergerStatus === 'unchanged'
                  ? '단독 유지'
                  : `${hoveredUnit.formerUnitsKo.length}개 통합`}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-300">
              성도/중심: <strong className="text-white">{hoveredUnit.capitalKo}</strong> · 인구{' '}
              <strong className="text-white">{hoveredUnit.populationText}</strong> · 1인당 GRDP{' '}
              <strong className="text-emerald-300">
                ${hoveredUnit.gdpPerCapitaUsd.toLocaleString()}
              </strong>
            </div>
            {hoveredUnit.mergerStatus !== 'unchanged' && (
              <div className="mt-0.5 text-[10px] text-amber-200/90">
                구 행정구역: {hoveredUnit.formerUnitsKo.join(' + ')}
              </div>
            )}
          </div>
        )}

        {/* Top-Right Controls */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAllMarkers((v) => !v)}
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            {showAllMarkers ? <EyeOff className="h-3.5 w-3.5 text-indigo-600" /> : <Eye className="h-3.5 w-3.5 text-slate-500" />}
            <span>{showAllMarkers ? '핵심 거점만' : '전체 도시 마커'}</span>
          </button>
          <div className="flex items-center overflow-hidden rounded-lg border border-slate-200 bg-white/95 shadow-sm">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.6, +(z + 0.25).toFixed(2)))}
              className="p-1.5 text-slate-700 hover:bg-slate-100"
              title="확대"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.25).toFixed(2)))}
              className="border-l border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
              title="축소"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="border-l border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
              title="뷰 초기화"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive SVG Canvas */}
        <svg
          viewBox="0 0 1000 700"
          className={`h-auto w-full select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <defs>
            <clipPath id="clip-north-inset">
              <rect x="586" y="92" width="388" height="249" rx="10" />
            </clipPath>
            <clipPath id="clip-phuquoc-inset">
              <rect x="586" y="394" width="143" height="265" rx="10" />
            </clipPath>
            <clipPath id="clip-south-inset">
              <rect x="743" y="394" width="231" height="265" rx="10" />
            </clipPath>
          </defs>
          <g
            transform={`translate(${pan.x}, ${pan.y}) translate(500, 350) scale(${zoom}) translate(-500, -350)`}
          >
            {/* Sea & Neighbor Labels */}
            <text x="380" y="18" fontSize="10" fill="#94A3B8" fontWeight="600">
              중국 (운남·광시)
            </text>
            <text x="235" y="290" fontSize="10" fill="#94A3B8" fontWeight="600">
              라오스 (Lào)
            </text>
            <text x="275" y="510" fontSize="10" fill="#94A3B8" fontWeight="600">
              캄보디아 (Campuchia)
            </text>
            <text x="458" y="185" fontSize="10.5" fill="#64748B" fontStyle="italic" fontWeight="600">
              통킹만 (Vịnh Bắc Bộ)
            </text>
            <text x="485" y="345" fontSize="11.5" fill="#0369A1" opacity="0.65" fontWeight="700">
              동해 · 남중국해
            </text>
            <text x="492" y="360" fontSize="9.5" fill="#0369A1" opacity="0.55">
              (Biển Đông)
            </text>
            <text x="195" y="618" fontSize="10" fill="#64748B" fontStyle="italic" fontWeight="600">
              태국만 (서해)
            </text>

            {/* Symbolic Offshore Archipelago Markers (Da Nang & Khanh Hoa jurisdiction note) */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectUnit('da_nang')}
              onMouseEnter={() => setHoveredId('da_nang')}
              onMouseLeave={() => setHoveredId(null)}
            >
              <circle cx="545" cy="295" r="2.2" fill="#0284C7" opacity="0.7" />
              <circle cx="552" cy="299" r="1.8" fill="#0284C7" opacity="0.7" />
              <circle cx="548" cy="303" r="1.6" fill="#0284C7" opacity="0.7" />
              <text x="530" y="315" fontSize="8" fill="#475569" fontWeight="600">
                호앙사(파라셀)
              </text>
            </g>
            <g
              className="cursor-pointer"
              onClick={() => onSelectUnit('khanh_hoa')}
              onMouseEnter={() => setHoveredId('khanh_hoa')}
              onMouseLeave={() => setHoveredId(null)}
            >
              <circle cx="546" cy="520" r="2.2" fill="#0284C7" opacity="0.7" />
              <circle cx="553" cy="525" r="1.8" fill="#0284C7" opacity="0.7" />
              <circle cx="543" cy="528" r="1.6" fill="#0284C7" opacity="0.7" />
              <text x="526" y="540" fontSize="8" fill="#475569" fontWeight="600">
                쯔엉사(스프래틀리)
              </text>
            </g>

            {/* 34 Mainland Merged Provinces & Centrally-Run Cities */}
            {ADMIN_UNITS.map((u) => {
              const d = REGION_PATHS[u.id];
              if (!d) return null;
              const isSelected = u.id === selectedUnitId;
              const isHovered = u.id === hoveredId;
              return (
                <path
                  key={u.id}
                  d={d}
                  fill={getFillColor(u)}
                  fillOpacity={getFillOpacity(u)}
                  stroke={isSelected ? '#0F172A' : isHovered ? '#1E293B' : '#FFFFFF'}
                  strokeWidth={isSelected ? 2.1 : isHovered ? 1.4 : 0.85}
                  className="cursor-pointer transition-opacity duration-150"
                  onMouseEnter={() => setHoveredId(u.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectUnit(u.id);
                  }}
                />
              );
            })}

            {/* Corridor Overlay Polylines when activeLens === 'corridors' */}
            {activeLens === 'corridors' &&
              CORRIDORS.map((c) => {
                const pts = c.waypoints
                  .map((coord) => projectCoord(coord).join(','))
                  .join(' ');
                return (
                  <g key={c.id} className="pointer-events-none">
                    <polyline
                      points={pts}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.85"
                    />
                    <polyline
                      points={pts}
                      fill="none"
                      stroke={c.color}
                      strokeWidth="2.4"
                      strokeDasharray={c.id === 'north_south_axis' ? 'none' : '5 3'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}

            {/* Mainland Capital/City Markers & Labels */}
            {ADMIN_UNITS.map((u) => {
              const shouldShow =
                showAllMarkers ||
                KEY_MARKER_UNIT_IDS.has(u.id) ||
                u.id === selectedUnitId ||
                (activeLens === 'reform2025' && u.isAdminCenterShifted);

              if (!shouldShow) return null;

              const [cx, cy] = projectCoord(u.coord);
              const centroid = REGION_CENTROIDS[u.id] ?? [cx, cy];
              const [ox, oy] = MAIN_LABEL_OFFSETS[u.id] ?? [0, -6];
              const isMunicipality = u.type.startsWith('중앙직할시');
              const isSelected = u.id === selectedUnitId;

              return (
                <g
                  key={`mk-${u.id}`}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectUnit(u.id);
                  }}
                  onMouseEnter={() => setHoveredId(u.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 4.6 : isMunicipality ? 3.8 : 2.8}
                    fill={
                      u.id === 'ha_noi'
                        ? '#DC2626'
                        : isMunicipality
                          ? '#F59E0B'
                          : u.isAdminCenterShifted && activeLens === 'reform2025'
                            ? '#EC4899'
                            : '#0F172A'
                    }
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                  <text
                    x={centroid[0] + ox}
                    y={centroid[1] + oy}
                    textAnchor="middle"
                    fontSize={isSelected ? 9.5 : isMunicipality ? 8.8 : 7.8}
                    fontWeight={isSelected || isMunicipality ? '800' : '700'}
                    fill="#0F172A"
                    paintOrder="stroke"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  >
                    {isMunicipality ? `★${u.shortNameKo}` : u.shortNameKo}
                  </text>
                </g>
              );
            })}

            {/*Selected Unit Secondary City Pins on Mainland*/}
            {UNIT_BY_ID[selectedUnitId]?.cities.map((city) => {
              const [px, py] = projectCoord(city.coord);
              const isCitySelected = city.id === selectedCityId;
              return (
                <g
                  key={`city-pin-${city.id}`}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectUnit(selectedUnitId, city.id);
                  }}
                >
                  <circle
                    cx={px}
                    cy={py}
                    r={isCitySelected ? 5.2 : 3.4}
                    fill={isCitySelected ? '#EF4444' : '#38BDF8'}
                    stroke="#0F172A"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}

            {/* ================= INSET 1: RED RIVER DELTA & CAPITAL REGION ================= */}
            <g>
              <rect
                x="585"
                y="66"
                width="390"
                height="276"
                rx="14"
                fill="#F8FAFC"
                fillOpacity="0.96"
                stroke="#CBD5E1"
                strokeWidth="1.3"
              />
              <g clipPath="url(#clip-north-inset)">
                {Object.entries(NORTH_INSET_PATHS).map(([id, d]) => {
                  const u = UNIT_BY_ID[id];
                  if (!u || !d) return null;
                  const isSelected = id === selectedUnitId;
                  const rawC = NORTH_INSET_CENTROIDS[id];
                  const c = rawC
                    ? [
                        Math.max(618, Math.min(945, rawC[0])),
                        Math.max(112, Math.min(328, rawC[1])),
                      ]
                    : null;
                  const [capX, capY] = projectNorthInset(u.coord);
                  return (
                    <g
                      key={`north-inset-${id}`}
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectUnit(id);
                      }}
                      onMouseEnter={() => setHoveredId(id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <path
                        d={d}
                        fill={getFillColor(u)}
                        fillOpacity={getFillOpacity(u)}
                        stroke={isSelected ? '#0F172A' : '#FFFFFF'}
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      <circle cx={capX} cy={capY} r="3.2" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.1" />
                      {c && (
                        <text
                          x={c[0]}
                          y={c[1]}
                          textAnchor="middle"
                          fontSize="9.2"
                          fontWeight="800"
                          fill="#0F172A"
                          paintOrder="stroke"
                          stroke="#FFFFFF"
                          strokeWidth="2.6"
                        >
                          {u.shortNameKo}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
              <rect x="585" y="66" width="390" height="26" rx="10" fill="#0F172A" />
              <text x="598" y="83" fontSize="10.2" fontWeight="800" fill="#FFFFFF">
                확대 ① 홍강 삼각주·하노이 수도권 (북부 첨단제조·역사 심장부)
              </text>
            </g>

            {/* ================= INSET 2: PHU QUOC SPECIAL ZONE (AN GIANG) ================= */}
            <g>
              <rect
                x="585"
                y="368"
                width="145"
                height="292"
                rx="14"
                fill="#ECFEFF"
                fillOpacity="0.94"
                stroke="#99F6E4"
                strokeWidth="1.3"
              />
              <g
                clipPath="url(#clip-phuquoc-inset)"
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectUnit('an_giang', 'phu_quoc_special_zone');
                }}
                onMouseEnter={() => setHoveredId('an_giang')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <path
                  d={PHU_QUOC_INSET_PATH}
                  fill={getFillColor(UNIT_BY_ID.an_giang)}
                  fillOpacity={getFillOpacity(UNIT_BY_ID.an_giang)}
                  stroke={selectedUnitId === 'an_giang' ? '#0F172A' : '#FFFFFF'}
                  strokeWidth={selectedUnitId === 'an_giang' ? 2.2 : 1.2}
                />
                {PHU_QUOC_INSET_CENTROID && (
                  <>
                    <circle
                      cx={PHU_QUOC_INSET_CENTROID[0]}
                      cy={PHU_QUOC_INSET_CENTROID[1]}
                      r="4"
                      fill="#EF4444"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                    />
                    <text
                      x={PHU_QUOC_INSET_CENTROID[0]}
                      y={PHU_QUOC_INSET_CENTROID[1] - 10}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="800"
                      fill="#0F172A"
                      paintOrder="stroke"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    >
                      푸꾸옥 특구
                    </text>
                  </>
                )}
                <text x="657" y="632" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F766E">
                  신 안장성 소속 도서특구
                </text>
                <text x="657" y="646" textAnchor="middle" fontSize="8" fill="#475569">
                  30일 무비자 · 2027 APEC
                </text>
              </g>
              <rect x="585" y="368" width="145" height="26" rx="10" fill="#0F766E" />
              <text x="595" y="385" fontSize="10" fontWeight="800" fill="#FFFFFF">
                확대 ② 푸꾸옥 특구
              </text>
            </g>

            {/* ================= INSET 3: HO CHI MINH MEGACITY & SOUTHEAST ================= */}
            <g>
              <rect
                x="742"
                y="368"
                width="233"
                height="292"
                rx="14"
                fill="#F8FAFC"
                fillOpacity="0.96"
                stroke="#CBD5E1"
                strokeWidth="1.3"
              />
              <g clipPath="url(#clip-south-inset)">
                {Object.entries(SOUTH_INSET_PATHS).map(([id, d]) => {
                  const u = UNIT_BY_ID[id];
                  if (!u || !d) return null;
                  const isSelected = id === selectedUnitId;
                  const rawC = SOUTH_INSET_CENTROIDS[id];
                  const c = rawC
                    ? [
                        Math.max(775, Math.min(940, rawC[0])),
                        Math.max(418, Math.min(625, rawC[1])),
                      ]
                    : null;
                  const [capX, capY] = projectSouthInset(u.coord);
                  return (
                    <g
                      key={`south-inset-${id}`}
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectUnit(id);
                      }}
                      onMouseEnter={() => setHoveredId(id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <path
                        d={d}
                        fill={getFillColor(u)}
                        fillOpacity={getFillOpacity(u)}
                        stroke={isSelected ? '#0F172A' : '#FFFFFF'}
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      <circle cx={capX} cy={capY} r="3.4" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.1" />
                      {c && (
                        <text
                          x={c[0]}
                          y={c[1]}
                          textAnchor="middle"
                          fontSize="9.2"
                          fontWeight="800"
                          fill="#0F172A"
                          paintOrder="stroke"
                          stroke="#FFFFFF"
                          strokeWidth="2.6"
                        >
                          {u.shortNameKo}
                        </text>
                      )}
                    </g>
                  );
                })}
                <text x="858" y="646" textAnchor="middle" fontSize="8" fill="#475569">
                  호찌민+빈즈엉+붕따우 · 롱타인 신공항
                </text>
              </g>
              <rect x="742" y="368" width="233" height="26" rx="10" fill="#4C1D95" />
              <text x="752" y="385" fontSize="9.8" fontWeight="800" fill="#FFFFFF">
                확대 ③ 호찌민 1,400만 메가시티권
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-slate-700">지도 범례:</span>
          {activeLensMeta.legendItems.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5 text-[11px] text-slate-600">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm border border-black/10"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </span>
          ))}
        </div>
        <div className="text-[11px] text-slate-400">
          드래그 이동 · 버튼 확대/축소 · 우측 인셋 클릭 연동
        </div>
      </div>
    </section>
  );
};
