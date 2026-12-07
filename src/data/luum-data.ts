export interface PainPoint {
  code: string;
  label: string;
  title: string;
  description: string;
  detail: string;
}

export interface ProjectCase {
  id: string;
  code: string;
  title: string;
  location: string;
  tags: string[];
  image: string;
  area: string;
  duration: string;
  config: string;
  summary: string;
  challenge: string;
  solution: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOTLINE_DISPLAY = "0398.753.136";
export const HOTLINE_TEL = "tel:0398753136";

export const NAV_LINKS = [
  { label: "Trần SMC", href: "#tran-smc" },
  { label: "Thiết bị HIMPEL", href: "#thiet-bi-himpel" },
  { label: "Công trình thực tế", href: "#cong-trinh" },
  { label: "Showroom", href: "#showroom" },
];

export const PAIN_POINTS: PainPoint[] = [
  {
    code: "01",
    label: "ẨM MỐC",
    title: "Trần thạch cao ố vàng, bong tróc theo thời gian",
    description:
      "Hơi nước nóng tích tụ mỗi ngày thấm ngược vào cốt thạch cao, tạo vệt ố loang lổ, nấm mốc đen và lớp sơn phồng rộp mất thẩm mỹ.",
    detail: "Độ ẩm phòng tắm thường xuyên > 85%",
  },
  {
    code: "02",
    label: "BÍ BÁCH",
    title: "Không khí ngột ngạt, ám mùi & quạt cũ ồn ào",
    description:
      "Quạt hút truyền thống yếu, phát tiếng rít lớn nhưng không đẩy hết hơi ẩm và mùi khó chịu, khiến gương mờ đục và sàn trơn trượt.",
    detail: "Lưu lượng hút giảm sau 1–2 năm sử dụng",
  },
  {
    code: "03",
    label: "BẤT TIỆN",
    title: "Khó kiểm tra, bảo trì hệ thống kỹ thuật âm trần",
    description:
      "Lỗ thăm trần thạch cao lộ viền thô kệch, dễ sập xệ hoặc không đủ rộng khi cần kiểm tra ống thoát nước, bình nóng lạnh và dây điện.",
    detail: "Mỗi lần sửa chữa thường phải cắt phá trần",
  },
];

export const BEFORE_AFTER_METRICS = [
  { value: "01 Ngày", label: "Thi công hoàn thiện sạch sẽ" },
  { value: "100%", label: "Chống ẩm, chống thấm & không ố vàng" },
  { value: "100% Korea", label: "Vật tư nhập khẩu nguyên kiện Hàn Quốc" },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Tiếp nhận",
    description: "Ghi nhận nhu cầu, diện tích sơ bộ và tư vấn cấu hình phù hợp.",
  },
  {
    step: "02",
    title: "Khảo sát tại nhà",
    description: "Kỹ sư LUUM đo đạc laser thực tế, kiểm tra hệ trần cũ (Miễn phí).",
  },
  {
    step: "03",
    title: "Phương án & Báo giá",
    description: "Lên bản vẽ bố trí BD1, hộp sáng LB, HIMPEL và báo giá minh bạch.",
  },
  {
    step: "04",
    title: "Thi công trong 01 ngày",
    description: "Che chắn gọn gàng, tháo trần cũ, lắp đặt đồng bộ không bụi bẩn.",
  },
  {
    step: "05",
    title: "Bàn giao & Bảo hành",
    description: "Nghiệm thu vận hành thiết bị, kích hoạt bảo hành chính hãng.",
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: "starlake-tay-ho",
    code: "PRJ-HN01",
    title: "Căn hộ Starlake Tây Hồ",
    location: "Tây Hồ, Hà Nội",
    tags: ["Hà Nội", "Trần SMC + Himpel Nova"],
    image: "/images/project-1.jpg",
    area: "4.6 m²",
    duration: "06 giờ thi công",
    config: "Tấm chính BD1 + Hộp sáng LB + HIMPEL NOVA (FHD2-C150P)",
    summary:
      "Thay thế hoàn toàn trần thạch cao bị ố ẩm bằng hệ trần SMC nguyên sinh phẳng mịn kết hợp ánh sáng hắt gián tiếp ấm áp.",
    challenge:
      "Phòng tắm master không có cửa sổ thông thoáng tự nhiên, mùa đông lạnh sâu và hơi nước đọng lâu trên vách kính.",
    solution:
      "Lắp đặt đồng bộ tấm SMC BD1 tích hợp cửa thăm giấu viền, hộp hắt sáng LB chạy dọc vách đá travertine và HIMPEL NOVA 4-trong-1 giúp sưởi ấm tức thì và hút ẩm nhanh sau 10 phút.",
  },
  {
    id: "vinhomes-smart-city",
    code: "PRJ-HN02",
    title: "Căn hộ The Canopy — Smart City",
    location: "Nam Từ Liêm, Hà Nội",
    tags: ["Hà Nội", "Trần SMC + Himpel Zeroc"],
    image: "/images/project-2.jpg",
    area: "3.8 m²",
    duration: "05 giờ thi công",
    config: "Tấm chính BD1 + Hộp sáng LB + HIMPEL ZEROC (HV3-80X)",
    summary:
      "Nâng cấp phòng tắm tiêu chuẩn thành không gian tối giản kiểu Hàn Quốc với khả năng thông gió siêu êm.",
    challenge:
      "Quạt hút nguyên bản gây tiếng ồn lớn vào ban đêm và trần thạch cao bắt đầu bong sơn quanh khu vực sen tắm.",
    solution:
      "Chuyển sang hệ trần SMC nguyên sinh chống thấm tuyệt đối, kết hợp quạt hút HIMPEL ZEROC vận hành êm ái và đèn LED hắt trần dịu mắt.",
  },
  {
    id: "ciputra-nam-thang-long",
    code: "PRJ-HN03",
    title: "Biệt thự Ciputra Nam Thăng Long",
    location: "Bắc Từ Liêm, Hà Nội",
    tags: ["Hà Nội", "Trần SMC + Himpel Nova"],
    image: "/images/project-3.jpg",
    area: "6.2 m²",
    duration: "01 ngày hoàn thiện",
    config: "Hệ trần SMC BD1 mở rộng + 02 Hộp sáng LB + HIMPEL NOVA",
    summary:
      "Cải tạo trọn gói phòng tắm gia đình có người lớn tuổi và trẻ nhỏ, ưu tiên sưởi ấm an toàn và sàn khô ráo.",
    challenge:
      "Gia đình cần giải pháp sưởi phòng tắm an toàn thay cho đèn sưởi halogen chói mắt, đồng thời dễ mở trần bảo trì hệ thống nước nóng trung tâm.",
    solution:
      "Bố trí cửa thăm âm trần giấu viền 750 × 900 mm ngay dưới cụm van kỹ thuật, tích hợp HIMPEL NOVA sưởi ấm đối lưu bằng gió nóng dễ chịu và sấy khô sàn.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Thi công cải tạo trần SMC + HIMPEL có gây bụi bẩn hay ảnh hưởng sinh hoạt không?",
    answer:
      "Hoàn toàn không. Đội ngũ kỹ thuật LUUM che phủ cẩn thận toàn bộ thiết bị vệ sinh, sàn và vách kính trước khi tháo dỡ trần cũ. Tấm trần SMC được gia công chuẩn xác theo kích thước đo đạc trước nên quá trình lắp đặt diễn ra gọn gàng, sạch sẽ và hoàn thiện trong đúng 01 ngày — gia đình có thể sử dụng phòng tắm ngay buổi tối.",
  },
  {
    question: "Nhựa tổng hợp SMC nguyên sinh khác gì so với trần thạch cao hay trần nhựa PVC thông thường?",
    answer:
      "SMC (Sheet Molding Compound) nguyên sinh nhập khẩu từ LUUM Hàn Quốc là vật liệu composite ép nhiệt áp suất cao, không chứa formaldehyde, chịu ẩm và chịu nhiệt tuyệt đối. Bề mặt phẳng mịn như kiến trúc cao cấp, không ố vàng, không cong vênh và bền bỉ hàng chục năm — vượt trội hoàn toàn so với trần thạch cao dễ mốc hay tấm nhựa PVC ghép nan lộ khe.",
  },
  {
    question: "Cửa thăm âm trần giấu viền 750 × 900 mm mở ra để bảo trì có dễ không?",
    answer:
      "Cửa thăm được tích hợp khéo léo trên tấm chính BD1 với thiết kế phẳng và giấu viền tinh tế. Khi cần kiểm tra đường ống, bình nóng lạnh hay bộ nguồn đèn LED phía trên trần, kỹ thuật viên hoặc gia chủ chỉ cần thao tác đẩy nhẹ lên trên mà không cần đục phá hay tháo vít phức tạp.",
  },
  {
    question: "Phòng tắm nhà tôi có kích thước khác 1350 × 1850 mm thì có lắp được không?",
    answer:
      "Có. Tấm chính BD1 (1350 × 1850 mm) kết hợp cùng hệ tấm biên (side panel) và hộp hắt sáng LB cho phép tùy chỉnh linh hoạt theo thực tế từng mặt bằng phòng tắm tại chung cư, nhà phố hay biệt thự. Kỹ sư LUUM sẽ khảo sát đo đạc miễn phí tận nơi để lên bản vẽ chính xác.",
  },
  {
    question: "Chính sách bảo hành vật tư SMC và thiết bị HIMPEL như thế nào?",
    answer:
      "Toàn bộ tấm trần SMC nguyên sinh và thiết bị quạt thông gió/sưởi HIMPEL đều nhập khẩu chính hãng từ Hàn Quốc có đầy đủ chứng từ xuất xứ (C/O). Công ty TNHH BANDI (thương hiệu LUUM) bảo hành chính hãng 24 tháng cho thiết bị HIMPEL và 05 năm cho kết cấu bề mặt trần SMC.",
  },
];
