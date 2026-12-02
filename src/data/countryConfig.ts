import type {
  AdminTierLevel,
  ComparePreset,
  CorridorInfo,
  DynastyCapitalEntry,
  LensOption,
  MacroRegionId,
  MacroRegionMeta,
  TriviaCardItem,
} from '../types/atlas';

export const MACRO_REGION_ORDER: MacroRegionId[] = [
  'red_river_delta',
  'northern_mountains',
  'north_central',
  'south_central_highlands',
  'southeast',
  'mekong_delta',
];

export const MACRO_REGIONS: Record<MacroRegionId, MacroRegionMeta> = {
  red_river_delta: {
    id: 'red_river_delta',
    nameKo: '홍강 삼각주·수도권',
    nameVi: 'Đồng bằng sông Hồng',
    nameEn: 'Red River Delta',
    color: '#DC2626',
    badge: 'bg-red-100 text-red-800',
    border: 'border-red-300',
    summary:
      '천년 수도 하노이와 관문 항구 하이퐁, 세계유산 하롱베이(꽝닌)·짱안(닌빈), 그리고 삼성·LG 등 글로벌 전자 제조 벨트(박닌·흥옌·하이퐁)가 집결한 베트남 정치·문화·첨단산업의 심장부입니다.',
    keyTraits: [
      '2대 중앙직할시(하노이·하이퐁) + 4개 핵심 성(박닌·꽝닌·흥옌·닌빈)',
      '대월(Đại Việt) 천년 문명 발상지(탕롱·호아르)와 최고 인구 밀집 지대',
      '한국 전자·부품 FDI(삼성 박닌, LG 하이퐁)와 북부 심수항 물류 허브',
    ],
  },
  northern_mountains: {
    id: 'northern_mountains',
    nameKo: '북부 산악·중부내륙권',
    nameVi: 'Trung du và Miền núi phía Bắc',
    nameEn: 'Northern Midlands & Mountains',
    color: '#059669',
    badge: 'bg-emerald-100 text-emerald-800',
    border: 'border-emerald-300',
    summary:
      '인도차이나 최고봉 판시판(3,143m·라오까이)과 동반 카르스트 고원(뚜옌꽝/하장), 훙왕 시조 사당(푸토), 디엔비엔푸 전적지를 품은 국경 산악·소수민족 문화·첨단 제조 내륙 확장 권역입니다.',
    keyTraits: [
      '중국·라오스 접경 전략 요충지(랑선·까오방·라오까이·디엔비엔·라이쩌우)',
      '사파·하장 루프·반족 폭포 등 고산 계단식 논과 다민족 전통 문화',
      '타이응우옌(삼성 스마트폰 기지)·푸토(빈푹 산업공단 통합) 내륙 산업축',
    ],
  },
  north_central: {
    id: 'north_central',
    nameKo: '북중부권',
    nameVi: 'Bắc Trung Bộ',
    nameEn: 'North Central Coast',
    color: '#D97706',
    badge: 'bg-amber-100 text-amber-800',
    border: 'border-amber-300',
    summary:
      '쯔엉선 산맥과 동해 사이의 좁고 긴 회랑으로, 호 왕조 성채(타인호아)·호찌민 생가(응에안)·퐁냐케방 동굴과 17도선 분단 현장(꽝찌)·응우옌 황실 고도 후에 직할시가 이어지는 역사의 척추입니다.',
    keyTraits: [
      '2025년 중앙직할시로 승격된 황실 고도 후에(Huế) + 4개 성',
      '응에안·타인호아 등 베트남 역대 제왕·독립운동가·지도자 최대 배출지',
      '꽝빈+꽝찌 통합으로 탄생한 세계 최대 동굴군(선둥·퐁냐)과 평화 기행 벨트',
    ],
  },
  south_central_highlands: {
    id: 'south_central_highlands',
    nameKo: '남중부·중부고원 통합권',
    nameVi: 'Nam Trung Bộ & Tây Nguyên',
    nameEn: 'South Central Coast & Highlands',
    color: '#0284C7',
    badge: 'bg-sky-100 text-sky-800',
    border: 'border-sky-300',
    summary:
      '2025년 행정 대개편의 최대 하이라이트 권역입니다. 기존 내륙 중부고원 4개 성(꼰뚬·자라이·닥락·닥농)이 모두 남중부 해안 성들과 동서 통합되면서, 세계 2위 커피 산지 고원과 다낭·호이안·냐짱·무이네의 에메랄드빛 바다가 하나의 행정 단위로 연결되었습니다.',
    keyTraits: [
      '다낭+꽝남 통합 직할시(다낭·호이안·미선 유산 일체화) + 5개 산-바다 복합 대성',
      '부온마투옷·달랏 현무암 적토 커피 벨트와 해양 리조트·심수항의 직결',
      '참파 왕국 유적, 고원 징(Gong) 문화와 한국인이 가장 사랑하는 휴양 벨트',
    ],
  },
  southeast: {
    id: 'southeast',
    nameKo: '동남부·호찌민 메가시티권',
    nameVi: 'Đông Nam Bộ',
    nameEn: 'Southeast Megacity Region',
    color: '#7C3AED',
    badge: 'bg-violet-100 text-violet-800',
    border: 'border-violet-300',
    summary:
      '기존 6개 성·시가 3개 초대형 단위로 압축된 베트남 최대 경제 엔진입니다. 호찌민시가 빈즈엉(산업공단)·바리어붕따우(까이멥 심수항·해양석유)를 품어 인구 약 1,400만의 초거대 항만·산업·금융 메가시티로 도약했고, 동나이는 롱타인 신국제공항의 허브가 되었습니다.',
    keyTraits: [
      '호찌민 메가시티(인구 약 1,400만) + 동나이(롱타인 신공항) + 떠이닌(롱안 통합)',
      '베트남 전체 GDP·수출·세수의 핵심 비중을 차지하는 남부 제조·물류 삼각축',
      '푸미흥 한인타운과 수천 개 한국 제조·유통·금융 법인이 밀집한 비즈니스 거점',
    ],
  },
  mekong_delta: {
    id: 'mekong_delta',
    nameKo: '메콩 삼각주권',
    nameVi: 'Đồng bằng sông Cửu Long',
    nameEn: 'Mekong River Delta',
    color: '#0D9488',
    badge: 'bg-teal-100 text-teal-800',
    border: 'border-teal-300',
    summary:
      '아홉 마리 용의 강(Cửu Long)이라 불리는 메콩강 하류의 비옥한 충적 평야이자 세계적인 쌀·열대과일·새우 수출 창고입니다. 2025 개편으로 13개 성·시가 껀터 직할시와 안장(푸꾸옥 포함)·동탑·빈롱·까마우 5대 광역 단위로 재편되었습니다.',
    keyTraits: [
      '서남부 거점 껀터 중앙직할시 + 푸꾸옥 특구를 품은 안장성 등 4개 성',
      '수상시장·운하 수운 네트워크와 베트남 쌀 수출의 90%를 담당하는 곡창',
      '무비자 국제 휴양섬 푸꾸옥(Phú Quốc)과 최남단 닷무이(까마우) 해양 생태계',
    ],
  },
};

export const LENS_OPTIONS: LensOption[] = [
  {
    id: 'none',
    label: '6대 권역 기본',
    shortDesc: '2025 개편 기준 6대 지리·경제 권역',
    guideTitle: '6대 권역으로 읽는 2025 신(新) 베트남 34개 성·중앙직할시',
    guideDescription:
      '북부 산악에서 홍강 삼각주, 중부 해안·고원 통합 벨트, 동남부 메가시티, 메콩 삼각주까지 남북 1,650km S자 국토의 6대 권역 색상을 한눈에 살펴봅니다.',
    badgeColor: 'bg-slate-900 text-white shadow-sm',
    legendItems: [
      { color: '#DC2626', label: '홍강 삼각주·수도권 (6)' },
      { color: '#059669', label: '북부 산악·내륙 (9)' },
      { color: '#D97706', label: '북중부권 (5)' },
      { color: '#0284C7', label: '남중부·중부고원 (6)' },
      { color: '#7C3AED', label: '동남부 메가시티 (3)' },
      { color: '#0D9488', label: '메콩 삼각주 (5)' },
    ],
  },
  {
    id: 'reform2025',
    label: '2025 행정 대개편',
    shortDesc: '63→34 통폐합 유형 및 성도 이동',
    guideTitle: '2025년 7월 행정구역 대개편(결의 202/2025/QH15): 63개 → 34개 재편 해부',
    guideDescription:
      '단독 유지된 11개 성·시, 2개 통합 17곳, 3개 통합 6곳을 색상으로 구분하고, 통합 과정에서 이름과 행정중심지(성도)가 분리된 7개 핵심 사례(박닌→박장, 자라이→꾸이년, 안장→락자 등)를 조명합니다.',
    badgeColor: 'bg-indigo-600 text-white shadow-sm',
    legendItems: [
      { color: '#7C3AED', label: '3개 구 성·시 대통합 (6곳: 호찌민·닌빈·푸토·람동·빈롱·껀터)' },
      { color: '#2563EB', label: '2개 구 성·시 통합 (17곳: 다낭·하이퐁·박닌·안장 등)' },
      { color: '#10B981', label: '단독 경계 유지 (11곳: 하노이·후에·꽝닌·응에안 등)' },
    ],
  },
  {
    id: 'dynasty',
    label: '왕조·남진·현대사',
    shortDesc: '고도 호아르·탕롱·후에, 참파, 분단·통일',
    guideTitle: '천년 왕조 수도와 남진(Nam Tiến), 항전·통일 현대사 거점',
    guideDescription:
      '호아르(닌빈)·탕롱(하노이)·푸쑤언(후에) 황실 고도부터 참파·오크에오 고대 해양문명, 디엔비엔푸 승전과 17도선 꽝찌, 1975년 사이공 통일까지 베트남 역사의 결정적 현장을 표시합니다.',
    badgeColor: 'bg-amber-600 text-white shadow-sm',
    legendItems: [
      { color: '#B45309', label: '역대 왕조 수도·시조 성지 (하노이·닌빈·후에·푸토·타인호아)' },
      { color: '#0284C7', label: '참파·고대 해양왕국 유산 축 (다낭·자라이·카인호아·안장)' },
      { color: '#DC2626', label: '항불·베트남전·통일 현대사 핵심 전적 (디엔비엔·꽝찌·호찌민·까오방)' },
    ],
  },
  {
    id: 'corridors',
    label: '남북 교통·FDI 산업축',
    shortDesc: '고속철도·삼성 북부벨트·남부 항만축',
    guideTitle: '남북 고속철도 축과 북부 전자 FDI · 남부 메가시티 산업·물류 회랑',
    guideDescription:
      '하노이~호찌민 1,541km 남북 대동맥을 축으로 북부 하이테크 전자 클러스터(박닌·타이응우옌·하이퐁), 중부 해양·관광 벨트, 남부 까이멥 심수항·롱타인 신공항 메가 회랑을 경로선과 함께 시각화합니다.',
    badgeColor: 'bg-sky-600 text-white shadow-sm',
    legendItems: [
      { color: '#2563EB', label: '북부 글로벌 전자·반도체·항만 벨트' },
      { color: '#7C3AED', label: '남부 호찌민·동나이 공항·심수항 메가벨트' },
      { color: '#0891B2', label: '중부 해양관광·친환경 에너지·고원 물류축' },
      { color: '#059669', label: '메콩 식량·수산물 가공·수운 수출축' },
    ],
  },
  {
    id: 'heritage',
    label: '유네스코·커피·미식',
    shortDesc: '세계유산 8선·고원 커피·쌀국수 미식',
    guideTitle: '유네스코 세계유산 8대 거점과 커피·지역 미식 헤리티지',
    guideDescription:
      '하롱베이·짱안·퐁냐케방·후에·호이안·미선 등 유네스코 등재 성·시와 세계 2위 커피 강국의 심장(닥락 부온마투옷·람동 달랏), 북·중·남 쌀국수(퍼·분보후에·후띠에우) 본고장을 안내합니다.',
    badgeColor: 'bg-emerald-600 text-white shadow-sm',
    legendItems: [
      { color: '#047857', label: '유네스코 세계문화·자연유산 보유 성·직할시' },
      { color: '#92400E', label: '중부고원 스페셜티·로부스타 커피 핵심 산지' },
      { color: '#6EE7B7', label: '대표 해양 국립공원·지역 미식 거점' },
    ],
  },
  {
    id: 'korea',
    label: '한-베트남 인연',
    shortDesc: '화산 이씨·삼성·한인타운·다낭·푸꾸옥',
    guideTitle: '800년 화산 이씨부터 삼성·LG 산업벨트, K-타운과 관광 허브까지',
    guideDescription:
      '리 왕조 왕손 이용상(화산 이씨) 유적지 박닌부터 한국 최대 대외 제조 거점(박닌·타이응우옌·하이퐁·호찌민·동나이), 미딩·푸미흥 한인타운, 한국인 최애 여행지(다낭·냐짱·푸꾸옥·달랏)를 깊이 있게 조명합니다.',
    badgeColor: 'bg-rose-600 text-white shadow-sm',
    legendItems: [
      { color: '#E11D48', label: '초고밀도 한-베 교류 거점 (핵심 공단·한인타운·직항 관광·왕실 유적)' },
      { color: '#FB7185', label: '주요 한국 기업 진출·역사·문화 교류 성·시' },
      { color: '#F1F5F9', label: '일반 교류 지역' },
    ],
  },
];

export const CORRIDORS: CorridorInfo[] = [
  {
    id: 'north_south_axis',
    nameKo: '남북 대동맥 회랑 (1번 국도 · 남북 고속철도)',
    nameVi: 'Hành lang Kinh tế Bắc – Nam',
    color: '#DC2626',
    summary:
      '하노이에서 닌빈·타인호아·빈·후에·다낭·꾸이년·냐짱을 거쳐 호찌민까지 1,541km를 시속 350km급 남북 고속철도(추진)와 남북 고속도로(CT.01)로 잇는 국가 척추 회랑입니다.',
    keyNodesKo: ['하노이', '닌빈', '타인호아', '빈(응에안)', '후에', '다낭', '꾸이년', '냐짱', '호찌민'],
    waypoints: [
      [105.85, 21.03],
      [105.97, 20.25],
      [105.78, 19.81],
      [105.68, 18.68],
      [106.62, 17.47],
      [107.59, 16.46],
      [108.21, 16.05],
      [108.8, 15.12],
      [109.22, 13.78],
      [109.19, 12.24],
      [108.1, 10.93],
      [106.7, 10.78],
    ],
  },
  {
    id: 'northern_tech_fdi',
    nameKo: '북부 하이테크 전자·항만 회랑 (하노이–박닌–타이응우옌–하이퐁–꽝닌)',
    nameVi: 'Vành đai Công nghiệp Công nghệ cao & Cảng biển Phía Bắc',
    color: '#2563EB',
    summary:
      '삼성전자(박닌·타이응우옌), LG(하이퐁), 글로벌 반도체·배터리 생태계와 락후옌 심수항(하이퐁)·중국 접경 물류(랑선·꽝닌)를 하나로 묶는 동아시아 핵심 첨단 제조 벨트입니다.',
    keyNodesKo: ['타이응우옌', '하노이', '박닌·박장', '흥옌', '하이퐁', '하롱(꽝닌)'],
    waypoints: [
      [105.84, 21.59],
      [105.85, 21.03],
      [106.07, 21.19],
      [106.68, 20.84],
      [107.08, 20.95],
    ],
  },
  {
    id: 'central_heritage_marine',
    nameKo: '중부 고원-해양 직결 회랑 (플레이쿠–꾸이년 / 부온마투옷–냐짱 / 달랏–판티엣)',
    nameVi: 'Hành lang Kết nối Tây Nguyên – Duyên hải miền Trung',
    color: '#0891B2',
    summary:
      '2025년 행정 통합의 지리적 핵심으로, 고원 커피·광물·신재생에너지 지대와 남중부 심수항·국제공항 휴양지를 동서 고속도로로 직결합니다.',
    keyNodesKo: ['다낭·호이안', '꾸이년·플레이쿠', '부온마투옷·뚜이호아', '냐짱', '달랏·판티엣'],
    waypoints: [
      [108.0, 13.98],
      [109.22, 13.78],
      [109.19, 12.24],
      [108.05, 12.67],
      [108.44, 11.94],
      [108.1, 10.93],
    ],
  },
  {
    id: 'southern_megacity_port',
    nameKo: '남부 메가시티·공항·심수항 회랑 (떠이닌–호찌민–빈즈엉–동나이–붕따우)',
    nameVi: 'Tứ giác Động lực Đông Nam Bộ',
    color: '#7C3AED',
    summary:
      '호찌민 금융·테크 중심지, 구 빈즈엉·동나이 대규모 공단, 롱타인 신국제공항, 까이멥-티바이 대형 컨테이너 심수항을 잇는 베트남 최대 수출·소비 회랑입니다.',
    keyNodesKo: ['떤안(떠이닌)', '호찌민', '투저우못', '비엔호아·롱타인(동나이)', '까이멥·붕따우'],
    waypoints: [
      [106.41, 10.54],
      [106.7, 10.78],
      [106.65, 10.98],
      [106.82, 10.95],
      [107.08, 10.35],
    ],
  },
  {
    id: 'mekong_agri_waterway',
    nameKo: '메콩 삼각주 수운·식량 수출 회랑 (미토–빈롱–껀터–락자–까마우)',
    nameVi: 'Hành lang Kinh tế Đồng bằng sông Cửu Long',
    color: '#059669',
    summary:
      '호찌민에서 껀터·까마우·락자(푸꾸옥 관문)로 뻗는 고속도로망과 메콩강 수운을 결합해 쌀·열대과일·수산물 가공 수출과 해양 관광을 견인합니다.',
    keyNodesKo: ['미토(동탑)', '빈롱', '껀터', '락자·푸꾸옥(안장)', '까마우'],
    waypoints: [
      [106.36, 10.36],
      [105.97, 10.25],
      [105.78, 10.03],
      [105.08, 10.01],
      [105.15, 9.18],
    ],
  },
];

export const ADMIN_TIER_LEVELS: AdminTierLevel[] = [
  {
    tier: '제1계층 (광역 지방정부)',
    before2025: '63개 성·중앙직할시 (58성 + 5직할시 → 2025.1 후에 승격으로 57성 + 6직할시)',
    after2025: '34개 성·중앙직할시 (28개 성 + 6대 중앙직할시)',
    vietnameseTerms: 'Tỉnh (성) · Thành phố trực thuộc Trung ương (중앙직할시)',
    description:
      '2025년 7월 1일 발효된 국회 결의 제202/2025/QH15호에 따라 소규모 성들을 광역 경제권(특히 고원+해안, 대도시+산업·항만 배후지)으로 대통합했습니다. 6대 중앙직할시는 하노이·호찌민·하이퐁·다낭·껀터·후에입니다.',
  },
  {
    tier: '중간계층 (현·군·성직할시) — 전면 폐지!',
    before2025: '약 700여 개 군(Quận)·현(Huyện)·시사(Thị xã)·성직할시(Thành phố thuộc tỉnh)',
    after2025: '폐지 (중간 행정단계 완전 삭제 → 2단계 지방정부 전환)',
    vietnameseTerms: 'Bỏ cấp Huyện (Quận / Huyện / Thị xã 폐지)',
    description:
      '행정 결재 단계를 줄이고 예산을 인프라·복지에 집중하기 위해 중간 단계인 군·현·성직할시를 전면 해체했습니다. 예를 들어 호찌민시 옛 "1군(Quận 1)"이나 카인호아성 "냐짱시" 같은 중간 행정청 대신 성·직할시가 기초 단위를 직접 관할합니다.',
  },
  {
    tier: '제2계층 (기초 지방정부 · 도서 특구)',
    before2025: '10,035개 사(Xã)·프엉(Phường)·티쩐(Thị trấn)',
    after2025: '3,321개 사(Xã)·프엉(Phường)·특구(Đặc khu)',
    vietnameseTerms: 'Phường (동) · Xã (면/사) · Đặc khu (도서 특별행정구역)',
    description:
      '1만 개가 넘던 기초 읍·면·동을 약 1/3 수준인 3,321개로 대형화하고, 역사·상징 지명(예: 호찌민 "프엉 사이공", 하노이 "프엉 호안끼엠")을 되살렸습니다. 푸꾸옥(안장성)·꼰다오(호찌민시)·번돈(꽝닌성)·박롱비(하이퐁시) 등 전략 도서는 "특구(Đặc khu)"로 편제되었습니다.',
  },
];

export const DYNASTY_CAPITALS: DynastyCapitalEntry[] = [
  {
    eraPeriod: '기원전 7세기 ~ 기원전 179년',
    dynastyKo: '문랑(반랑) · 어우락 고대왕국',
    dynastyVi: 'Văn Lang · Âu Lạc',
    capitalNameKo: '퐁쩌우(Phong Châu) → 꼬로아성(Cổ Loa)',
    modernUnitId: 'phu_tho',
    modernLocationKo: '푸토성 비엣찌(훙왕 사당) · 하노이 동안(꼬로아 토성)',
    significance:
      '베트남 민족 시조 훙왕(Hùng Vương) 18대의 발상지이자 안즈엉왕의 나선형 삼중 토성 꼬로아가 세워진 청동기 동선(Đông Sơn) 문명의 뿌리입니다.',
  },
  {
    eraPeriod: '968년 ~ 1009년',
    dynastyKo: '딘(Đinh) 왕조 · 전 레(Tiền Lê) 왕조',
    dynastyVi: 'Nhà Đinh · Nhà Tiền Lê (Đại Cồ Việt)',
    capitalNameKo: '호아르 (Hoa Lư · 華閭)',
    modernUnitId: 'ninh_binh',
    modernLocationKo: '닌빈성 호아르 (짱안 석회암 카르스트 천연 요새)',
    significance:
      '천년 북속기를 끝내고 국호 "다이꼬비엣(大瞿越)"을 선포한 독립 통일왕조의 첫 수도로, 기암절벽과 강을 자연 성벽으로 삼았습니다.',
  },
  {
    eraPeriod: '1010년 ~ 1789년',
    dynastyKo: '리(Lý) · 쩐(Trần) · 후 레(Hậu Lê) 왕조',
    dynastyVi: 'Nhà Lý · Nhà Trần · Nhà Hậu Lê (Đại Việt)',
    capitalNameKo: '탕롱 (Thăng Long · 昇龍, 오늘날 하노이)',
    modernUnitId: 'ha_noi',
    modernLocationKo: '하노이 중앙직할시 탕롱 황성 일대 (고향 뿌리: 박닌·타인호아)',
    significance:
      '1010년 리 태조(이공온)의 천도 조서 이후 대월(大越)의 천년 수도로 자리 잡았으며, 몽골(원) 3차 침입 격퇴와 유교 문치 문화가 꽃핀 중심지입니다.',
  },
  {
    eraPeriod: '2세기 ~ 17세기',
    dynastyKo: '참파(Champa) 해양 연맹왕국',
    dynastyVi: 'Vương quốc Chăm Pa',
    capitalNameKo: '인드라푸라 · 미선 · 비자야(도반) · 판두랑가',
    modernUnitId: 'da_nang',
    modernLocationKo: '다낭(꽝남 미선) · 자라이(꾸이년) · 카인호아(냐짱·판랑)',
    significance:
      '중남부 해안을 따라 인도계 힌두·해양교역 문명을 꽃피웠으며, 붉은 벽돌 탑 사원(미선·포나가르·포클롱가라이) 유산을 남겼습니다.',
  },
  {
    eraPeriod: '1397년 ~ 1407년',
    dynastyKo: '호(Hồ) 왕조',
    dynastyVi: 'Nhà Hồ (Đại Ngu)',
    capitalNameKo: '떠이도 (Tây Đô · 西都)',
    modernUnitId: 'thanh_hoa',
    modernLocationKo: '타인호아성 빈록 거대 석조 성채 (유네스코 세계유산)',
    significance:
      '거대한 화강암 블록을 정교하게 쌓아 올린 동남아 유일무이의 석조 왕성으로, 지폐 발행·과거제 개혁 등 혁신 정책이 시도된 무대입니다.',
  },
  {
    eraPeriod: '1778년 ~ 1802년 / 1802년 ~ 1945년',
    dynastyKo: '떠이선(Tây Sơn) 왕조 · 응우옌(Nguyễn) 왕조',
    dynastyVi: 'Nhà Tây Sơn · Nhà Nguyễn (Việt Nam / Đại Nam)',
    capitalNameKo: '꾸이년 → 푸쑤언 (Phú Xuân, 오늘날 후에)',
    modernUnitId: 'hue',
    modernLocationKo: '후에 중앙직할시 (응우옌 황성·황릉군)',
    significance:
      '북부 홍강에서 남부 메콩 삼각주까지 오늘날의 S자 국토를 최초 통일하고 국호 "비엣남(Việt Nam)"을 확립한 마지막 황실 수도입니다.',
  },
  {
    eraPeriod: '1945년 ~ 현재 (1975 남북 통일)',
    dynastyKo: '베트남 현대 공화국 (분단 극복과 도이머이)',
    dynastyVi: 'Nước Cộng hòa Xã hội chủ nghĩa Việt Nam',
    capitalNameKo: '수도 하노이 · 남부 경제수도 호찌민(구 사이공)',
    modernUnitId: 'ho_chi_minh',
    modernLocationKo: '하노이(바딘 광장) · 꽝찌(17도선) · 호찌민(통일궁)',
    significance:
      '1945년 독립선언, 1954년 디엔비엔푸 승전, 1975년 통일, 1986년 도이머이(Đổi Mới) 개혁개방에 이어 2025년 34개 광역 체제 대전환으로 이어집니다.',
  },
];

export const TRIVIA_CARDS: TriviaCardItem[] = [
  {
    id: 'highlands_to_sea',
    badge: '2025 개편 핵심',
    title: '왜 내륙 중부고원 4개 성이 모두 바다와 합쳐졌을까?',
    summary:
      '기존 중부고원(Tây Nguyên) 성들은 커피·후추·보크사이트의 보고였지만 항구가 없어 물류비가 높았습니다. 2025 개편으로 꽝응아이+꼰뚬, 자라이+빈딘(꾸이년항), 닥락+푸옌(뚜이호아), 람동+닥농+빈투언(판티엣)이 동서 통합되어 모두 "고원+항구" 복합 대성이 되었습니다.',
    relatedUnitIds: ['gia_lai', 'dak_lak', 'lam_dong', 'quang_ngai'],
  },
  {
    id: 'shifted_capitals',
    badge: '지명 & 성도 퀴즈',
    title: '성(省) 이름과 행정중심지(성도)가 다른 7곳의 비밀',
    summary:
      '역사·브랜드 가치가 큰 성 이름을 유지하되, 교통·확장성이 뛰어난 이웃 성의 도시에 통합 청사를 둔 곳들이 있습니다: 박닌성(성도 박장), 라오까이성(성도 옌바이), 꽝찌성(성도 동허이), 자라이성(성도 꾸이년), 떠이닌성(성도 떤안), 동탑성(성도 미토), 안장성(성도 락자)!',
    relatedUnitIds: ['bac_ninh', 'lao_cai', 'quang_tri', 'gia_lai', 'an_giang'],
  },
  {
    id: 'saigon_ward_megacity',
    badge: '도시 상식',
    title: '인구 1,400만 호찌민 메가시티와 "프엉 사이공"의 공식 부활',
    summary:
      '호찌민시가 산업수도 빈즈엉과 항만·석유 거점 바리어붕따우(꼰다오 포함)를 흡수해 동남아 유수의 메가시티로 재탄생했습니다. 동시에 군(Quận) 제도가 폐지되면서 옛 1군 도심에 역사 지명인 "프엉 사이공(Phường Sài Gòn)"이 공식 행정동 이름으로 되살아났습니다.',
    relatedUnitIds: ['ho_chi_minh', 'dong_nai'],
  },
  {
    id: 'danang_quangnam',
    badge: '한국인 최애 여행지',
    title: '다낭·호이안·미선 유적이 이제 전부 "다낭시" 한 곳!',
    summary:
      '과거 다낭 직할시와 호이안·미선 유적의 꽝남성은 별개 행정구역이었으나, 2025년 통합으로 면적이 약 9배 커진 거대 다낭 중앙직할시가 되었습니다. 미케비치·바나힐·호이안 구시가지·미선 유적·쭈라이 자동차특구가 하나의 직할시에 속합니다.',
    relatedUnitIds: ['da_nang', 'hue'],
  },
  {
    id: 'ly_family_800_years',
    badge: '한-베 800년 인연',
    title: '베트남 리(Lý) 왕조 왕손과 한국 화산 이씨의 귀향',
    summary:
      '1226년 고려 황해도 옹진·경북 봉화에 정착해 몽골군 격퇴에 공을 세운 리 왕조 왕자 이용상(화산 이씨 시조)의 뿌리가 박닌성 딘방(Đình Bảng) 도 사원(Đền Đô)에 있습니다. 오늘날 같은 박닌 땅에서 삼성전자가 한-베 경제 협력의 상징이 된 역사적 우연이 깊습니다.',
    relatedUnitIds: ['bac_ninh', 'ha_noi'],
  },
  {
    id: 'phu_quoc_an_giang',
    badge: '섬 & 특구 상식',
    title: '푸꾸옥은 이제 끼엔장성이 아니라 "안장성 푸꾸옥 특구"!',
    summary:
      '끼엔장성과 안장성이 "안장성(성도 락자)"으로 통합되고 현·시 단계가 폐지되면서, 옛 푸꾸옥시는 성 직속 도서 특별행정구역인 "푸꾸옥 특구(Đặc khu Phú Quốc)"로 승격되어 2027 APEC 정상회의 개최지로 집중 육성되고 있습니다.',
    relatedUnitIds: ['an_giang', 'ca_mau'],
  },
];

export const COMPARE_PRESETS: ComparePreset[] = [
  {
    id: 'three_megacities',
    label: '북·중·남 3대 거점 직할시',
    description: '수도 하노이 vs 통합 다낭 vs 1,400만 호찌민 메가시티',
    unitIds: ['ha_noi', 'da_nang', 'ho_chi_minh'],
  },
  {
    id: 'korean_fdi_belt',
    label: '한국 첨단 제조 3대 심장',
    description: '삼성 박닌 vs 삼성 타이응우옌 vs LG·항만 하이퐁',
    unitIds: ['bac_ninh', 'thai_nguyen', 'hai_phong'],
  },
  {
    id: 'korean_tourism_top3',
    label: '한국인 인기 휴양 빅3',
    description: '다낭·호이안 vs 카인호아(냐짱) vs 안장(푸꾸옥)',
    unitIds: ['da_nang', 'khanh_hoa', 'an_giang'],
  },
  {
    id: 'highland_sea_mergers',
    label: '2025 고원+바다 통합 대성',
    description: '람동(달랏+무이네) vs 닥락(부온마투옷+푸옌) vs 자라이(플레이쿠+꾸이년)',
    unitIds: ['lam_dong', 'dak_lak', 'gia_lai'],
  },
  {
    id: 'ancient_capitals',
    label: '천년 왕조 3대 고도',
    description: '호아르(닌빈) vs 탕롱(하노이) vs 푸쑤언(후에)',
    unitIds: ['ninh_binh', 'ha_noi', 'hue'],
  },
];
