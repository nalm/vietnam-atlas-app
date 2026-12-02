import fs from 'fs';
import path from 'path';
import { topology } from 'topojson-server';
import { merge } from 'topojson-client';

const MERGER_MAP = {
  ha_noi: ['Hà Nội'],
  hai_phong: ['Hải Phòng', 'Hải Dương'],
  quang_ninh: ['Quảng Ninh'],
  bac_ninh: ['Bắc Ninh', 'Bắc Giang'],
  hung_yen: ['Hưng Yên', 'Thái Bình'],
  ninh_binh: ['Ninh Bình', 'Hà Nam', 'Nam Định'],
  phu_tho: ['Phú Thọ', 'Vĩnh Phúc', 'Hòa Bình'],
  thai_nguyen: ['Thái Nguyên', 'Bắc Kạn'],
  tuyen_quang: ['Tuyên Quang', 'Hà Giang'],
  lao_cai: ['Lào Cai', 'Yên Bái'],
  cao_bang: ['Cao Bằng'],
  lang_son: ['Lạng Sơn'],
  son_la: ['Sơn La'],
  dien_bien: ['Điện Biên'],
  lai_chau: ['Lai Châu'],
  thanh_hoa: ['Thanh Hóa'],
  nghe_an: ['Nghệ An'],
  ha_tinh: ['Hà Tĩnh'],
  quang_tri: ['Quảng Trị', 'Quảng Bình'],
  hue: ['Thừa Thiên Huế'],
  da_nang: ['Đà Nẵng', 'Quảng Nam'],
  quang_ngai: ['Quảng Ngãi', 'Kon Tum'],
  gia_lai: ['Gia Lai', 'Bình Định'],
  dak_lak: ['Đắk Lắk', 'Phú Yên'],
  khanh_hoa: ['Khánh Hòa', 'Ninh Thuận'],
  lam_dong: ['Lâm Đồng', 'Đắk Nông', 'Bình Thuận'],
  ho_chi_minh: ['Ho Chi Minh', 'Bình Dương', 'Bà Rịa–Vũng Tàu', 'Côn Đảo'],
  dong_nai: ['Đồng Nai', 'Bình Phước'],
  tay_ninh: ['Tây Ninh', 'Long An'],
  can_tho: ['Cần Thơ', 'Hậu Giang', 'Sóc Trăng'],
  dong_thap: ['Đồng Tháp', 'Tiền Giang'],
  vinh_long: ['Vĩnh Long', 'Bến Tre', 'Trà Vinh'],
  an_giang: ['An Giang', 'Kiên Giang'],
  ca_mau: ['Cà Mau', 'Bạc Liêu'],
};

function round1(n) {
  return Math.round(n * 10) / 10;
}

// Strip distant Paracel/Spratly tiny islets (> 109.75E) from mainland polygon rings
function filterMainlandRings(geom) {
  if (!geom) return null;
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  const kept = [];
  for (const poly of polys) {
    const outer = poly[0];
    if (!outer || outer.length === 0) continue;
    let maxLng = -Infinity;
    for (const [lng] of outer) {
      if (lng > maxLng) maxLng = lng;
    }
    if (maxLng <= 109.75) {
      kept.push(poly);
    }
  }
  return { type: 'MultiPolygon', coordinates: kept };
}

function makeProjector({ minLng, maxLng, minLat, maxLat, boxX, boxY, boxW, boxH, pad = 10 }) {
  const midLatRad = (((minLat + maxLat) / 2) * Math.PI) / 180;
  const cosLat = Math.cos(midLatRad);
  const spanX = (maxLng - minLng) * cosLat;
  const spanY = maxLat - minLat;
  const availW = boxW - pad * 2;
  const availH = boxH - pad * 2;
  const scale = Math.min(availW / spanX, availH / spanY);
  const offsetX = boxX + (boxW - spanX * scale) / 2;
  const offsetY = boxY + (boxH - spanY * scale) / 2;

  const fn = ([lng, lat]) => {
    const x = offsetX + (lng - minLng) * cosLat * scale;
    const y = offsetY + (maxLat - lat) * scale;
    return [round1(x), round1(y)];
  };
  return { fn, offsetX, offsetY, minLng, maxLat, cosLat, scale };
}

function geomToSvg(geom, projectFn, minDist = 0.9, clipBounds = null) {
  if (!geom) return { d: '', centroid: null };
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  const dParts = [];
  let bestArea = -1;
  let bestCentroid = null;

  for (const poly of polys) {
    if (clipBounds) {
      let intersects = false;
      for (const [lng, lat] of poly[0]) {
        if (
          lng >= clipBounds.minLng &&
          lng <= clipBounds.maxLng &&
          lat >= clipBounds.minLat &&
          lat <= clipBounds.maxLat
        ) {
          intersects = true;
          break;
        }
      }
      if (!intersects) continue;
    }

    for (let rIdx = 0; rIdx < poly.length; rIdx++) {
      const ring = poly[rIdx];
      const pts = [];
      let lastX = null;
      let lastY = null;
      for (const coord of ring) {
        const [px, py] = projectFn(coord);
        if (lastX === null || Math.hypot(px - lastX, py - lastY) >= minDist) {
          pts.push([px, py]);
          lastX = px;
          lastY = py;
        }
      }
      if (pts.length < 3) continue;
      const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join('') + 'Z';
      dParts.push(d);

      if (rIdx === 0) {
        let bx0 = Infinity,
          bx1 = -Infinity,
          by0 = Infinity,
          by1 = -Infinity;
        let sumX = 0,
          sumY = 0;
        for (const [px, py] of pts) {
          if (px < bx0) bx0 = px;
          if (px > bx1) bx1 = px;
          if (py < by0) by0 = py;
          if (py > by1) by1 = py;
          sumX += px;
          sumY += py;
        }
        const area = (bx1 - bx0) * (by1 - by0);
        if (area > bestArea) {
          bestArea = area;
          bestCentroid = [
            round1((sumX / pts.length) * 0.55 + ((bx0 + bx1) / 2) * 0.45),
            round1((sumY / pts.length) * 0.55 + ((by0 + by1) / 2) * 0.45),
          ];
        }
      }
    }
  }
  return { d: dParts.join(' '), centroid: bestCentroid };
}

const rawPath = 'D:/DevData/.gemini/antigravity/scratch/vietnam-atlas-app/scripts/vnm_adm1.geojson';
const rawGeo = JSON.parse(fs.readFileSync(rawPath, 'utf8'));

// Normalize shapeName
for (const f of rawGeo.features) {
  f.properties.cleanName = String(f.properties.shapeName || '').trim();
}

// Verify all 64 features are mapped
const usedNames = new Set();
for (const list of Object.values(MERGER_MAP)) {
  for (const nm of list) usedNames.add(nm);
}
for (const f of rawGeo.features) {
  if (!usedNames.has(f.properties.cleanName)) {
    throw new Error(`Unmapped feature in GeoJSON: "${f.properties.cleanName}"`);
  }
}

// Build topology with high quantization so shared borders dissolve cleanly
const topo = topology({ provinces: rawGeo }, 1e6);
const topoGeoms = topo.objects.provinces.geometries;

const mergedGeoms = {};
for (const [unitId, oldNames] of Object.entries(MERGER_MAP)) {
  const matching = topoGeoms.filter((g) => oldNames.includes(g.properties.cleanName));
  if (matching.length === 0) {
    throw new Error(`No geometries matched for ${unitId}`);
  }
  const merged = merge(topo, matching);
  mergedGeoms[unitId] = filterMainlandRings(merged);
}

// Main Vietnam projection placed cleanly at x: 225..555, y: 20..680 inside 1000x700 SVG
const mainProj = makeProjector({
  minLng: 102.1,
  maxLng: 109.6,
  minLat: 8.35,
  maxLat: 23.45,
  boxX: 225,
  boxY: 18,
  boxW: 340,
  boxH: 664,
  pad: 12,
});

// Inset 1: Red River Delta & Capital Region (top-right box x: 585..975, y: 58..342)
const northBounds = { minLng: 105.12, maxLng: 107.75, minLat: 19.85, maxLat: 21.65 };
const northProj = makeProjector({
  ...northBounds,
  boxX: 585,
  boxY: 58,
  boxW: 390,
  boxH: 284,
  pad: 14,
});
const NORTH_INSET_IDS = [
  'ha_noi',
  'bac_ninh',
  'hung_yen',
  'hai_phong',
  'quang_ninh',
  'ninh_binh',
  'phu_tho',
  'thai_nguyen',
];

// Inset 2: Ho Chi Minh Megacity & Southeast (bottom-right right-half x: 742..975, y: 368..660)
const southBounds = { minLng: 105.95, maxLng: 107.75, minLat: 10.15, maxLat: 11.95 };
const southProj = makeProjector({
  ...southBounds,
  boxX: 742,
  boxY: 368,
  boxW: 233,
  boxH: 292,
  pad: 12,
});
const SOUTH_INSET_IDS = ['ho_chi_minh', 'dong_nai', 'tay_ninh'];

// Inset 3: Phu Quoc & An Giang West Sea Islands (bottom-right left-half x: 585..730, y: 368..660)
const phuQuocBounds = { minLng: 103.8, maxLng: 104.18, minLat: 9.88, maxLat: 10.48 };
const phuQuocProj = makeProjector({
  ...phuQuocBounds,
  boxX: 585,
  boxY: 368,
  boxW: 145,
  boxH: 292,
  pad: 14,
});

const regionPaths = {};
const regionCentroids = {};
for (const [id, geom] of Object.entries(mergedGeoms)) {
  const { d, centroid } = geomToSvg(geom, mainProj.fn, 0.8);
  regionPaths[id] = d;
  regionCentroids[id] = centroid;
}

const northInsetPaths = {};
const northInsetCentroids = {};
for (const id of NORTH_INSET_IDS) {
  const { d, centroid } = geomToSvg(mergedGeoms[id], northProj.fn, 0.6, northBounds);
  northInsetPaths[id] = d;
  northInsetCentroids[id] = centroid;
}

const southInsetPaths = {};
const southInsetCentroids = {};
for (const id of SOUTH_INSET_IDS) {
  const { d, centroid } = geomToSvg(mergedGeoms[id], southProj.fn, 0.6, southBounds);
  southInsetPaths[id] = d;
  southInsetCentroids[id] = centroid;
}

const { d: phuQuocPath, centroid: phuQuocCentroid } = geomToSvg(
  mergedGeoms.an_giang,
  phuQuocProj.fn,
  0.5,
  phuQuocBounds
);

const outFile = 'D:/DevData/.gemini/antigravity/scratch/vietnam-atlas-app/src/data/vietnamMapPaths.ts';
fs.mkdirSync(path.dirname(outFile), { recursive: true });

const content = `// Auto-generated 2025 Reform Vietnam 34 Provinces & Centrally-Run Cities Static SVG Paths
// Merged topologically from 63 former provinces (Resolution No. 202/2025/QH15)

export const REGION_PATHS: Record<string, string> = ${JSON.stringify(regionPaths, null, 2)};

export const REGION_CENTROIDS: Record<string, [number, number]> = ${JSON.stringify(regionCentroids, null, 2)};

export const NORTH_INSET_PATHS: Record<string, string> = ${JSON.stringify(northInsetPaths, null, 2)};

export const NORTH_INSET_CENTROIDS: Record<string, [number, number]> = ${JSON.stringify(northInsetCentroids, null, 2)};

export const SOUTH_INSET_PATHS: Record<string, string> = ${JSON.stringify(southInsetPaths, null, 2)};

export const SOUTH_INSET_CENTROIDS: Record<string, [number, number]> = ${JSON.stringify(southInsetCentroids, null, 2)};

export const PHU_QUOC_INSET_PATH: string = ${JSON.stringify(phuQuocPath)};

export const PHU_QUOC_INSET_CENTROID: [number, number] = ${JSON.stringify(phuQuocCentroid)};

export function projectCoord([lng, lat]: [number, number]): [number, number] {
  const x = ${mainProj.offsetX.toFixed(2)} + (lng - ${mainProj.minLng}) * ${mainProj.cosLat.toFixed(6)} * ${mainProj.scale.toFixed(4)};
  const y = ${mainProj.offsetY.toFixed(2)} + (${mainProj.maxLat} - lat) * ${mainProj.scale.toFixed(4)};
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

export function projectNorthInset([lng, lat]: [number, number]): [number, number] {
  const x = ${northProj.offsetX.toFixed(2)} + (lng - ${northProj.minLng}) * ${northProj.cosLat.toFixed(6)} * ${northProj.scale.toFixed(4)};
  const y = ${northProj.offsetY.toFixed(2)} + (${northProj.maxLat} - lat) * ${northProj.scale.toFixed(4)};
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

export function projectSouthInset([lng, lat]: [number, number]): [number, number] {
  const x = ${southProj.offsetX.toFixed(2)} + (lng - ${southProj.minLng}) * ${southProj.cosLat.toFixed(6)} * ${southProj.scale.toFixed(4)};
  const y = ${southProj.offsetY.toFixed(2)} + (${southProj.maxLat} - lat) * ${southProj.scale.toFixed(4)};
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}
`;

fs.writeFileSync(outFile, content, 'utf8');
console.log('Generated 34 merged regions ->', outFile, 'Size KB:', Math.round(content.length / 1024));
console.log('Empty paths check:', Object.entries(regionPaths).filter(([, d]) => !d));
console.log('Phu Quoc inset path length:', phuQuocPath.length);
