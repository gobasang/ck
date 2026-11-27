export type CharacterId =
  | 'chiikawa'
  | 'hachiware'
  | 'usagi'
  | 'momonga'
  | 'kurimanju'
  | 'rakko'
  | 'shisa'
  | 'kani';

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

export const HERO_IMAGE_URL = '/images/히어로.png';
export const SITE_BACKGROUND_URL = '/images/배경.jpeg';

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

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'chiikawa',
    name: '치이카와',
    subName: '울보지만 씩씩한 주인공',
    birthday: '5월 1일',
    weapon: '핑크 사스마타',
    personality: '겁이 많고 눈물도 잦지만 소중한 친구를 지킬 땐 용기를 내는 다정한 성격',
    shortDesc: '말 대신 작은 외침과 표정으로 마음을 전하며, 제초 검정 5급 합격을 목표로 열심히 살아가요.',
    fullStory:
      "무차우마 요구르트 경품에 당첨돼 얻은 하얀 집에서 살아가는 '먼가 작고 귀여운 녀석'입니다. 작은 일에도 금세 눈물이 그렁그렁해지지만, 수차례 낙방에도 포기하지 않고 제초 5급에 도전할 만큼 심지가 단단해요.",
    accentColor: '#FF8FAB',
    surfaceTint: '#FFF4F7',
    imageUrl: '/images/치이카와.png',
    quotes: ['와아...!', '으아앙...!', '안 돼... 무서워!', '야호~!'],
  },
  {
    id: 'hachiware',
    name: '하치와레',
    subName: '말 잘하는 단짝 친구',
    birthday: '5월 1일',
    weapon: '파란 사스마타',
    personality: '긍정적이고 수다스러우며 친구의 감정을 가장 먼저 헤아리는 다정한 성격',
    shortDesc: '동굴 집에서 직접 요리를 해 먹으며, 늘 "어떻게든 되라!"를 외치는 낙천가예요.',
    fullStory:
      '치이카와·우사기와 달리 또박또박 말을 하며 친구들의 속마음을 이어 주는 소중한 단짝입니다. 제초 검정 5급에 먼저 합격해 치이카와에게 파란 리본을 선물하고 응원해 주며, 아끼는 카메라로 추억을 기록해요.',
    accentColor: '#7CC6FE',
    surfaceTint: '#F2F9FF',
    imageUrl: '/images/하치와레.png',
    quotes: ['어떻게든 되라~!', '이거... 굉장해!', '괜찮아, 우리 함께잖아!', '사진 찍자!'],
  },
  {
    id: 'usagi',
    name: '우사기',
    subName: '자유분방 에이스',
    birthday: '1월 22일',
    weapon: '양끝 폭죽 막대',
    personality: '어디로 튈지 모르는 천진난만함과 위기에서 빛나는 순발력을 지닌 괴짜',
    shortDesc: '특유의 우렁찬 기합과 함께 나타나며, 제초 검정 2급을 보유한 숨은 실력자예요.',
    fullStory:
      '말보다 기합 소리로 소통하며 맛있어 보이는 음식을 보면 거침없이 달려듭니다. 이미 제초 검정 3급을 넘어 2급까지 합격한 실력자이자, 위기의 토벌 현장에서 가장 빠르게 활로를 열어 주는 믿음직한 친구예요.',
    accentColor: '#FFD166',
    surfaceTint: '#FFFBEB',
    imageUrl: '/images/우사기.png',
    quotes: ['우라!', '야하!', '하아?!', '푸루루루!'],
  },
  {
    id: 'momonga',
    name: '모몽가',
    subName: '뻔뻔한 귀여움 어필러',
    birthday: '알 수 없음',
    weapon: '날다람쥐 활공',
    personality: '제멋대로에 욕심도 많지만, 미워할 수 없게 귀여운 척을 내세우는 마이웨이',
    shortDesc: '누구에게나 당당히 "귀여워해 줘!"를 외치며 맛있는 간식과 칭찬을 요구해요.',
    fullStory:
      '폭신한 꼬리와 큰 눈으로 시선을 단숨에 사로잡은 뒤, 당연하다는 듯 먹을 것을 뺏거나 칭찬을 조릅니다. 기묘한 과거와 달리 한없이 철없어 보이지만, 고서점 카니에게 게 집게 머리띠를 건넨 뒤 함께 일상을 보내요.',
    accentColor: '#C5B4E3',
    surfaceTint: '#F8F5FD',
    imageUrl: '/images/모몽가.png',
    quotes: ['귀여워해 줘!', '이거 내놔!', '똑바로 봐!', '칭찬해 줘!'],
  },
  {
    id: 'kurimanju',
    name: '쿠리만주',
    subName: '한 잔의 여유 미식가',
    birthday: '알 수 없음',
    weapon: '주류 자격증 & 안주',
    personality: '과묵하지만 맛있는 안주와 시원한 한 모금을 진심으로 즐길 줄 아는 어른스러운 선배',
    shortDesc: '주류 자격증을 따고 한 잔 마신 뒤 내뱉는 깊은 "하아~!"가 트레이드마크예요.',
    fullStory:
      '말수는 적지만 후배들에게 따뜻한 안주나 맛있는 간식을 툭 건네주는 다정한 면모가 있습니다. 술을 마시기 위해 자격증까지 취득했을 만큼 식사와 음료 조합에 진심인 진정한 미식가예요.',
    accentColor: '#D4A373',
    surfaceTint: '#FDF8F2',
    imageUrl: '/images/쿠리만쥬.png',
    quotes: ['하아~...', '크으~!', '자, 한 입 먹어.', '바로 이 맛이지.'],
  },
  {
    id: 'rakko',
    name: '랏코',
    subName: '최상위 토벌 랭커 선배',
    birthday: '알 수 없음',
    weapon: '단검과 랭커 망토',
    personality: '모두가 우러러보는 최강급 실력자이자 달콤한 디저트 앞에서는 무장해제되는 선배',
    shortDesc: '토벌 랭킹 최상위 실력자이지만, 킷사텐의 파르페와 푸딩 앞에서는 표정이 사르르 녹아요.',
    fullStory:
      '치이카와와 하치와레의 영웅이자 수많은 토벌꾼들의 동경 대상입니다. 멋진 차를 몰고 다니며 후배들에게 진심으로 노하우를 전수해 주고, 임무를 마친 뒤에는 달콤한 디저트로 피로를 풀어요.',
    accentColor: '#8FB996',
    surfaceTint: '#F4FAF5',
    imageUrl: '/images/랏코.png',
    quotes: ['토벌 시작이다!', '파르페가 최고야.', '단련을 게을리하지 마!', '좋아, 가자!'],
  },
  {
    id: 'shisa',
    name: '시사',
    subName: '로우 라멘집 슈퍼 알바',
    birthday: '알 수 없음',
    weapon: '슈퍼 알바 자격증',
    personality: '성실하고 예의 바르며 배움의 기쁨을 아는 씩씩하고 따뜻한 노력파',
    shortDesc: "난관인 슈퍼 알바 자격증을 따고 라멘집 '로우(郎)'에서 스승님을 모시며 일해요.",
    fullStory:
      '오키나와 사자상 시사를 닮은 귀여운 모습으로, 스승님이라 부르는 라멘 갑옷씨를 진심으로 존경합니다. 사타안다기와 산핀차를 좋아하며, 손님들에게 늘 밝고 공손한 인사를 건네는 성실한 알바생이에요.',
    accentColor: '#F4A261',
    surfaceTint: '#FFF6EE',
    imageUrl: '/images/시사.png',
    quotes: ['와사~!', '사타안다기~!', '열심히 일하겠습니다!', '스승님!'],
  },
  {
    id: 'kani',
    name: '카니',
    subName: '다정한 고서점 주인',
    birthday: '알 수 없음',
    weapon: '게 집게 머리띠',
    personality: '차분하고 상냥하며 제멋대로인 모몽가까지 묵묵히 챙겨 주는 배려 깊은 성격',
    shortDesc: '헌책방을 운영하며, 모몽가가 건네준 게 집게 머리띠를 소중히 쓰고 다니는 다정한 친구예요.',
    fullStory:
      '고서점을 꾸리며 책을 좋아하는 소소한 일상을 보냅니다. 모몽가에게 게 집게 머리띠를 선물받은 뒤부터 함께 어울리게 되었으며, 까탈스러운 모몽가의 요구에도 다정하게 웃으며 받아 주는 마음 넓은 친구예요.',
    accentColor: '#F28482',
    surfaceTint: '#FFF3F2',
    imageUrl: '/images/카니.png',
    quotes: ['카니 카니~', '재밌는 책 들어왔어요!', '같이 나눠 먹자!', '고마워!'],
  },
];

export const WORLDVIEW_GUIDES: WorldviewGuide[] = [
  {
    id: 'subjugation',
    label: '토벌',
    subtitle: '위험하지만 큰 보수를 받는 의뢰',
    description:
      '갑옷씨의 의뢰를 받아 마을 주변에 나타나는 말썽꾸러기 괴이를 사스마타나 각자의 무기로 물리치는 일입니다. 혼자서는 위험할 때도 많아 친구들과 협동해 맞서며, 도중에 너무 무서우면 포기할 수도 있지만 그만큼 보수는 줄어들어요.',
    highlightTip: '먼작귀 세계의 토벌은 마냥 가볍지 않아요. 방심하면 큰일 나지만, 친구와 마음을 맞추면 작은 힘도 빛을 발합니다.',
    tableTitle: '토벌 의뢰 유형과 특징',
    rows: [
      { grade: '소형 괴이 토벌', task: '작은 벌레·말썽꾸러기 물리치기', reward: '기본 보수', note: '입문자도 도전' },
      { grade: '협동 토벌', task: '친구와 사스마타 호흡 맞추기', reward: '쏠쏠한 보수', note: '치이카와·하치와레' },
      { grade: '고난도 토벌', task: '거대하고 기묘한 키메라 상대', reward: '고액 보수', note: '랏코 등 랭커 활약' },
    ],
  },
  {
    id: 'weeding',
    label: '제초 · 알바',
    subtitle: '차곡차곡 모으는 성실한 일상 노동',
    description:
      '전투가 무섭거나 위험을 피하고 싶을 때 선택할 수 있는 대표적인 생계 활동입니다. 들판의 잡초를 뽑거나 공장에서 스티커를 붙이며 차근차근 보수를 모으고, 제초 검정 자격증을 따면 같은 일을 해도 더 높은 수당을 받아요.',
    highlightTip: '치이카와가 5급 시험에서 아쉽게 떨어졌을 때도 하치와레와 우사기의 응원이 큰 힘이 되었으며, 우사기는 2급까지 합격한 실력자예요.',
    tableTitle: '제초 검정 등급과 일상 노동',
    rows: [
      { grade: '일반 제초·알바', task: '지정 구역 잡초 뽑기·스티커 붙이기', reward: '기본 수당', note: '자격증 없이 참여' },
      { grade: '제초 검정 5급', task: '초급 검정 합격 후 제초 구역 확장', reward: '수당 우대', note: '하치와레 합격·치이카와 도전' },
      { grade: '제초 검정 2급', task: '고난도 식생까지 능숙히 정리', reward: '높은 수당', note: '우사기 보유 등급' },
    ],
  },
  {
    id: 'ranking',
    label: '자격증 · 행복',
    subtitle: '자격과 노력이 이어지는 작은 기쁨',
    description:
      "토벌 랭킹에 이름을 올리거나 각종 자격증을 취득하면 할 수 있는 일과 즐거움이 늘어납니다. 술을 마시거나 특별한 아르바이트를 하기 위해서도 자격증이 필요할 만큼 현실적이지만, 라멘집 '로우(郎)' 한 그릇과 무차우마 경품 당첨 같은 소박한 행복이 늘 곁에 있어요.",
    highlightTip: '고된 하루 끝에 쿠리만주 선배처럼 시원하게 "하아~" 하고 들이켜는 한 모금이 최고의 보상입니다.',
    tableTitle: '먼작귀 세계의 자격과 명예',
    rows: [
      { grade: '슈퍼 알바 자격', task: '고난도 접객·매장 업무 수행', reward: '특별 매장 근무', note: '시사 보유 자격' },
      { grade: '주류·안주 자격', task: '자격 취득 후 당당한 한 잔', reward: '미식 라이프', note: '쿠리만주 애용' },
      { grade: '토벌 상위 랭커', task: '수많은 고위험 괴이 격파', reward: '랭커 망토·선망', note: '랏코 선배' },
    ],
  },
];
