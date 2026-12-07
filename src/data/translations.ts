export type Locale = "vi" | "ko";

export interface NavItem {
  label: string;
  href: string;
}

export interface PainPointItem {
  code: string;
  label: string;
  title: string;
  description: string;
  detail: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface BlueprintHotspot {
  code: string;
  name: string;
  dimensions: string;
  description: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface ProjectCaseItem {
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

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface SiteTranslation {
  metaTitle: string;
  header: {
    homeAria: string;
    navAria: string;
    langAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    cta: string;
    mobileCta: string;
    hotlineLabel: string;
    navLinks: NavItem[];
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitleBeforeSmc: string;
    subtitleSmc: string;
    subtitleMiddle: string;
    subtitleHimpel: string;
    subtitleAfter: string;
    primaryCta: string;
    secondaryCta: string;
    videoAria: string;
  };
  painPoints: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PainPointItem[];
  };
  beforeAfter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sliderAria: string;
    afterAlt: string;
    beforeAlt: string;
    beforeBadge: string;
    afterBadge: string;
    metrics: MetricItem[];
  };
  blueprint: {
    headerTitle: string;
    headerUnit: string;
    svgAria: string;
    svgAccessDoorLabel: string;
    svgLbLabel: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    hotspots: Record<"bd1" | "access" | "lb" | "himpel", BlueprintHotspot>;
    highlights: { title: string; desc: string }[];
    specMainPanelLabel: string;
    specLbLabel: string;
    customFitNote: string;
  };
  himpel: {
    eyebrow: string;
    title: string;
    subtitle: string;
    zeroc: {
      tier: string;
      name: string;
      code: string;
      description: string;
      features: string[];
      specs: { label: string; value: string }[];
      cta: string;
      planNote: string;
    };
    nova: {
      tier: string;
      recommendedBadge: string;
      name: string;
      code: string;
      descriptionBefore: string;
      descriptionStrong: string;
      descriptionAfter: string;
      pillars: { title: string; sub: string }[];
      specs: { label: string; value: string }[];
      cta: string;
      planNote: string;
    };
  };
  scopePricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    includedTitle: string;
    includedBadge: string;
    includedItems: { code: string; title: string; detail: string }[];
    optionalTitle: string;
    optionalBadge: string;
    optionalItems: { code: string; title: string; detail: string }[];
    quoteTurnaround: string;
    cta: string;
    modalNeed: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: ProcessStepItem[];
  };
  projectsShowroom: {
    projectsEyebrow: string;
    projectsTitle: string;
    projectsSubtitle: string;
    viewDetail: string;
    projects: ProjectCaseItem[];
    modalCloseAria: string;
    modalAreaLabel: string;
    modalDurationLabel: string;
    modalConfigLabel: string;
    modalChallengeLabel: string;
    modalSolutionLabel: string;
    modalFullConfigPrefix: string;
    modalPrompt: string;
    modalCta: string;
    modalNeedPrefix: string;
    showroomEyebrow: string;
    showroomTitle: string;
    showroomSubtitle: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    bookVisitCta: string;
    mapsCta: string;
    showroomImgAlt: string;
    showroomBadgeTitle: string;
    showroomBadgeDesc: string;
    trustBadges: { title: string; sub: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqEntry[];
  };
  leadFooter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hotlineLabel: string;
    showroomLabel: string;
    showroomAddress: string;
    form: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      regionLabel: string;
      regions: string[];
      needLabel: string;
      needs: string[];
      notePrefix: string;
      submittingText: string;
      submitText: string;
      privacyNote: string;
      toastTitle: string;
      toastCloseAria: string;
      buildSuccessMsg: (name: string, region: string) => string;
    };
    footer: {
      companyName: string;
      companyDesc: string;
      menuLabel: string;
      contactLabel: string;
      addressFull: string;
      hotlinePrefix: string;
      copyrightSuffix: string;
      tagline: string;
    };
    mobileBar: {
      callPrefix: string;
      surveyCta: string;
    };
    modal: {
      closeAria: string;
      eyebrow: string;
      title: string;
      subtitle: string;
    };
  };
}

export const TRANSLATIONS: Record<Locale, SiteTranslation> = {
  vi: {
    metaTitle:
      "LUUM Vietnam — Kiến trúc trần SMC nguyên sinh & Thiết bị HIMPEL Hàn Quốc",
    header: {
      homeAria: "LUUM — Trang chủ",
      navAria: "Điều hướng chính",
      langAria: "Chọn ngôn ngữ",
      openMenuAria: "Mở menu điều hướng",
      closeMenuAria: "Đóng menu",
      cta: "Đặt lịch khảo sát",
      mobileCta: "Đặt lịch khảo sát miễn phí",
      hotlineLabel: "Hotline tư vấn",
      navLinks: [
        { label: "Trần SMC", href: "#tran-smc" },
        { label: "Thiết bị HIMPEL", href: "#thiet-bi-himpel" },
        { label: "Công trình thực tế", href: "#cong-trinh" },
        { label: "Showroom", href: "#showroom" },
      ],
    },
    hero: {
      eyebrow: "KOREAN BATHROOM ARCHITECTURE · HÀ NỘI",
      title: "Một buổi sáng dễ chịu trong phòng tắm đã đổi thay.",
      subtitleBeforeSmc: "Giải pháp cải tạo ",
      subtitleSmc: "trần SMC nguyên sinh Hàn Quốc",
      subtitleMiddle: " kết hợp hệ thống thông gió & sưởi đa năng ",
      subtitleHimpel: "HIMPEL",
      subtitleAfter: " — thi công gọn gàng, sạch sẽ trong đúng 01 ngày.",
      primaryCta: "Đăng ký khảo sát miễn phí",
      secondaryCta: "Khám phá thay đổi thực tế",
      videoAria: "Video dọc thương hiệu LUUM",
    },
    painPoints: {
      eyebrow: "03 / THỰC TRẠNG PHÒNG TẮM TẠI VIỆT NAM",
      title: "Phòng tắm nhà bạn có đang gặp những bất tiện này mỗi ngày?",
      subtitle:
        "Khí hậu nóng ẩm miền Bắc cùng kết cấu trần thạch cao truyền thống khiến trần phòng tắm xuống cấp nhanh chóng chỉ sau 2–3 năm sử dụng.",
      items: [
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
      ],
    },
    beforeAfter: {
      eyebrow: "04 / THAY ĐỔI TRỰC QUAN",
      title: "Chỉ sau 01 ngày — trần phòng tắm hoàn toàn lột xác.",
      subtitle:
        "Kéo thanh trượt sang trái hoặc phải để so sánh trực tiếp giữa trần thạch cao cũ ẩm mốc và hệ trần SMC nguyên sinh kết hợp HIMPEL.",
      sliderAria: "So sánh trước và sau cải tạo phòng tắm",
      afterAlt: "Sau cải tạo — Trần SMC nguyên sinh LUUM và hệ thống HIMPEL",
      beforeAlt: "Trước cải tạo — Trần thạch cao ố vàng ẩm mốc",
      beforeBadge: "TRƯỚC CẢI TẠO",
      afterBadge: "SAU CẢI TẠO (TRẦN SMC + HIMPEL)",
      metrics: [
        { value: "01 Ngày", label: "Thi công hoàn thiện sạch sẽ" },
        { value: "100%", label: "Chống ẩm, chống thấm & không ố vàng" },
        { value: "100% Korea", label: "Vật tư nhập khẩu nguyên kiện Hàn Quốc" },
      ],
    },
    blueprint: {
      headerTitle: "ARCHITECTURAL BLUEPRINT · MODEL BD1 + LB",
      headerUnit: "UNIT: MM · SCALE 1:20",
      svgAria:
        "Bản vẽ kỹ thuật tấm trần SMC BD1 1350 x 1850 mm, cửa thăm 750 x 900 mm và hộp hắt sáng LB 110 x 1850 x 90 mm",
      svgAccessDoorLabel: "CỬA THĂM GIẤU VIỀN",
      svgLbLabel: "HỘP HẮT SÁNG GIÁN TIẾP LB · 110 × 1850 × 90 mm",
      eyebrow: "05 / CHUẨN MỰC VẬT LIỆU SMC HÀN QUỐC",
      title: "Trần SMC nguyên sinh & cửa thăm giấu viền BD1.",
      subtitle:
        "Được ứng dụng rộng rãi trong các dự án căn hộ cao cấp tại Seoul, hệ trần SMC nguyên sinh LUUM giải quyết triệt để bài toán độ ẩm và bảo trì âm trần mà vẫn giữ trọn tinh thần tối giản.",
      hotspots: {
        bd1: {
          code: "BD1",
          name: "Tấm trần chính SMC nguyên sinh",
          dimensions: "1350 × 1850 mm",
          description:
            "Đúc nguyên khối từ nhựa tổng hợp SMC nguyên sinh nhập khẩu Hàn Quốc, bề mặt phẳng mịn mờ sang trọng, chống thấm và chống ố vàng 100%.",
        },
        access: {
          code: "ACCESS DOOR",
          name: "Cửa thăm âm trần giấu viền",
          dimensions: "750 × 900 mm",
          description:
            "Tích hợp liền mạch trên tấm chính BD1 với khe hở siêu mảnh, cho phép đẩy mở nhẹ nhàng để bảo trì đường ống, bình nóng lạnh không cần đục phá.",
        },
        lb: {
          code: "LB COVE",
          name: "Hộp hắt sáng gián tiếp LB",
          dimensions: "110 × 1850 × 90 mm",
          description:
            "Khe hắt sáng kiến trúc chạy dọc tường giúp ánh sáng LED lan tỏa dịu mắt, tạo chiều sâu thư giãn chuẩn khách sạn boutique Hàn Quốc.",
        },
        himpel: {
          code: "HIMPEL CUTOUT",
          name: "Vị trí tích hợp quạt thông gió & sưởi",
          dimensions: "Đồng bộ chuẩn HIMPEL Korea",
          description:
            "Khoét âm chuẩn xác trên tấm SMC để lắp phẳng thiết bị HIMPEL ZEROC hoặc HIMPEL NOVA, đảm bảo độ kín khít và tính thẩm mỹ tối đa.",
        },
      },
      highlights: [
        {
          title: "Nhựa tổng hợp SMC nguyên sinh từ LUUM Korea",
          desc: "Ép nhiệt áp suất cao không chứa tạp chất tái chế hay formaldehyde, chịu hơi nước nóng liên tục mà không cong vênh hay ố màu.",
        },
        {
          title: "Bề mặt phẳng mịn kiến trúc — không ghép nan",
          desc: "Khác biệt hoàn toàn với trần nhựa PVC ghép khe lộ mạch, tấm trần SMC tạo cảm giác liền khối tối giản và tinh tế.",
        },
        {
          title: "Cửa thăm âm trần giấu viền 750 × 900 mm",
          desc: "Kích thước đủ rộng để kiểm tra hệ thống kỹ thuật phía trên trần, nhưng hoàn toàn ẩn mình khi nhìn từ bên dưới.",
        },
      ],
      specMainPanelLabel: "KÍCH THƯỚC TẤM CHÍNH",
      specLbLabel: "HỘP HẮT SÁNG LB",
      customFitNote:
        "Tùy chỉnh linh hoạt kích thước thực tế cho mọi mặt bằng chung cư & nhà phố.",
    },
    himpel: {
      eyebrow: "06 / HỆ THỐNG THÔNG GIÓ & SƯỞI HIMPEL KOREA",
      title: "Lựa chọn cấu hình khí hậu phù hợp cho phòng tắm nhà bạn.",
      subtitle:
        "HIMPEL là thương hiệu thiết bị thông gió phòng tắm hàng đầu Hàn Quốc — vận hành êm ái, thiết kế âm trần phẳng gọn và đồng bộ tuyệt đối với trần SMC LUUM.",
      zeroc: {
        tier: "GÓI TIÊU CHUẨN",
        name: "HIMPEL ZEROC",
        code: "HV3-80X",
        description:
          "Chuyên dụng thông gió & hút thải mùi hằng ngày. Thiết kế mặt nạ phẳng tối giản, động cơ vận hành siêu êm và tiết kiệm điện năng cho căn hộ hiện đại.",
        features: [
          "Hút thải mùi và hơi ẩm nhanh chóng, duy trì không khí thông thoáng",
          "Động cơ áp suất tĩnh cao — vận hành siêu êm, không gây ồn ban đêm",
          "Van ngăn mùi hồi một chiều tích hợp (Backdraft Damper) chống mùi ống trục",
          "Tiết kiệm điện năng tối ưu cho nhu cầu sử dụng liên tục hằng ngày",
        ],
        specs: [
          { label: "Mã thiết bị", value: "HV3-80X" },
          { label: "Công năng chính", value: "Thông gió & Hút mùi chuyên sâu" },
          { label: "Phù hợp", value: "Phòng tắm phụ, căn hộ cần sự yên tĩnh" },
        ],
        cta: "Nhận báo giá cấu hình ZEROC",
        planNote: "Tư vấn gói Trần SMC + HIMPEL ZEROC (HV3-80X)",
      },
      nova: {
        tier: "GÓI CAO CẤP ĐA NĂNG",
        recommendedBadge: "KHUYÊN DÙNG",
        name: "HIMPEL NOVA",
        code: "FHD2-C150P",
        descriptionBefore: "Tích hợp ",
        descriptionStrong: "4 công năng trong 1",
        descriptionAfter:
          " thiết bị âm trần tinh gọn — mang lại trải nghiệm phòng tắm ấm áp mùa đông, khô ráo mùa nồm ẩm và trong lành suốt bốn mùa tại miền Bắc.",
        pillars: [
          { title: "Sưởi ấm tức thì", sub: "Gió ấm PTC dịu nhẹ mùa đông" },
          { title: "Giảm ẩm chống trơn", sub: "Khô sàn & hạn chế nấm mốc" },
          { title: "Sấy khô tóc & cơ thể", sub: "Chế độ gió ấm thư giãn sau tắm" },
          { title: "Thông gió hút mùi", sub: "Hút thải mạnh mẽ, siêu êm" },
        ],
        specs: [
          { label: "Mã thiết bị", value: "FHD2-C150P" },
          {
            label: "Công nghệ sưởi",
            value: "Gia nhiệt PTC không chói mắt, an toàn tuyệt đối",
          },
          {
            label: "Phù hợp",
            value: "Phòng tắm Master, gia đình có trẻ nhỏ & người lớn tuổi",
          },
        ],
        cta: "Nhận báo giá cấu hình NOVA",
        planNote: "Tư vấn gói Trần SMC + HIMPEL NOVA (FHD2-C150P)",
      },
    },
    scopePricing: {
      eyebrow: "07 / PHẠM VI THI CÔNG & DỰ TOÁN MINH BẠCH",
      title: "Rõ ràng từng hạng mục — không chi phí ẩn.",
      subtitle:
        "Dự toán rõ từng hạng mục, theo diện tích và cấu hình sau khảo sát.",
      includedTitle: "Đã bao gồm trong gói thi công",
      includedBadge: "TRỌN GÓI CƠ BẢN",
      includedItems: [
        {
          code: "INC-01",
          title: "Khảo sát & đo đạc laser tại nhà",
          detail:
            "Kiểm tra hiện trạng trần cũ, hệ thống ống gió và nguồn điện (Miễn phí).",
        },
        {
          code: "INC-02",
          title: "Che chắn & tháo dỡ trần cũ gọn gàng",
          detail:
            "Bảo vệ toàn bộ thiết bị vệ sinh, vách kính và thu dọn sạch sau tháo dỡ.",
        },
        {
          code: "INC-03",
          title: "Thi công đi dây điện kỹ thuật âm trần",
          detail:
            "Đấu nối nguồn điện chuẩn an toàn cho hệ đèn LED và thiết bị thông gió.",
        },
        {
          code: "INC-04",
          title: "Lắp đặt hoàn thiện hệ trần SMC nguyên sinh",
          detail:
            "Tấm chính BD1 tích hợp cửa thăm giấu viền, khung xương và tấm biên đồng bộ.",
        },
      ],
      optionalTitle: "Tính riêng theo cấu hình lựa chọn",
      optionalBadge: "TÙY CHỌN NÂNG CẤP",
      optionalItems: [
        {
          code: "OPT-01",
          title: "Thiết bị quạt HIMPEL chính hãng Korea",
          detail:
            "Tùy chọn gói Tiêu chuẩn HIMPEL ZEROC (HV3-80X) hoặc Cao cấp HIMPEL NOVA (FHD2-C150P).",
        },
        {
          code: "OPT-02",
          title: "Hộp hắt sáng gián tiếp LB (110 × 1850 × 90 mm)",
          detail:
            "Tạo hiệu ứng ánh sáng kiến trúc hắt tường dịu mắt, nâng tầm không gian phòng tắm.",
        },
        {
          code: "OPT-03",
          title: "Hệ thống đèn LED âm trần chống ẩm IP44+",
          detail:
            "Bố trí số lượng và nhiệt độ màu (3000K / 4000K) theo diện tích thực tế.",
        },
      ],
      quoteTurnaround: "Báo giá trong vòng 24h.",
      cta: "Nhận dự toán chi tiết",
      modalNeed: "Nhận dự toán chi tiết phòng tắm",
    },
    process: {
      eyebrow: "08 / QUY TRÌNH DỊCH VỤ TIÊU CHUẨN",
      title: "05 bước tinh gọn — hoàn thiện chỉ trong 01 ngày.",
      steps: [
        {
          step: "01",
          title: "Tiếp nhận",
          description:
            "Ghi nhận nhu cầu, diện tích sơ bộ và tư vấn cấu hình phù hợp.",
        },
        {
          step: "02",
          title: "Khảo sát tại nhà",
          description:
            "Kỹ sư LUUM đo đạc laser thực tế, kiểm tra hệ trần cũ (Miễn phí).",
        },
        {
          step: "03",
          title: "Phương án & Báo giá",
          description:
            "Lên bản vẽ bố trí BD1, hộp sáng LB, HIMPEL và báo giá minh bạch.",
        },
        {
          step: "04",
          title: "Thi công trong 01 ngày",
          description:
            "Che chắn gọn gàng, tháo trần cũ, lắp đặt đồng bộ không bụi bẩn.",
        },
        {
          step: "05",
          title: "Bàn giao & Bảo hành",
          description:
            "Nghiệm thu vận hành thiết bị, kích hoạt bảo hành chính hãng.",
        },
      ],
    },
    projectsShowroom: {
      projectsEyebrow: "09 / CÔNG TRÌNH THỰC TẾ TẠI HÀ NỘI",
      projectsTitle: "Những phòng tắm đã thay đổi cùng LUUM.",
      projectsSubtitle:
        "Nhấn vào từng công trình để xem chi tiết cấu hình tấm trần SMC, thiết bị HIMPEL và thời gian thi công thực tế.",
      viewDetail: "Xem chi tiết công trình",
      projects: [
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
      ],
      modalCloseAria: "Đóng chi tiết công trình",
      modalAreaLabel: "DIỆN TÍCH",
      modalDurationLabel: "THỜI GIAN",
      modalConfigLabel: "CẤU HÌNH",
      modalChallengeLabel: "HIỆN TRẠNG & BÀI TOÁN",
      modalSolutionLabel: "GIẢI PHÁP KIẾN TRÚC LUUM",
      modalFullConfigPrefix: "Cấu hình chi tiết:",
      modalPrompt: "Muốn áp dụng cấu hình tương tự?",
      modalCta: "Đặt lịch khảo sát tương tự",
      modalNeedPrefix: "Tư vấn cấu hình giống",
      showroomEyebrow: "EXPERIENCE SHOWROOM · HÀ NỘI",
      showroomTitle: "Trải nghiệm trực tiếp chất liệu SMC & gió ấm HIMPEL.",
      showroomSubtitle:
        "Ghé thăm Showroom LUUM tại Cầu Giấy để trực tiếp cảm nhận bề mặt nhựa tổng hợp SMC nguyên sinh, thao tác mở cửa thăm giấu viền BD1 và kiểm chứng độ êm của thiết bị HIMPEL khi vận hành.",
      addressLabel: "ĐỊA CHỈ SHOWROOM",
      addressValue:
        "Số 12D, Lô A10, KĐT Nam Trung Yên, Yên Hòa, Cầu Giấy, Hà Nội",
      hoursLabel: "GIỜ MỞ CỬA",
      hoursValue: "08:30 – 18:00 (Thứ 2 – Chủ Nhật, nhận đặt lịch ngoài giờ)",
      bookVisitCta: "Đặt lịch trải nghiệm trực tiếp",
      mapsCta: "Mở chỉ đường Google Maps",
      showroomImgAlt:
        "Showroom trưng bày trần SMC và thiết bị HIMPEL LUUM tại Nam Trung Yên, Cầu Giấy, Hà Nội",
      showroomBadgeTitle: "NAM TRUNG YÊN · CẦU GIẤY",
      showroomBadgeDesc:
        "Trưng bày thực tế mô hình trần BD1, hộp sáng LB và máy HIMPEL NOVA đang vận hành trực tiếp.",
      trustBadges: [
        { title: "CHỨNG TỪ C/O KOREA", sub: "Nhập khẩu chính ngạch" },
        { title: "BẢO HÀNH CHÍNH HÃNG", sub: "05 năm SMC · 24 tháng HIMPEL" },
        { title: "ĐỘI NGŨ KỸ THUẬT LUUM", sub: "Đào tạo chuẩn Hàn Quốc" },
      ],
    },
    faq: {
      eyebrow: "CÂU HỎI THƯỜNG GẶP",
      title: "Giải đáp trước khi bạn cải tạo.",
      subtitle:
        "Những câu hỏi phổ biến nhất từ các gia chủ tại Hà Nội khi chuyển đổi từ trần thạch cao cũ sang hệ trần SMC nguyên sinh & HIMPEL.",
      items: [
        {
          question:
            "Thi công cải tạo trần SMC + HIMPEL có gây bụi bẩn hay ảnh hưởng sinh hoạt không?",
          answer:
            "Hoàn toàn không. Đội ngũ kỹ thuật LUUM che phủ cẩn thận toàn bộ thiết bị vệ sinh, sàn và vách kính trước khi tháo dỡ trần cũ. Tấm trần SMC được gia công chuẩn xác theo kích thước đo đạc trước nên quá trình lắp đặt diễn ra gọn gàng, sạch sẽ và hoàn thiện trong đúng 01 ngày — gia đình có thể sử dụng phòng tắm ngay buổi tối.",
        },
        {
          question:
            "Nhựa tổng hợp SMC nguyên sinh khác gì so với trần thạch cao hay trần nhựa PVC thông thường?",
          answer:
            "SMC (Sheet Molding Compound) nguyên sinh nhập khẩu từ LUUM Hàn Quốc là vật liệu composite ép nhiệt áp suất cao, không chứa formaldehyde, chịu ẩm và chịu nhiệt tuyệt đối. Bề mặt phẳng mịn như kiến trúc cao cấp, không ố vàng, không cong vênh và bền bỉ hàng chục năm — vượt trội hoàn toàn so với trần thạch cao dễ mốc hay tấm nhựa PVC ghép nan lộ khe.",
        },
        {
          question:
            "Cửa thăm âm trần giấu viền 750 × 900 mm mở ra để bảo trì có dễ không?",
          answer:
            "Cửa thăm được tích hợp khéo léo trên tấm chính BD1 với thiết kế phẳng và giấu viền tinh tế. Khi cần kiểm tra đường ống, bình nóng lạnh hay bộ nguồn đèn LED phía trên trần, kỹ thuật viên hoặc gia chủ chỉ cần thao tác đẩy nhẹ lên trên mà không cần đục phá hay tháo vít phức tạp.",
        },
        {
          question:
            "Phòng tắm nhà tôi có kích thước khác 1350 × 1850 mm thì có lắp được không?",
          answer:
            "Có. Tấm chính BD1 (1350 × 1850 mm) kết hợp cùng hệ tấm biên (side panel) và hộp hắt sáng LB cho phép tùy chỉnh linh hoạt theo thực tế từng mặt bằng phòng tắm tại chung cư, nhà phố hay biệt thự. Kỹ sư LUUM sẽ khảo sát đo đạc miễn phí tận nơi để lên bản vẽ chính xác.",
        },
        {
          question:
            "Chính sách bảo hành vật tư SMC và thiết bị HIMPEL như thế nào?",
          answer:
            "Toàn bộ tấm trần SMC nguyên sinh và thiết bị quạt thông gió/sưởi HIMPEL đều nhập khẩu chính hãng từ Hàn Quốc có đầy đủ chứng từ xuất xứ (C/O). Công ty TNHH BANDI (thương hiệu LUUM) bảo hành chính hãng 24 tháng cho thiết bị HIMPEL và 05 năm cho kết cấu bề mặt trần SMC.",
        },
      ],
    },
    leadFooter: {
      eyebrow: "10 / ĐĂNG KÝ KHẢO SÁT MIỄN PHÍ",
      title: "Bắt đầu hành trình nâng tầm phòng tắm nhà bạn.",
      subtitle:
        "Để lại thông tin để kỹ sư LUUM trực tiếp tư vấn phương án tấm trần SMC BD1, hộp sáng LB và thiết bị HIMPEL phù hợp nhất với mặt bằng thực tế.",
      hotlineLabel: "HOTLINE TRỰC TIẾP",
      showroomLabel: "SHOWROOM TRẢI NGHIỆM",
      showroomAddress:
        "Số 12D, Lô A10, KĐT Nam Trung Yên, Yên Hòa, Cầu Giấy, Hà Nội",
      form: {
        fullNameLabel: "Họ và tên *",
        fullNamePlaceholder: "Nguyễn Minh Anh",
        phoneLabel: "Số điện thoại *",
        phonePlaceholder: "09xx xxx xxx",
        regionLabel: "Khu vực",
        regions: ["Hà Nội", "Hải Phòng", "Bắc Ninh", "Khu vực khác"],
        needLabel: "Nhu cầu đăng ký",
        needs: ["Khảo sát miễn phí tại nhà", "Trải nghiệm tại Showroom"],
        notePrefix: "Ghi chú cấu hình:",
        submittingText: "Đang gửi yêu cầu...",
        submitText: "Gửi đăng ký — Nhận tư vấn miễn phí",
        privacyNote:
          "Cam kết bảo mật thông tin · Khảo sát đo đạc tại nhà hoàn toàn miễn phí.",
        toastTitle: "Đăng ký thành công",
        toastCloseAria: "Đóng thông báo",
        buildSuccessMsg: (name, region) =>
          `Đã tiếp nhận yêu cầu của ${name} (${region}) — Kỹ sư LUUM sẽ liên hệ trong 15 phút.`,
      },
      footer: {
        companyName: "CÔNG TY TNHH BANDI",
        companyDesc:
          "Đơn vị nhập khẩu và thi công kiến trúc trần phòng tắm SMC nguyên sinh Hàn Quốc & hệ thống thông gió sưởi đa năng HIMPEL chính hãng tại Việt Nam.",
        menuLabel: "DANH MỤC",
        contactLabel: "LIÊN HỆ & SHOWROOM",
        addressFull:
          "Số 12D, Lô A10, KĐT Nam Trung Yên, Phường Yên Hòa, Quận Cầu Giấy, TP. Hà Nội",
        hotlinePrefix: "Hotline:",
        copyrightSuffix: "CÔNG TY TNHH BANDI. All Rights Reserved.",
        tagline: "KOREAN BATHROOM ARCHITECTURE · SMC & HIMPEL",
      },
      mobileBar: {
        callPrefix: "Gọi",
        surveyCta: "Khảo sát miễn phí",
      },
      modal: {
        closeAria: "Đóng biểu mẫu",
        eyebrow: "LUUM CONSULTATION",
        title: "Đăng ký khảo sát & nhận dự toán",
        subtitle:
          "Kỹ sư LUUM sẽ liên hệ xác nhận lịch đo đạc miễn phí tận nơi hoặc đón tiếp tại Showroom Cầu Giấy.",
      },
    },
  },

  ko: {
    metaTitle: "LUUM Vietnam — 한국산 순정 SMC 욕실 천장 & HIMPEL 복합 환풍기",
    header: {
      homeAria: "LUUM — 홈",
      navAria: "주요 메뉴",
      langAria: "언어 선택",
      openMenuAria: "메뉴 열기",
      closeMenuAria: "메뉴 닫기",
      cta: "무료 실측 예약",
      mobileCta: "무료 방문 실측 신청",
      hotlineLabel: "상담 전화",
      navLinks: [
        { label: "SMC 천장", href: "#tran-smc" },
        { label: "HIMPEL 제품", href: "#thiet-bi-himpel" },
        { label: "시공 사례", href: "#cong-trinh" },
        { label: "쇼룸", href: "#showroom" },
      ],
    },
    hero: {
      eyebrow: "KOREAN BATHROOM ARCHITECTURE · HANOI",
      title: "상쾌한 아침, 달라진 욕실에서 시작됩니다.",
      subtitleBeforeSmc: "한국산 ",
      subtitleSmc: "순정 SMC 욕실 천장",
      subtitleMiddle: "과 다기능 환기·난방 시스템 ",
      subtitleHimpel: "HIMPEL",
      subtitleAfter: "의 결합 — 단 하루 만에 깔끔하게 시공을 마무리합니다.",
      primaryCta: "무료 방문 실측 신청",
      secondaryCta: "시공 전후 변화 보기",
      videoAria: "LUUM 브랜드 스토리 세로형 영상",
    },
    painPoints: {
      eyebrow: "03 / 베트남 욕실의 일상적인 불편함",
      title: "매일 사용하는 욕실, 이런 불편함을 겪고 계신가요?",
      subtitle:
        "베트남 북부의 고온다습한 기후와 기존 석고보드 천장 구조는 사용 2~3년 만에 빠른 노후화와 변색을 유발합니다.",
      items: [
        {
          code: "01",
          label: "습기·곰팡이",
          title: "시간이 지날수록 누렇게 변색되고 들뜨는 석고 천장",
          description:
            "매일 쌓이는 뜨거운 수증기가 석고보드 내부로 스며들어 얼룩, 검은 곰팡이, 도장 들뜸 현상이 발생합니다.",
          detail: "욕실 평균 습도 상시 85% 이상",
        },
        {
          code: "02",
          label: "답답함·소음",
          title: "빠지지 않는 습기와 냄새, 시끄러운 구형 환풍기",
          description:
            "기존 환풍기는 소음만 크고 배기력이 약해 습기와 악취를 제대로 배출하지 못해 거울 김 서림과 바닥 미끄러움을 유발합니다.",
          detail: "사용 1~2년 후 배기 풍량 급격히 저하",
        },
        {
          code: "03",
          label: "유지보수 불편",
          title: "천장 내부 배관 및 설비 점검의 어려움",
          description:
            "기존 석고 천장 점검구는 테두리가 투박하고 처지기 쉬우며, 배관·온수기·전기 설비 점검 시 공간이 부족합니다.",
          detail: "보수 시 천장 절개 및 재시공 필요",
        },
      ],
    },
    beforeAfter: {
      eyebrow: "04 / 시공 전·후 직관적 비교",
      title: "단 하루의 시공으로 욕실 천장이 완전히 달라집니다.",
      subtitle:
        "슬라이더를 좌우로 드래그해 습기와 곰팡이로 노후된 기존 천장과 순정 SMC + HIMPEL 시공 후의 변화를 직접 비교해 보세요.",
      sliderAria: "욕실 리모델링 전후 비교 슬라이더",
      afterAlt: "시공 후 — LUUM 순정 SMC 천장 및 HIMPEL 시스템",
      beforeAlt: "시공 전 — 변색되고 곰팡이가 핀 기존 석고 천장",
      beforeBadge: "시공 전 (BEFORE)",
      afterBadge: "시공 후 (SMC 천장 + HIMPEL)",
      metrics: [
        { value: "01 Day", label: "하루 만에 깔끔한 원데이 시공" },
        { value: "100%", label: "완벽한 방습·방수 및 변색 방지" },
        { value: "100% Korea", label: "한국 정품 자재 직수입 시공" },
      ],
    },
    blueprint: {
      headerTitle: "ARCHITECTURAL BLUEPRINT · MODEL BD1 + LB",
      headerUnit: "UNIT: MM · SCALE 1:20",
      svgAria:
        "SMC 천장 메인 패널 BD1 1350 x 1850 mm, 히든 점검구 750 x 900 mm 및 간접조명 박스 LB 110 x 1850 x 90 mm 설계 도면",
      svgAccessDoorLabel: "히든 점검구 (HIDDEN ACCESS)",
      svgLbLabel: "간접조명 박스 LB · 110 × 1850 × 90 mm",
      eyebrow: "05 / 한국 순정 SMC 건축 자재 기준",
      title: "순정 SMC 천장 & 히든 점검구 일체형 BD1.",
      subtitle:
        "서울의 프리미엄 아파트 단지에 널리 적용되는 LUUM 순정 SMC 천장 시스템은 미니멀한 디자인을 유지하면서 습기와 설비 유지보수 문제를 완벽하게 해결합니다.",
      hotspots: {
        bd1: {
          code: "BD1",
          name: "순정 SMC 메인 천장 패널",
          dimensions: "1350 × 1850 mm",
          description:
            "한국 직수입 순정 SMC 복합 소재로 일체 성형되어 고급스러운 무광 평면 질감을 구현하며, 100% 방수·방습 및 변색 방지 성능을 제공합니다.",
        },
        access: {
          code: "ACCESS DOOR",
          name: "히든 프레임 일체형 점검구",
          dimensions: "750 × 900 mm",
          description:
            "BD1 메인 패널과 자연스럽게 이어지는 초슬림 라인 설계로, 천장 훼손 없이 가볍게 밀어 올려 배관과 온수기를 간편하게 점검할 수 있습니다.",
        },
        lb: {
          code: "LB COVE",
          name: "간접조명 박스 LB",
          dimensions: "110 × 1850 × 90 mm",
          description:
            "벽면을 따라 흐르는 건축적 간접 LED 조명 라인이 눈부심 없이 은은하게 퍼져 한국 부티크 호텔 같은 여유로운 공간감을 완성합니다.",
        },
        himpel: {
          code: "HIMPEL CUTOUT",
          name: "HIMPEL 환기·난방기 매립부",
          dimensions: "HIMPEL Korea 정밀 규격",
          description:
            "SMC 패널에 정밀 타공하여 HIMPEL ZEROC 또는 NOVA 기기를 천장면과 평탄하게 매립 시공, 기밀성과 미관을 극대화합니다.",
        },
      },
      highlights: [
        {
          title: "LUUM Korea 순정 SMC 복합 소재",
          desc: "재생 원료나 포름알데히드 없이 고온·고압 성형되어 뜨거운 수증기에도 변형이나 황변이 발생하지 않습니다.",
        },
        {
          title: "이음매 없는 미니멀 평면 마감",
          desc: "틈새가 드러나는 일반 PVC 리빙보드와 달리 매끈하고 일체감 있는 고급 건축 천장 라인을 완성합니다.",
        },
        {
          title: "750 × 900 mm 와이드 히든 점검구",
          desc: "천장 위 설비를 점검하기에 충분한 크기를 확보하면서도 아래에서는 테두리가 보이지 않도록 정교하게 숨겼습니다.",
        },
      ],
      specMainPanelLabel: "메인 패널 규격",
      specLbLabel: "간접조명 박스 LB",
      customFitNote:
        "아파트·빌라·단독주택 등 모든 욕실 평면에 맞춰 현장 맞춤 시공이 가능합니다.",
    },
    himpel: {
      eyebrow: "06 / HIMPEL KOREA 환기 · 난방 시스템",
      title: "우리 집 욕실 환경에 맞는 최적의 공기 케어 솔루션.",
      subtitle:
        "HIMPEL은 대한민국 대표 욕실 환기 가전 브랜드로, 저소음 운전과 슬림한 매립형 디자인으로 LUUM SMC 천장과 완벽하게 조화를 이룹니다.",
      zeroc: {
        tier: "스탠다드 패키지",
        name: "HIMPEL ZEROC",
        code: "HV3-80X",
        description:
          "일상적인 욕실 환기와 냄새 배출에 최적화된 모델입니다. 미니멀한 평면 그릴 디자인과 저소음 고효율 모터로 쾌적한 욕실 공기를 유지합니다.",
        features: [
          "강력한 배기력으로 습기와 악취를 신속하게 배출",
          "고정압 저소음 모터 적용 — 야간에도 조용한 운전",
          "역류 방지 댐퍼(Backdraft Damper) 내장으로 배관 냄새 차단",
          "매일 상시 사용에도 부담 없는 뛰어난 에너지 절감 효율",
        ],
        specs: [
          { label: "모델명", value: "HV3-80X" },
          { label: "주요 기능", value: "고효율 정음 환기 & 탈취" },
          { label: "추천 공간", value: "공용 욕실, 조용한 환기가 필요한 아파트" },
        ],
        cta: "ZEROC 구성 견적 받기",
        planNote: "SMC 천장 + HIMPEL ZEROC (HV3-80X) 상담 요청",
      },
      nova: {
        tier: "프리미엄 복합 패키지",
        recommendedBadge: "추천 모델",
        name: "HIMPEL NOVA",
        code: "FHD2-C150P",
        descriptionBefore: "단 하나의 매립형 기기에 ",
        descriptionStrong: "4-in-1 복합 기능",
        descriptionAfter:
          "을 담아, 추운 겨울에는 따뜻하게, 장마철·우기에는 보송하게 사계절 내내 쾌적한 욕실을 만들어 드립니다.",
        pillars: [
          { title: "즉각적인 온풍 난방", sub: "겨울철 부드러운 PTC 온풍" },
          { title: "제습·미끄럼 방지", sub: "빠른 바닥 건조 & 곰팡이 억제" },
          { title: "헤어·바디 건조", sub: "샤워 후 쾌적한 온풍 케어" },
          { title: "강력한 정음 환기", sub: "냄새와 습기를 조용히 배출" },
        ],
        specs: [
          { label: "모델명", value: "FHD2-C150P" },
          {
            label: "난방 기술",
            value: "눈부심 없는 안전한 PTC 세라믹 온풍 방식",
          },
          {
            label: "추천 공간",
            value: "안방 욕실, 어린 자녀 및 어르신이 있는 가정",
          },
        ],
        cta: "NOVA 구성 견적 받기",
        planNote: "SMC 천장 + HIMPEL NOVA (FHD2-C150P) 상담 요청",
      },
    },
    scopePricing: {
      eyebrow: "07 / 투명한 시공 범위 및 견적 기준",
      title: "항목별 명확한 구분 — 숨겨진 추가 비용 없음.",
      subtitle:
        "현장 무료 실측 후 욕실 면적과 선택 사양에 따라 항목별 상세 견적을 투명하게 안내합니다.",
      includedTitle: "기본 시공 패키지 포함 항목",
      includedBadge: "기본 포함",
      includedItems: [
        {
          code: "INC-01",
          title: "방문 무료 레이저 실측 및 진단",
          detail: "기존 천장 상태, 배기 덕트 및 전기 배선 현황 정밀 점검 (무료).",
        },
        {
          code: "INC-02",
          title: "보양 작업 및 기존 천장 깔끔 철거",
          detail: "위생도기·유리 파티션 철저 보양 후 기존 천장 철거 및 폐기물 정리.",
        },
        {
          code: "INC-03",
          title: "천장 내부 안전 전기 배선 시공",
          detail: "LED 조명 및 환기·난방기 전용 전원 라인 안전 결선 작업.",
        },
        {
          code: "INC-04",
          title: "순정 SMC 천장 시스템 일체 시공",
          detail: "히든 점검구 포함 BD1 메인 패널, 전용 프레임 및 사이드 패널 마감.",
        },
      ],
      optionalTitle: "선택 사양별 별도 구성 항목",
      optionalBadge: "선택 옵션",
      optionalItems: [
        {
          code: "OPT-01",
          title: "한국 정품 HIMPEL 환풍기·복합기",
          detail:
            "스탠다드 HIMPEL ZEROC (HV3-80X) 또는 프리미엄 HIMPEL NOVA (FHD2-C150P) 중 선택.",
        },
        {
          code: "OPT-02",
          title: "간접조명 박스 LB (110 × 1850 × 90 mm)",
          detail:
            "벽면을 부드럽게 비추는 건축적 간접 조명으로 욕실의 품격을 높여줍니다.",
        },
        {
          code: "OPT-03",
          title: "IP44+ 방습 매립 LED 조명 시스템",
          detail: "욕실 면적에 맞춘 적정 수량 및 색온도(3000K / 4000K) 맞춤 배치.",
        },
      ],
      quoteTurnaround: "실측 후 24시간 내 견적 안내.",
      cta: "상세 견적 받아보기",
      modalNeed: "욕실 맞춤 상세 견적 요청",
    },
    process: {
      eyebrow: "08 / 표준 서비스 프로세스",
      title: "간결한 05단계 — 단 하루 만에 완성됩니다.",
      steps: [
        {
          step: "01",
          title: "상담 접수",
          description: "고객 니즈와 욕실 면적을 확인하고 적합한 구성을 1차 안내합니다.",
        },
        {
          step: "02",
          title: "무료 방문 실측",
          description: "LUUM 엔지니어가 직접 방문해 레이저 실측 및 현장 점검을 진행합니다.",
        },
        {
          step: "03",
          title: "설계 및 견적 제안",
          description: "BD1·LB 조명·HIMPEL 배치안과 투명한 항목별 견적서를 제공합니다.",
        },
        {
          step: "04",
          title: "01일 원데이 시공",
          description: "철저한 보양 후 철거부터 설치·정리까지 먼지 없이 하루 만에 완료합니다.",
        },
        {
          step: "05",
          title: "검수 및 정품 보증",
          description: "기기 작동 테스트를 함께 확인하고 정품 품질 보증을 등록합니다.",
        },
      ],
    },
    projectsShowroom: {
      projectsEyebrow: "09 / 하노이 실제 시공 사례",
      projectsTitle: "LUUM과 함께 달라진 하노이의 욕실들.",
      projectsSubtitle:
        "각 시공 사례를 클릭해 SMC 천장 구성, HIMPEL 기기 사양 및 실제 소요 시간을 확인해 보세요.",
      viewDetail: "시공 상세 보기",
      projects: [
        {
          id: "starlake-tay-ho",
          code: "PRJ-HN01",
          title: "스타레이크 서호 아파트 (Starlake)",
          location: "하노이 서호구 (Tay Ho)",
          tags: ["하노이", "SMC 천장 + Himpel Nova"],
          image: "/images/project-1.jpg",
          area: "4.6 m²",
          duration: "06시간 시공",
          config: "BD1 메인 패널 + LB 간접조명 박스 + HIMPEL NOVA (FHD2-C150P)",
          summary:
            "습기로 변색된 기존 석고 천장을 매끈한 순정 SMC 천장과 따뜻한 간접조명 시스템으로 전면 교체했습니다.",
          challenge:
            "창문이 없는 안방 욕실 특성상 겨울철 한기가 심하고, 샤워 후 유리 파티션과 천장에 물방울이 오래 맺히는 문제가 있었습니다.",
          solution:
            "히든 점검구 일체형 BD1 패널과 트래버틴 타일 벽면 라인의 LB 간접조명을 설치하고, HIMPEL NOVA 4-in-1으로 즉각 난방 및 10분 쾌속 제습을 구현했습니다.",
        },
        {
          id: "vinhomes-smart-city",
          code: "PRJ-HN02",
          title: "더 캐노피 — 빈홈 스마트시티",
          location: "하노이 남뜨리엠구 (Nam Tu Liem)",
          tags: ["하노이", "SMC 천장 + Himpel Zeroc"],
          image: "/images/project-2.jpg",
          area: "3.8 m²",
          duration: "05시간 시공",
          config: "BD1 메인 패널 + LB 간접조명 박스 + HIMPEL ZEROC (HV3-80X)",
          summary:
            "기본형 아파트 욕실을 저소음 환기 성능과 미니멀한 한국형 건축 천장으로 업그레이드했습니다.",
          challenge:
            "기본 설치된 환풍기의 야간 소음이 크고, 샤워 부스 주변 석고보드 천장 도장이 들뜨기 시작했습니다.",
          solution:
            "완벽 방습 순정 SMC 천장으로 교체하고, 정숙한 운전의 HIMPEL ZEROC과 눈이 편안한 간접 LED 조명을 조화롭게 시공했습니다.",
        },
        {
          id: "ciputra-nam-thang-long",
          code: "PRJ-HN03",
          title: "시푸트라 남탕롱 빌라 (Ciputra)",
          location: "하노이 박뜨리엠구 (Bac Tu Liem)",
          tags: ["하노이", "SMC 천장 + Himpel Nova"],
          image: "/images/project-3.jpg",
          area: "6.2 m²",
          duration: "01일 완료",
          config: "확장형 SMC BD1 시스템 + LB 조명 2조 + HIMPEL NOVA",
          summary:
            "어르신과 어린 자녀가 함께 사용하는 가족 욕실에 안전한 온풍 난방과 미끄럼 방지 건조 환경을 구축했습니다.",
          challenge:
            "눈부신 할로겐 히터를 대체할 안전한 난방 솔루션과 중앙 온수 설비 점검이 용이한 천장 구조가 필요했습니다.",
          solution:
            "설비 밸브 하단에 750 × 900 mm 히든 점검구를 배치하고, HIMPEL NOVA 대류 온풍 난방 및 바닥 건조 기능으로 사계절 안전한 욕실을 완성했습니다.",
        },
      ],
      modalCloseAria: "시공 상세 닫기",
      modalAreaLabel: "시공 면적",
      modalDurationLabel: "소요 시간",
      modalConfigLabel: "적용 구성",
      modalChallengeLabel: "기존 현황 및 과제",
      modalSolutionLabel: "LUUM 건축 솔루션",
      modalFullConfigPrefix: "상세 구성:",
      modalPrompt: "비슷한 사양으로 리모델링을 원하시나요?",
      modalCta: "동일 구성 실측 예약",
      modalNeedPrefix: "유사 시공 상담 요청:",
      showroomEyebrow: "EXPERIENCE SHOWROOM · HANOI",
      showroomTitle: "순정 SMC 질감과 HIMPEL의 따뜻한 바람을 직접 체험하세요.",
      showroomSubtitle:
        "하노이 꺼우저이(Cau Giay)에 위치한 LUUM 쇼룸에서 순정 SMC 천장 표면, BD1 히든 점검구 개폐 방식, HIMPEL 기기의 저소음 작동 성능을 직접 확인하실 수 있습니다.",
      addressLabel: "쇼룸 주소",
      addressValue:
        "하노이 꺼우저이구 옌호아동 남쭝옌 신도시 A10 구역 12D (12D, Lot A10, Nam Trung Yen, Cau Giay, Hanoi)",
      hoursLabel: "운영 시간",
      hoursValue: "매일 08:30 – 18:00 (사전 예약 시 운영 시간 외 방문 가능)",
      bookVisitCta: "쇼룸 방문 체험 예약",
      mapsCta: "Google 지도 길찾기",
      showroomImgAlt: "하노이 꺼우저이 남쭝옌 LUUM SMC 천장 및 HIMPEL 체험 쇼룸",
      showroomBadgeTitle: "NAM TRUNG YEN · CAU GIAY",
      showroomBadgeDesc:
        "실제 BD1 천장 모델, LB 간접조명 박스 및 작동 중인 HIMPEL NOVA를 직접 체험할 수 있습니다.",
      trustBadges: [
        { title: "한국 정품 C/O 인증", sub: "100% 정식 수입 자재" },
        { title: "공식 품질 보증", sub: "SMC 5년 · HIMPEL 24개월" },
        { title: "LUUM 전담 시공팀", sub: "한국 표준 기술 교육 이수" },
      ],
    },
    faq: {
      eyebrow: "자주 묻는 질문 (FAQ)",
      title: "리모델링 전 궁금한 점을 미리 확인하세요.",
      subtitle:
        "하노이 거주 고객님들이 기존 석고 천장에서 순정 SMC 천장 및 HIMPEL 시스템으로 교체할 때 가장 자주 문의하시는 내용입니다.",
      items: [
        {
          question:
            "SMC 천장 + HIMPEL 리모델링 시공 시 먼지가 많이 나거나 일상생활에 지장이 있나요?",
          answer:
            "전혀 걱정하지 않으셔도 됩니다. LUUM 시공팀은 기존 천장 철거 전 모든 위생도기, 바닥, 유리 파티션을 철저히 보양합니다. 사전 실측 데이터에 맞춰 정밀 가공된 SMC 패널을 설치하므로 먼지와 소음이 최소화되며, 단 하루 만에 완료되어 당일 저녁 바로 욕실을 사용하실 수 있습니다.",
        },
        {
          question:
            "순정 SMC 소재는 일반 석고보드나 PVC 천장과 무엇이 다른가요?",
          answer:
            "LUUM Korea에서 직수입하는 순정 SMC(Sheet Molding Compound)는 포름알데히드가 없는 고온·고압 성형 복합 소재로 방수·내열성이 뛰어납니다. 이음매가 드러나는 PVC나 쉽게 곰팡이가 피는 석고보드와 달리, 고급 건축 마감 같은 매끈한 평면을 유지하며 수십 년간 변색이나 변형이 없습니다.",
        },
        {
          question:
            "750 × 900 mm 히든 점검구는 유지보수 시 쉽게 열 수 있나요?",
          answer:
            "네, 매우 간편합니다. BD1 메인 패널과 평탄하게 일체화된 히든 구조로, 배관·온수기·LED 전원 장치 점검이 필요할 때 나사를 풀거나 천장을 손상시킬 필요 없이 가볍게 위로 밀어 올리기만 하면 바로 점검할 수 있습니다.",
        },
        {
          question:
            "우리 집 욕실 크기가 1350 × 1850 mm와 달라도 시공이 가능한가요?",
          answer:
            "가능합니다. BD1 메인 패널(1350 × 1850 mm)에 전용 사이드 패널과 LB 간접조명 박스를 조합하여 아파트, 빌라, 단독주택 등 모든 욕실 규격에 맞게 정밀 맞춤 시공합니다. LUUM 엔지니어가 무료 방문 실측을 통해 정확한 도면을 제안해 드립니다.",
        },
        {
          question: "SMC 자재와 HIMPEL 기기의 보증 정책은 어떻게 되나요?",
          answer:
            "모든 순정 SMC 천장 패널과 HIMPEL 환기·난방 기기는 원산지 증명서(C/O)를 갖춘 한국 정품 직수입 제품입니다. BANDI 유한회사(LUUM 브랜드)에서 HIMPEL 기기 24개월, SMC 천장 구조 및 표면 5년 공식 품질 보증을 제공합니다.",
        },
      ],
    },
    leadFooter: {
      eyebrow: "10 / 무료 방문 실측 신청",
      title: "우리 집 욕실의 품격을 높이는 첫걸음을 시작하세요.",
      subtitle:
        "연락처를 남겨주시면 LUUM 전담 엔지니어가 실제 욕실 구조에 가장 적합한 SMC BD1, LB 간접조명 및 HIMPEL 구성을 친절히 상담해 드립니다.",
      hotlineLabel: "직통 상담 전화",
      showroomLabel: "체험 쇼룸 위치",
      showroomAddress:
        "하노이 꺼우저이구 옌호아동 남쭝옌 신도시 A10 구역 12D",
      form: {
        fullNameLabel: "성함 *",
        fullNamePlaceholder: "홍길동",
        phoneLabel: "연락처 *",
        phonePlaceholder: "09xx xxx xxx",
        regionLabel: "지역 선택",
        regions: ["하노이", "하이퐁", "박닌", "기타 지역"],
        needLabel: "신청 유형",
        needs: ["무료 방문 실측 신청", "쇼룸 방문 체험 예약"],
        notePrefix: "선택 구성 메모:",
        submittingText: "접수 중입니다...",
        submitText: "무료 상담 및 실측 신청하기",
        privacyNote:
          "개인정보는 상담 목적 외 사용하지 않습니다 · 방문 실측 100% 무료.",
        toastTitle: "신청이 완료되었습니다",
        toastCloseAria: "알림 닫기",
        buildSuccessMsg: (name, region) =>
          `${name}님(${region})의 상담 신청이 접수되었습니다 — LUUM 엔지니어가 15분 내에 연락드리겠습니다.`,
      },
      footer: {
        companyName: "BANDI 유한회사 (CÔNG TY TNHH BANDI)",
        companyDesc:
          "베트남 내 한국산 순정 SMC 욕실 천장 건축 솔루션 및 HIMPEL 다기능 환기·난방 시스템 정품 수입·시공 전문 기업.",
        menuLabel: "메뉴",
        contactLabel: "연락처 & 쇼룸",
        addressFull:
          "하노이 꺼우저이구 옌호아동 남쭝옌 신도시 A10 구역 12D (12D, Lot A10, Nam Trung Yen, Yen Hoa, Cau Giay, Hanoi)",
        hotlinePrefix: "상담 전화:",
        copyrightSuffix: "CÔNG TY TNHH BANDI. All Rights Reserved.",
        tagline: "KOREAN BATHROOM ARCHITECTURE · SMC & HIMPEL",
      },
      mobileBar: {
        callPrefix: "전화",
        surveyCta: "무료 실측 신청",
      },
      modal: {
        closeAria: "창 닫기",
        eyebrow: "LUUM CONSULTATION",
        title: "무료 실측 및 상세 견적 신청",
        subtitle:
          "LUUM 엔지니어가 연락드려 무료 방문 실측 일정 또는 꺼우저이 쇼룸 방문 예약을 확정해 드립니다.",
      },
    },
  },
};
