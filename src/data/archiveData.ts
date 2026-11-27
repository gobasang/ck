export type CharacterId = 'chiikawa' | 'hachiware' | 'usagi' | 'momonga' | 'kurimanju' | 'rakko';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  subName: string;
  birthday: string;
  weapon: string;
  personality: string;
  shortDesc: string;
  fullStory: string;
  accentColor: string;
  surfaceTint: string;
  imageUrl: string;
  quotes: string[];
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_storybook_trio_1795763335045.jpg';

export type WorldviewTabId = 'subjugation' | 'weeding' | 'ranking';

export interface WorldviewRow {
  grade: string;
  task: string;
  reward: string;
  note: string;
}

export interface WorldviewGuide {
  id: WorldviewTabId;
  label: string;
  subtitle: string;
  description: string;
  highlightTip: string;
  tableTitle: string;
  rows: WorldviewRow[];
}

export type GalleryCategory = 'scene' | 'goods';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  meta: string;
  toneBg: string;
}

export interface GuestbookEntry {
  id: string;
  nickname: string;
  favoriteCharacterId: CharacterId;
  message: string;
  createdAt: string;
}

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'chiikawa',
    name: '치이카와',
    subName: '작고 소중한 녀석',
    birthday: '5월 1일',
    weapon: '핑크 사스마타',
    personality: '겁이 많고 눈물도 많지만 친구를 지킬 땐 용기를 내는 다정한 성격',
    shortDesc: '말보다는 행동과 작은 외침으로 감정을 전하며 매일 열심히 살아가요.',
    fullStory:
      '항상 조금씩 두근거리며 긴장하지만, 맛있는 간식과 친구들이 함께라면 금세 미소를 짓는 작은 친구입니다. 제초 검정 5급에 합격하기 위해 틈틈이 공부하는 노력파이기도 해요.',
    accentColor: '#FF8FAB',
    surfaceTint: '#FFF4F7',
    imageUrl: '/src/assets/images/char_chiikawa_portrait_1795763334689.jpg',
    quotes: ['와아...!', '으아앙...!', '야다... 무서워!', '이얏호~!'],
  },
  {
    id: 'hachiware',
    name: '하치와레',
    subName: '다정한 파란 귀 친구',
    birthday: '5월 1일',
    weapon: '블루 사스마타',
    personality: '밝고 낙천적이며 친구들의 마음을 가장 먼저 헤아리는 수다쟁이',
    shortDesc: '동굴 집에서 살지만 직접 요리를 해 먹으며 소박한 하루를 즐겨요.',
    fullStory:
      '치이카와와 우사기의 말을 통역해 주듯 늘 곁에서 대화를 이끌어 주는 든든한 단짝입니다. 어려운 일이 생겨도 특유의 긍정적인 주문으로 용기를 북돋아 줘요.',
    accentColor: '#7CC6FE',
    surfaceTint: '#F2F9FF',
    imageUrl: '/src/assets/images/char_hachiware_portrait_1795763334821.jpg',
    quotes: ['어떻게든 돼라!', '이거... 굉장해!', '괜찮아, 우리 함께야!', '사진 찍자!'],
  },
  {
    id: 'usagi',
    name: '우사기',
    subName: '자유분방한 에너지왕',
    birthday: '1월 22일',
    weapon: '양끝 화약 막대',
    personality: '어디로 튈지 모르는 천진난만함과 뛰어난 전투 센스를 지닌 무드메이커',
    shortDesc: '특유의 우렁찬 함성과 함께 나타났다가 맛있는 음식을 보면 바로 돌진해요.',
    fullStory:
      '말은 적지만 가장 위기의 순간에 번뜩이는 순발력으로 친구들을 구해 주는 의외의 에이스입니다. 이미 제초 검정 3급을 보유한 숨은 실력자예요.',
    accentColor: '#FFD166',
    surfaceTint: '#FFFBEB',
    imageUrl: '/src/assets/images/char_usagi_portrait_1795763336709.jpg',
    quotes: ['우라!', '야하!', '하아?!', '푸루루루!'],
  },
  {
    id: 'momonga',
    name: '모몽가',
    subName: '귀여움 어필 대장',
    birthday: '알 수 없음',
    weapon: '날다람쥐 활공',
    personality: '제멋대로이고 뻔뻔하지만 미워할 수 없는 애교와 먹성을 지닌 캐릭터',
    shortDesc: '항상 주변 친구들에게 귀여워해 달라며 떼를 쓰고 맛있는 걸 탐내요.',
    fullStory:
      '포동포동한 꼬리와 큰 눈으로 시선을 사로잡으며, 언제나 당당하게 맛있는 간식과 칭찬을 요구합니다. 가끔 엉뚱한 행동으로 주변을 당황시키지만 묘하게 중독적인 매력이 있어요.',
    accentColor: '#C5B4E3',
    surfaceTint: '#F8F5FD',
    imageUrl: '/src/assets/images/char_momonga_portrait_1795763336414.jpg',
    quotes: ['귀여워해 줘!', '이거 내놔!', '보여줘 봐!', '칭찬해 줘!'],
  },
  {
    id: 'kurimanju',
    name: '쿠리만주',
    subName: '안주 감별 미식가',
    birthday: '알 수 없음',
    weapon: '한 모금 뒤의 감탄',
    personality: '말수가 적고 과묵하지만 누구보다 맛있는 식사와 휴식을 즐길 줄 아는 선배',
    shortDesc: '자격증을 따고 한 잔 마신 뒤 내뱉는 깊은 감탄사가 트레이드마크예요.',
    fullStory:
      '가끔 후배들에게 맛있는 간식이나 따끈한 안주를 툭 건네주는 듬직한 어른스러운 매력을 지녔습니다. 요리와 음료 조합에 진심인 진정한 미식가예요.',
    accentColor: '#D4A373',
    surfaceTint: '#FDF8F2',
    imageUrl: '/src/assets/images/char_kurimanju_portrait_1795763337117.jpg',
    quotes: ['하아~...', '크으~!', '한 입 먹어봐.', '딱 좋군.'],
  },
  {
    id: 'rakko',
    name: '랏코',
    subName: '동경받는 랭커 선배',
    birthday: '알 수 없음',
    weapon: '전용 단검과 망토',
    personality: '토벌 랭킹 최상위권의 실력자이자 단것을 좋아하는 반전 매력의 영웅',
    shortDesc: '강인한 실력과 달리 파르페나 푸딩 앞에서는 얼굴이 사르르 녹아요.',
    fullStory:
      '치이카와와 하치와레가 동경하는 최고의 토벌 랭커입니다. 위험한 현장에서도 침착하게 동료들을 이끌지만, 임무가 끝나면 디저트 카페에서 달콤한 휴식을 즐깁니다.',
    accentColor: '#8FB996',
    surfaceTint: '#F4FAF5',
    imageUrl: '/src/assets/images/char_rakko_portrait_1795763337016.jpg',
    quotes: ['토벌이닷!', '달콤한 게 최고야.', '포기하지 마라!', '단련이 답이다.'],
  },
];

export const WORLDVIEW_GUIDES: WorldviewGuide[] = [
  {
    id: 'subjugation',
    label: '토벌',
    subtitle: '작지만 용감한 일상 임무',
    description:
      '마을 주변에 나타나는 말썽꾸러기 괴수들을 사스마타나 각자의 무기로 물리치는 일입니다. 혼자서 맞서기 버거울 땐 친구들과 힘을 합쳐 협동 토벌에 나서며, 성공하면 짭짤한 보수와 함께 큰 성취감을 얻어요.',
    highlightTip: '난이도가 높은 토벌일수록 보수가 크지만, 무리하지 않고 호흡을 맞추는 것이 가장 중요해요.',
    tableTitle: '토벌 임무 등급 및 보수 안내',
    rows: [
      { grade: '초급 임무', task: '작은 딱정벌레·말썽쟁이 퇴치', reward: '500 보수', note: '입문자 추천' },
      { grade: '중급 임무', task: '무리 지은 숲속 괴수 토벌', reward: '2,400 보수', note: '2~3인 협동' },
      { grade: '상급 임무', task: '거대 키메라 수색 및 토벌', reward: '8,500 보수', note: '랭커 선배 동행 권장' },
    ],
  },
  {
    id: 'weeding',
    label: '제초',
    subtitle: '차곡차곡 쌓는 성실함의 기록',
    description:
      '들판과 언덕에 자라난 잡초를 정성껏 뽑아 정리하는 노동입니다. 전투에 익숙하지 않은 작은 친구들도 안전하게 보수를 벌 수 있는 소중한 일과이며, 제초 검정 자격증을 취득하면 같은 넓이를 정리해도 더 높은 보수를 받을 수 있어요.',
    highlightTip: '운이 좋으면 뿌리 깊은 행운의 풀이나 달콤한 싹을 발견해 보너스를 받기도 해요.',
    tableTitle: '제초 검정 자격증별 혜택',
    rows: [
      { grade: '자격 미보유', task: '기본 구역 잡초 뽑기', reward: '기본 단가 100%', note: '누구나 참여 가능' },
      { grade: '제초 검정 5급', task: '일반 초원 및 언덕 구역', reward: '수당 +20% 가산', note: '치이카와·하치와레 목표' },
      { grade: '제초 검정 3급', task: '특수 식생·고난도 구역', reward: '수당 +50% 가산', note: '우사기 보유 자격' },
    ],
  },
  {
    id: 'ranking',
    label: '랭킹',
    subtitle: '노력과 실력을 비추는 작은 별표',
    description:
      '토벌 실적과 제초 검정, 각종 자격 취득을 종합해 마을 게시판에 기록되는 명예 지표입니다. 랭킹 상위권에 오르면 모두의 선망을 받는 스타가 되지만, 순위보다 중요한 건 오늘 하루를 친구들과 무사히 보냈다는 사실이에요.',
    highlightTip: '가끔 예상치 못한 행운의 추첨이나 라멘집 우대권이 주어지는 특별한 날도 찾아옵니다.',
    tableTitle: '마을 생활 자격 및 명예 등급',
    rows: [
      { grade: '새싹 랭커', task: '첫 토벌 또는 첫 제초 완수', reward: '기념 스탬프', note: '성실한 출발' },
      { grade: '단짝 모험가', task: '협동 토벌 10회 이상 성공', reward: '간식 교환권', note: '팀워크 보너스' },
      { grade: '상위 토벌 랭커', task: '고위험 임무 연속 완수', reward: '전용 망토·우선 의뢰', note: '랏코 선배 등급' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'scene-meadow',
    category: 'scene',
    categoryLabel: '애니 명장면',
    title: '햇살 가득 클로버 들판 제초',
    subtitle: '함께 풀을 뽑으며 웃던 오후',
    description: '파란 하늘 아래서 나란히 앉아 오늘 할 일을 차근차근 해내는 평화로운 한 장면이에요.',
    imageUrl: '/src/assets/images/scene_meadow_weeding_1795762641998.jpg',
    meta: '제초 일상 · 명장면 아카이브',
    toneBg: '#FFF4F7',
  },
  {
    id: 'scene-ramen',
    category: 'scene',
    categoryLabel: '애니 명장면',
    title: '주문 성공! 따뜻한 로우 라멘',
    subtitle: '용기 내어 주문한 한 그릇의 행복',
    description: '긴장하던 주문 연습 끝에 김이 모락모락 피어오르는 진한 국물 라멘을 함께 맛보는 순간입니다.',
    imageUrl: '/src/assets/images/scene_ramen_feast_1795762642504.jpg',
    meta: '라멘집 에피소드 · 명장면 아카이브',
    toneBg: '#FFFBEB',
  },
  {
    id: 'scene-picnic',
    category: 'scene',
    categoryLabel: '애니 명장면',
    title: '파자마 파티와 별빛 밤소풍',
    subtitle: '포근한 잠옷 차림으로 올려다본 밤하늘',
    description: '은은한 등불과 별빛 아래 둘러앉아 내일의 모험을 속삭이던 동화 같은 밤이에요.',
    imageUrl: '/src/assets/images/scene_night_picnic_1795762643465.jpg',
    meta: '파자마 에피소드 · 명장면 아카이브',
    toneBg: '#F4F1FA',
  },
  {
    id: 'goods-plush',
    category: 'goods',
    categoryLabel: '공식 굿즈',
    title: '복슬복슬 삼총사 미니 키링',
    subtitle: '가방에 달고 다니는 작은 보물',
    description: '크림 화이트, 스카이 블루, 버터 옐로우 세 가지 톤이 부드럽게 어우러진 손바닥 크기 인형 키링입니다.',
    imageUrl: '/src/assets/images/goods_plush_trio_1795762644161.jpg',
    meta: '봉제 키링 · 위시리스트 인기',
    toneBg: '#FFF4F7',
  },
  {
    id: 'goods-stationery',
    category: 'goods',
    categoryLabel: '공식 굿즈',
    title: '파스텔 다이어리 스티커 & 문구 세트',
    subtitle: '하루의 기록을 꾸며주는 문구 콜렉션',
    description: '도톰한 다이어리와 마스킹 테이프, 아크릴 키링까지 책상 위를 포근하게 채워 주는 세트예요.',
    imageUrl: '/src/assets/images/goods_stationery_set_1795762643656.jpg',
    meta: '문구 콜렉션 · 데스크 소품',
    toneBg: '#F2F9FF',
  },
  {
    id: 'goods-mug',
    category: 'goods',
    categoryLabel: '공식 굿즈',
    title: '귀 달린 도자기 카페 머그컵',
    subtitle: '따뜻한 우유 한 잔이 어울리는 컵',
    description: '파스텔 핑크 포인트와 동그란 귀 모양 뚜껑이 매력적인 홈카페용 도자기 머그입니다.',
    imageUrl: '/src/assets/images/goods_ceramic_mug_1795762644350.jpg',
    meta: '리빙 굿즈 · 홈카페 시리즈',
    toneBg: '#FDF8F2',
  },
];

export const INITIAL_GUESTBOOK_ENTRIES: GuestbookEntry[] = [
  {
    id: 'seed-1',
    nickname: '포근한구름',
    favoriteCharacterId: 'hachiware',
    message: '힘든 날마다 하치와레의 "어떻게든 돼라!" 한마디가 정말 큰 위로가 돼요.',
    createdAt: '2026-11-25 14:20',
  },
  {
    id: 'seed-2',
    nickname: '우사기만세',
    favoriteCharacterId: 'usagi',
    message: '우라! 야하! 들을 때마다 기운이 솟아요. 자유로운 우사기 최고!',
    createdAt: '2026-11-26 09:45',
  },
  {
    id: 'seed-3',
    nickname: '말랑치이',
    favoriteCharacterId: 'chiikawa',
    message: '제초 5급 꼭 합격하길 항상 응원하고 있어! 치이카와 파이팅!',
    createdAt: '2026-11-26 18:10',
  },
];
