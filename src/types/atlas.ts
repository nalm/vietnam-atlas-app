export type MacroRegionId =
  | 'northern_mountains'
  | 'red_river_delta'
  | 'north_central'
  | 'south_central_highlands'
  | 'southeast'
  | 'mekong_delta';

export type Lens =
  | 'none'
  | 'reform2025'
  | 'dynasty'
  | 'corridors'
  | 'heritage'
  | 'korea';

export type CorridorId =
  | 'north_south_axis'
  | 'northern_tech_fdi'
  | 'central_heritage_marine'
  | 'southern_megacity_port'
  | 'mekong_agri_waterway';

export type MergerStatus = 'unchanged' | 'merged_2' | 'merged_3';

export type UnitType = '중앙직할시 (Thành phố TW)' | '성 (Tỉnh)';

export type KoreanTieCategory =
  | '천년 교류·왕실'
  | '삼성·첨단산업'
  | '한인타운·경제'
  | '관광·항공·스포츠'
  | '현대사·외교';

export interface CityItem {
  id: string;
  nameKo: string;
  nameEn: string;
  nameVi?: string;
  role: 'capital_largest' | 'capital' | 'major';
  populationMan: number;
  populationText: string;
  coord: [number, number]; // [lng, lat]
  formerProvinceKo?: string;
  note: string;
  landmarks?: string[];
}

export interface HistoricalEventItem {
  era: string;
  title: string;
  detail: string;
}

export interface FamousPersonItem {
  name: string;
  nameVi: string;
  era: string;
  role: string;
  connectionType: string;
  description: string;
}

export interface KoreanHistoryItem {
  category: KoreanTieCategory;
  title: string;
  year: string;
  description: string;
}

export interface AdminUnitInfo {
  id: string;
  code: string;
  nameKo: string;
  shortNameKo: string;
  nameEn: string;
  nameVi: string;
  regionId: MacroRegionId;
  type: UnitType;
  mergerStatus: MergerStatus;
  formerUnitsKo: string[];
  formerUnitsVi: string[];
  isAdminCenterShifted: boolean;
  adminCenterNote: string;
  nicknameKo: string;
  slogan: string;
  capitalKo: string;
  capitalEn: string;
  capitalPopText: string;
  largestCityKo: string;
  largestCityEn: string;
  largestCityPopText: string;
  isCapitalLargest: boolean;
  highlightStory: string;
  coord: [number, number]; // [lng, lat] of administrative center
  populationMan: number;
  populationText: string;
  areaKm2: number;
  gdpPerCapitaUsd: number;
  hasUnesco: boolean;
  unescoSites?: string[];
  dynastyTag?: string;
  corridors: CorridorId[];
  cities: CityItem[];
  historicalRoleSummary: string;
  historicalEvents: HistoricalEventItem[];
  famousPeople: FamousPersonItem[];
  characteristicsSummary: string;
  keyIndustries: string[];
  landmarks: string[];
  nationalParksAndHeritage: string[];
  specialtyAndCulture: string[];
  koreanHistory: KoreanHistoryItem[];
}

export interface MacroRegionMeta {
  id: MacroRegionId;
  nameKo: string;
  nameVi: string;
  nameEn: string;
  color: string;
  badge: string;
  border: string;
  summary: string;
  keyTraits: string[];
}

export interface LensOption {
  id: Lens;
  label: string;
  shortDesc: string;
  guideTitle: string;
  guideDescription: string;
  badgeColor: string;
  legendItems: { color: string; label: string }[];
}

export interface CorridorInfo {
  id: CorridorId;
  nameKo: string;
  nameVi: string;
  color: string;
  summary: string;
  keyNodesKo: string[];
  waypoints: [number, number][]; // [lng, lat][] for SVG polyline overlay
}

export interface ReformComparisonRow {
  unitId: string;
  newNameKo: string;
  newNameVi: string;
  unitType: UnitType;
  regionId: MacroRegionId;
  mergerStatus: MergerStatus;
  formerUnitsKo: string[];
  adminCenterKo: string;
  isShifted: boolean;
  populationMan: number;
  areaKm2: number;
  keyReason: string;
}

export interface AdminTierLevel {
  tier: string;
  before2025: string;
  after2025: string;
  vietnameseTerms: string;
  description: string;
}

export interface DynastyCapitalEntry {
  eraPeriod: string;
  dynastyKo: string;
  dynastyVi: string;
  capitalNameKo: string;
  modernUnitId: string;
  modernLocationKo: string;
  significance: string;
}

export interface TriviaCardItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  relatedUnitIds: string[];
}

export interface ComparePreset {
  id: string;
  label: string;
  description: string;
  unitIds: [string, string, string];
}
