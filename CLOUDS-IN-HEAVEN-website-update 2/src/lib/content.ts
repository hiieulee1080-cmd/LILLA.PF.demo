export type Locale = "vi" | "en" | "ko";

export const brand = {
  name: "CLOUDS IN HEAVEN",
  descriptor: "Independent Fragrance Project",
  stage: "In Development · 2027",
  launchYear: "2030",
  email: "hello@cloudsinheaven.example", // Replace before public deployment.
  tagline: {
    vi: "Một miền trời dành cho những điều còn ở lại.",
    en: "A softer place between sky and memory.",
    ko: "하늘과 기억 사이의 부드러운 곳.",
  },
  introduction: {
    vi: "Một hành trình hương thơm tìm lại những khoảnh khắc khó gọi tên — nơi thiên nhiên, chất liệu và ký ức lặng lẽ gặp nhau.",
    en: "An independent fragrance journey through nature, materials and the quiet rooms of memory.",
    ko: "자연과 재료, 기억의 조용한 공간을 따라가는 독립 향수 프로젝트입니다.",
  },
};

export type Fragrance = {
  number: string;
  slug: string;
  name: string;
  family: string;
  accent: string;
  visual: string;
  direction: string;
  concept: string;
  character: string[];
  mood: string;
  wearing: string;
  story: string;
  comparison: Record<string, number>;
  comparisonWords: Record<string, string>;
  status: string;
};

export const fragrances: Fragrance[] = [
  {
    number: "01",
    slug: "veil-of-winter-blossom",
    name: "VEIL OF WINTER BLOSSOM",
    family: "Floral · Powdery · Clean",
    accent: "#d8c8b9",
    visual: "blossom",
    direction: "Soft floral, powdery, clean and intimate.",
    concept: "Một làn hoa mỏng khẽ chạm vào da, như ánh sáng đầu ngày vừa tìm được đường qua rèm cửa.",
    character: ["Mềm mại", "Phấn mịn", "Thanh sạch", "Hoa dịu nhẹ"],
    mood: "Yên tĩnh và gần da, như ánh sáng mỏng trôi qua căn phòng khi thành phố còn chưa thức giấc.",
    wearing: "Những khoảnh khắc cần cảm giác chỉn chu nhẹ nhàng: ngày làm việc, một buổi gặp gỡ thân mật hoặc khoảng thời gian riêng.",
    story: "VEIL OF WINTER BLOSSOM là một khoảng lặng phủ lên da. Hoa trắng và sắc phấn mịn đi qua nhau thật khẽ, để lại cảm giác sạch, mềm và thân mật — không ngọt đậm, không phô bày, chỉ vừa đủ để người ở gần nhận ra.",
    comparison: { freshness: 3, sweetness: 2, floral: 5, woody: 1, warmth: 2, powdery: 5 },
    comparisonWords: { freshness: "Dịu mát", sweetness: "Rất nhẹ", floral: "Nổi bật", woody: "Rất thấp", warmth: "Mềm", powdery: "Rõ nét" },
    status: "Prototype · Đang đánh giá",
  },
  {
    number: "02",
    slug: "quiet-masculinity",
    name: "QUIET MASCULINITY",
    family: "Woody · Aromatic · Fresh",
    accent: "#334438",
    visual: "forest",
    direction: "Clean woods, aromatic freshness and refined masculine warmth.",
    concept: "Sự hiện diện trầm tĩnh của người không cần lên tiếng mà vẫn khiến người khác nhớ lâu.",
    character: ["Điềm tĩnh", "Gỗ sạch", "Tươi mát", "Ấm vừa phải"],
    mood: "Điềm tĩnh và vững vàng, như thớ gỗ khô còn giữ hơi ấm của một khu rừng sau mưa.",
    wearing: "Phù hợp với những ngày cần sự gọn gàng và tự chủ; có thể dùng ban ngày hoặc trong không gian làm việc.",
    story: "QUIET MASCULINITY mang dáng vẻ của một người biết mình là ai. Gỗ sạch và nét aromatic mát là phần mở đầu; phía sau là chút ấm trầm, vừa đủ để hiện diện mà không cần chiếm lấy căn phòng.",
    comparison: { freshness: 4, sweetness: 1, floral: 1, woody: 5, warmth: 4, powdery: 1 },
    comparisonWords: { freshness: "Rõ nét", sweetness: "Rất thấp", floral: "Rất thấp", woody: "Nổi bật", warmth: "Ấm vừa", powdery: "Rất thấp" },
    status: "Prototype · Đang đánh giá",
  },
  {
    number: "03",
    slug: "osmanthus-skin",
    name: "OSMANTHUS SKIN",
    family: "Fruity Floral · Musk · Amber Woods",
    accent: "#a6ad8d",
    visual: "osmanthus",
    direction: "Osmanthus, a gentle peach character, clean musk and amber woods.",
    concept: "Một vệt nắng mềm trên da — trong trẻo, ấm áp và gần gũi như điều vốn thuộc về mình.",
    character: ["Hoa mộc tê", "Đào dịu", "Xạ hương sạch", "Gỗ hổ phách"],
    mood: "Ấm áp mà trong trẻo, như nắng cuối ngày còn nằm yên trên mặt đá.",
    wearing: "Những dịp thường ngày, khi muốn một dấu ấn mềm mại và dễ gần mà không trở nên ngọt kiểu kẹo.",
    story: "OSMANTHUS SKIN giữ lại khoảnh khắc quả đào vừa chín, khi vị ngọt còn trong và hương hoa mộc tê vừa hé. Xạ hương sạch cùng nền gỗ hổ phách ôm lấy tất cả bằng một lớp ấm mềm, không biến trái cây thành kẹo, cũng không để sự ngọt ngào lấn át làn da.",
    comparison: { freshness: 3, sweetness: 3, floral: 4, woody: 3, warmth: 3, powdery: 1 },
    comparisonWords: { freshness: "Cân bằng", sweetness: "Dịu", floral: "Rõ nét", woody: "Nền mềm", warmth: "Ấm nhẹ", powdery: "Rất thấp" },
    status: "Prototype · Đang đánh giá",
  },
];

export const comparisonAxes = [
  { key: "freshness", label: "Độ tươi mát" },
  { key: "sweetness", label: "Độ ngọt" },
  { key: "floral", label: "Sắc thái hoa" },
  { key: "woody", label: "Sắc thái gỗ" },
  { key: "warmth", label: "Độ ấm" },
  { key: "powdery", label: "Sắc thái phấn" },
] as const;

export const navigation = [
  { href: "/fragrances", key: "fragrances" },
  { href: "/compare", key: "compare" },
  { href: "/about", key: "about" },
  { href: "/research", key: "research" },
] as const;

export const copy = {
  vi: {
    nav: { fragrances: "Bộ sưu tập", compare: "So sánh", about: "Câu chuyện", research: "Nghiên cứu" },
    discover: "Khám phá mùi hương",
    join: "Tham gia nghiên cứu",
    preview: "Bản xem trước riêng tư · Nghiên cứu mùi hương",
    prototype: "Prototype · Đang đánh giá",
    collectionEyebrow: "BỘ SƯU TẬP ĐẦU TIÊN",
    collectionTitle: "Ba miền hương, ba cách dịu dàng hiện diện.",
    collectionBody: "Ba hướng hương vẫn đang ở tuổi đầu tiên: được thử, được lắng nghe và được sửa lại bằng sự kiên nhẫn. Chưa có sản phẩm nào mở bán.",
    studyEyebrow: "CLOUDS IN HEAVEN / FRAGRANCE STUDY",
    studyTitle: "Hãy góp một cảm nhận vào hành trình này.",
    studyBody: "Một mùi hương không chỉ được hoàn thiện trên giấy. Nó cần gặp làn da, một ngày bình thường và cảm nhận chân thật của người trải nghiệm. Điều còn lại sau cùng có khi chính là điều đáng lắng nghe nhất.",
    learnMore: "Tìm hiểu thêm",
    readStory: "Đọc câu chuyện",
    compare: "So sánh ba mùi hương",
    disclaimer: "Các mùi hương hiện là mẫu thử đang được đánh giá. Cấu trúc và mô tả có thể thay đổi trong quá trình phát triển. Chưa mở bán và chưa nhận đơn hàng.",
    updates: "Những lá thư từ CLOUDS IN HEAVEN",
    updatesBody: "Đôi dòng khi có điều đáng kể: một bước tiến trong phát triển, một mùi hương mới hoặc một trang vừa được viết thêm.",
    emailPlaceholder: "Địa chỉ email của bạn",
    subscribe: "Đăng ký",
    footerLine: "Thiên nhiên · Chất liệu · Ký ức · Dư âm",
    prototypeLabel: "Mẫu thử đang đánh giá",
  },
  en: {
    nav: { fragrances: "Fragrances", compare: "Compare", about: "Our story", research: "Research" },
    discover: "Discover the fragrances",
    join: "Join the study",
    preview: "Private preview · Fragrance study",
    prototype: "Prototype · Under evaluation",
    collectionEyebrow: "THE FIRST COLLECTION",
    collectionTitle: "Three expressions. One language of scent.",
    collectionBody: "Three fragrance directions in their first chapter — tested, listened to and refined with patience. Nothing is currently offered for sale.",
    studyEyebrow: "CLOUDS IN HEAVEN / FRAGRANCE STUDY",
    studyTitle: "Leave a note in this journey.",
    studyBody: "A fragrance is not completed on paper alone. It must meet skin, an ordinary day and the honest experience of another person. What remains at the end may be the most important thing to hear.",
    learnMore: "Learn more",
    readStory: "Read our story",
    compare: "Compare the fragrances",
    disclaimer: "These fragrances are prototypes under evaluation. Their compositions and descriptions may change during development. No products are currently for sale and no orders are being accepted.",
    updates: "Letters from CLOUDS IN HEAVEN",
    updatesBody: "A note when there is something worth sharing: a step forward, a new fragrance study or another page in the making.",
    emailPlaceholder: "Your email address",
    subscribe: "Subscribe",
    footerLine: "Nature · Materials · Memory · Afterglow",
    prototypeLabel: "Prototype under evaluation",
  },
  ko: {
    nav: { fragrances: "향수 컬렉션", compare: "향 비교", about: "브랜드 이야기", research: "향 연구" },
    discover: "향수 살펴보기",
    join: "연구 참여하기",
    preview: "프라이빗 프리뷰 · 향 연구",
    prototype: "프로토타입 · 평가 진행 중",
    collectionEyebrow: "첫 번째 컬렉션",
    collectionTitle: "세 가지 표현, 하나의 향 언어.",
    collectionBody: "세 가지 향의 첫 장입니다. 시험하고, 귀 기울이고, 인내심으로 다듬고 있습니다. 현재 판매 중인 제품은 없습니다.",
    studyEyebrow: "CLOUDS IN HEAVEN / FRAGRANCE STUDY",
    studyTitle: "이 여정에 당신의 감각을 남겨 주세요.",
    studyBody: "향은 종이 위에서만 완성되지 않습니다. 피부와 평범한 하루, 그리고 누군가의 솔직한 경험을 만나야 합니다. 마지막까지 남는 감각이 가장 중요한 이야기가 될 수 있습니다.",
    learnMore: "자세히 보기",
    readStory: "브랜드 이야기",
    compare: "세 가지 향 비교하기",
    disclaimer: "세 가지 향은 현재 평가 중인 프로토타입입니다. 개발 과정에서 향의 구성과 설명은 변경될 수 있습니다. 현재 판매 또는 주문은 진행하지 않습니다.",
    updates: "CLOUDS IN HEAVEN의 편지",
    updatesBody: "나눌 만한 소식이 있을 때 전하는 짧은 편지입니다. 개발의 한 걸음, 새로운 향의 연구, 그리고 이어지는 이야기들.",
    emailPlaceholder: "이메일 주소",
    subscribe: "구독하기",
    footerLine: "자연 · 소재 · 기억 · 여운",
    prototypeLabel: "평가 중인 프로토타입",
  },
} as const;

export function getFragrance(slug: string) {
  return fragrances.find((item) => item.slug === slug);
}

const translatedFragranceText: Record<Exclude<Locale, "vi">, Record<string, { concept: string; story: string; mood: string; wearing: string; character: string[] }>> = {
  en: {
    "veil-of-winter-blossom": {
      concept: "A delicate floral veil resting on warm skin during a quiet winter morning.",
      story: "VEIL OF WINTER BLOSSOM explores softness with depth. Its floral and powdery direction is intended to feel refined, clean and close to the skin — never densely sweet or traditionally soapy.",
      mood: "Quiet, considered and intimate — like pale morning light filtering through a curtain on a cold day.",
      wearing: "For moments that call for gentle composure: a working day, a close meeting or time set aside for yourself.",
      character: ["Soft", "Powdery", "Clean", "Delicate floral"],
    },
    "quiet-masculinity": {
      concept: "The quiet confidence of someone who does not need to be noticed to leave an impression.",
      story: "QUIET MASCULINITY centres on clean woods and aromatic freshness. Warmth is kept measured to create a mature, composed presence without becoming overpowering or showy.",
      mood: "Grounded, calm and natural — like dry wood in a space filled with the shade of trees.",
      wearing: "For days that call for clarity and self-possession; conceived for daytime or a considered working environment.",
      character: ["Composed", "Clean woods", "Fresh", "Measured warmth"],
    },
    "osmanthus-skin": {
      concept: "A soft, luminous fragrance that feels naturally connected to the skin.",
      story: "OSMANTHUS SKIN explores the gentle fruity-floral character of osmanthus and peach over clean musk and soft amber woods. The direction avoids a candy-like peach effect or excessive sweetness.",
      mood: "Warm, luminous and intimate — like soft sunlight resting on natural stone.",
      wearing: "For everyday moments when a soft, approachable signature feels right without turning candy-sweet.",
      character: ["Osmanthus", "Soft peach", "Clean musk", "Amber woods"],
    },
  },
  ko: {
    "veil-of-winter-blossom": {
      concept: "고요한 겨울 아침, 따뜻한 피부 위에 가볍게 내려앉는 섬세한 플로럴 베일.",
      story: "VEIL OF WINTER BLOSSOM은 깊이를 지닌 부드러움을 탐구합니다. 플로럴과 파우더리한 방향은 과한 단맛이나 전통적인 비누 향이 아닌, 깨끗하고 섬세하며 피부 가까이에 머무는 인상을 지향합니다.",
      mood: "차가운 날 커튼 사이로 스며드는 옅은 아침빛처럼 차분하고 친밀한 분위기.",
      wearing: "일상과 업무, 가까운 만남 또는 자신만의 조용한 시간에 어울리도록 구상되었습니다.",
      character: ["부드러움", "파우더리", "깨끗함", "섬세한 플로럴"],
    },
    "quiet-masculinity": {
      concept: "주목받으려 하지 않아도 인상을 남기는 사람의 조용한 자신감.",
      story: "QUIET MASCULINITY는 깨끗한 우디 노트와 아로마틱한 상쾌함에 중심을 둡니다. 따뜻함은 절제하여 과시적이거나 압도적이지 않은 성숙한 인상을 지향합니다.",
      mood: "나무 그늘이 드리운 공간의 마른 목재처럼 차분하고 단단하며 자연스러운 분위기.",
      wearing: "맑고 절제된 인상이 필요한 일상이나 업무 환경을 위해 구상되었습니다.",
      character: ["차분함", "클린 우디", "상쾌함", "은은한 온기"],
    },
    "osmanthus-skin": {
      concept: "피부와 자연스럽게 이어지는 부드럽고 은은하게 빛나는 향.",
      story: "OSMANTHUS SKIN은 오스만투스와 피치의 부드러운 프루티 플로럴 뉘앙스를 깨끗한 머스크와 앰버 우드 위에 펼칩니다. 캔디 같은 피치와 과도한 단맛은 지향하지 않습니다.",
      mood: "자연석 위에 머무는 부드러운 햇살처럼 따뜻하고 투명하며 친밀한 분위기.",
      wearing: "과하게 달지 않으면서 부드럽고 편안한 향을 원하는 일상적인 순간을 위해 구상되었습니다.",
      character: ["오스만투스", "부드러운 피치", "클린 머스크", "앰버 우드"],
    },
  },
};

export function getFragranceText(slug: string, locale: Locale) {
  const item = fragrances.find((fragrance) => fragrance.slug === slug);
  if (!item) return null;
  if (locale === "vi") return { concept: item.concept, story: item.story, mood: item.mood, wearing: item.wearing, character: item.character };
  return translatedFragranceText[locale][slug] || { concept: item.concept, story: item.story, mood: item.mood, wearing: item.wearing, character: item.character };
}
