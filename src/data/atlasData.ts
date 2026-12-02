import type { AdminUnitInfo, ReformComparisonRow } from '../types/atlas';
import { UNITS_NORTH } from './unitsNorth';
import { UNITS_CENTRAL } from './unitsCentral';
import { UNITS_SOUTH } from './unitsSouth';
import {
  ADMIN_TIER_LEVELS,
  COMPARE_PRESETS,
  CORRIDORS,
  DYNASTY_CAPITALS,
  LENS_OPTIONS,
  MACRO_REGION_ORDER,
  MACRO_REGIONS,
  TRIVIA_CARDS,
} from './countryConfig';
import {
  NORTH_INSET_CENTROIDS,
  NORTH_INSET_PATHS,
  PHU_QUOC_INSET_CENTROID,
  PHU_QUOC_INSET_PATH,
  REGION_CENTROIDS,
  REGION_PATHS,
  SOUTH_INSET_CENTROIDS,
  SOUTH_INSET_PATHS,
  projectCoord,
  projectNorthInset,
  projectSouthInset,
} from './vietnamMapPaths';

export const ADMIN_UNITS: AdminUnitInfo[] = [
  ...UNITS_NORTH,
  ...UNITS_CENTRAL,
  ...UNITS_SOUTH,
];

export const UNIT_BY_ID: Record<string, AdminUnitInfo> = Object.fromEntries(
  ADMIN_UNITS.map((u) => [u.id, u])
);

function buildRankMap(
  list: AdminUnitInfo[],
  getter: (u: AdminUnitInfo) => number
): Record<string, number> {
  const sorted = [...list].sort((a, b) => getter(b) - getter(a));
  const map: Record<string, number> = {};
  sorted.forEach((u, idx) => {
    map[u.id] = idx + 1;
  });
  return map;
}

export const POPULATION_RANK: Record<string, number> = buildRankMap(
  ADMIN_UNITS,
  (u) => u.populationMan
);

export const AREA_RANK: Record<string, number> = buildRankMap(
  ADMIN_UNITS,
  (u) => u.areaKm2
);

export const GDP_RANK: Record<string, number> = buildRankMap(
  ADMIN_UNITS,
  (u) => u.gdpPerCapitaUsd
);

export const REFORM_COMPARISON_ROWS: ReformComparisonRow[] = ADMIN_UNITS.map((u) => ({
  unitId: u.id,
  newNameKo: u.nameKo,
  newNameVi: u.nameVi,
  unitType: u.type,
  regionId: u.regionId,
  mergerStatus: u.mergerStatus,
  formerUnitsKo: u.formerUnitsKo,
  adminCenterKo: u.capitalKo,
  isShifted: u.isAdminCenterShifted,
  populationMan: u.populationMan,
  areaKm2: u.areaKm2,
  keyReason: u.adminCenterNote,
}));

export const TOTAL_POPULATION_MAN = ADMIN_UNITS.reduce((acc, u) => acc + u.populationMan, 0);
export const TOTAL_AREA_KM2 = Math.round(ADMIN_UNITS.reduce((acc, u) => acc + u.areaKm2, 0));

export {
  ADMIN_TIER_LEVELS,
  COMPARE_PRESETS,
  CORRIDORS,
  DYNASTY_CAPITALS,
  LENS_OPTIONS,
  MACRO_REGION_ORDER,
  MACRO_REGIONS,
  TRIVIA_CARDS,
  REGION_PATHS,
  REGION_CENTROIDS,
  NORTH_INSET_PATHS,
  NORTH_INSET_CENTROIDS,
  SOUTH_INSET_PATHS,
  SOUTH_INSET_CENTROIDS,
  PHU_QUOC_INSET_PATH,
  PHU_QUOC_INSET_CENTROID,
  projectCoord,
  projectNorthInset,
  projectSouthInset,
};
