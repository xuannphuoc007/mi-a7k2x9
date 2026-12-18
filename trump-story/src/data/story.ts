import type { L } from "@/lib/i18n";

const v = (vi: string, en: string): L => ({ vi, en });

/* ------------------------------------------------------------------ */
/* Props: the objects lying on the card table. Coordinates are local   */
/* to a 1000 × 640 cluster; one cluster per screen.                    */
/* ------------------------------------------------------------------ */
type B = { x: number; y: number; r?: number };
export type Prop =
  | (B & { t: "photo"; w: number; cap: L; img?: string; tape?: boolean })
  | (B & { t: "coin"; img: string; d: number; tag?: L; red?: boolean })
  | (B & { t: "token"; label: string; d: number; c: string; tag?: L; red?: boolean; dark?: boolean })
  | (B & { t: "chips"; stacks: { n: number; c: string }[]; label?: L; red?: boolean })
  | (B & { t: "receipt"; w: number; head: L; rows: { k: L; v: L; red?: boolean }[]; total?: { k: L; v: L } })
  | (B & { t: "clip"; w: number; kicker: L; head: L })
  | (B & { t: "phone"; who: string; initials: string; time: L; text: L; note: L })
  | (B & { t: "invite"; w: number; head: L; big: L; sub: L })
  | (B & { t: "chart"; w: number; h?: number; pts: number[]; from: L; to: L; title?: L; red?: boolean })
  | (B & { t: "doc"; w: number; head: L; lines: L[]; hl?: L; stamp?: L })
  | (B & { t: "tent"; big: L; sub: L; red?: boolean; w?: number })
  | (B & { t: "note"; text: L; w?: number; napkin?: boolean })
  | (B & { t: "bills"; label: L })
  | (B & { t: "arrow"; x2: number; y2: number; bend?: number; label?: L; red?: boolean })
  | (B & { t: "stamp"; text: L; size?: number })
  | (B & { t: "gauge"; w: number; from: string; to: string; label: L })
  | (B & { t: "tv"; w: number; title: L; line: L })
  | (B & { t: "scales"; w: number; left: L; right: L; subL: L; subR: L })
  | (B & { t: "card"; w: number; idx: string; head: L; body: L; red?: boolean });

export type Fact = { k: L; v: L; red?: boolean };

export type Screen = {
  id: string;
  title: L;
  explain: L;
  facts: Fact[];
  note?: L;
  props: Prop[];
  /** camera box on wide screens (local coords), default whole cluster */
  box?: [number, number, number, number];
  /** camera box on phones: usually the hero prop */
  mbox?: [number, number, number, number];
};

export type Chapter = { id: string; card: L; name: L; rule: L; screens: Screen[] };

/* ------------------------------------------------------------------ */
/* Cover                                                               */
/* ------------------------------------------------------------------ */
export const cover = {
  kicker: v("SỰ KIỆN LỚN · 2025–2026", "BIG EVENT · 2025–2026"),
  title: v("Nhà cái luôn thắng", "The House Always Wins"),
  sub: v("Donald Trump, Elon Musk và sòng bạc crypto lớn nhất lịch sử.", "Donald Trump, Elon Musk and the biggest crypto casino in history."),
  why: v(
    "Người từng gọi Bitcoin là \u201ctrò lừa đảo\u201d trở thành tổng thống thân crypto nhất lịch sử Mỹ. Khoảng 2 triệu ví đã trả phí vào cửa. Mời ngồi vào bàn — 15 phút để bạn không thành người tiếp theo.",
    "The man who once called Bitcoin \u201ca scam\u201d became America's most crypto-friendly president. Some 2 million wallets paid the cover charge. Take a seat — 15 minutes so you aren't next.",
  ),
  marquee: v("AI CŨNG THẮNG*", "EVERYBODY WINS*"),
  small: v("*trừ khoảng 2 triệu ví đang lỗ", "*except roughly 2 million wallets now underwater"),
  scroll: v("Lăn chuột để ngồi vào bàn", "Scroll to take a seat"),
  props: [
    { t: "photo", x: 330, y: 20, w: 330, r: -2, img: "/trump.webp", cap: v("Ông chủ sòng", "The house"), tape: true },
    { t: "coin", x: 70, y: 300, d: 220, r: -14, img: "/trump-coin.png" },
    { t: "coin", x: 730, y: 330, d: 190, r: 12, img: "/melania-coin.png" },
    { t: "chips", x: 40, y: 60, stacks: [{ n: 9, c: "#caa43a" }, { n: 6, c: "#c23b2e" }] },
    { t: "token", x: 760, y: 70, d: 170, r: 8, label: "WLFI", c: "#1b1b1b" },
    { t: "coin", x: 610, y: 470, d: 130, r: -6, img: "/usd1.png" },
  ] as Prop[],
  mbox: [300, 10, 420, 520] as [number, number, number, number],
};

/* ------------------------------------------------------------------ */
/* Chapters                                                            */
/* ------------------------------------------------------------------ */
export const chapters: Chapter[] = [
  /* ============================ 1 ============================ */
  {
    id: "open",
    card: v("CHƯƠNG 1", "CHAPTER 1"),
    name: v("Mở cửa sòng", "The Doors Open"),
    rule: v("Khách vào cửa tự chịu rủi ro", "Guests enter at their own risk"),
    screens: [
      {
        id: "scam",
        title: v("Ông chủ sòng từng rất ghét bài bạc", "The house owner used to hate gambling"),
        explain: v(
          "Năm 2021, ông Trump nói Bitcoin \u201ctrông như một trò lừa đảo\u201d cạnh tranh với đồng đô la. Bốn năm sau, chính ông mở sòng.",
          "In 2021, Trump said Bitcoin \u201cjust seems like a scam\u201d competing with the dollar. Four years later, he opened the casino himself.",
        ),
        facts: [
          { k: v("2019", "2019"), v: v("Đăng bài: tiền mã hoá \u201ckhông phải tiền\u201d, giá trị \u201cdựa trên không khí\u201d.", "Posted that crypto is \u201cnot money\u201d, with value \u201cbased on thin air\u201d.") },
          { k: v("2024", "2024"), v: v("Quay xe toàn tập: hứa biến Mỹ thành \u201cthủ đô crypto của thế giới\u201d.", "Full U-turn: promised to make America \u201cthe crypto capital of the planet\u201d.") },
        ],
        note: v("Ở Vegas, đổi kèo giữa ván là bị mời ra ngoài. Ở đây thì được bầu làm chủ sòng.", "In Vegas, switching sides mid-hand gets you escorted out. Here it gets you the casino."),
        props: [
          { t: "clip", x: 60, y: 70, w: 470, r: -3, kicker: v("PHỎNG VẤN TRUYỀN HÌNH · 6/2021", "TV INTERVIEW · JUN 2021"), head: v("Trump: Bitcoin \u201ctrông như một trò lừa đảo\u201d", "Trump: Bitcoin \u201cjust seems like a scam\u201d") },
          { t: "phone", x: 620, y: 30, r: 5, who: "Donald J. Trump", initials: "DJT", time: v("11/7/2019", "Jul 11, 2019"), text: v("\u201cTôi không ưa Bitcoin… chúng không phải là tiền… giá trị dựa trên không khí.\u201d", "\u201cI am not a fan of Bitcoin… not money… based on thin air.\u201d"), note: v("Trích bài đăng thật, có lược", "Real post, excerpted") },
          { t: "stamp", x: 150, y: 470, r: -10, text: v("ĐÃ QUAY XE", "U-TURNED") },
        ],
        mbox: [50, 60, 500, 380],
      },
      {
        id: "campaign",
        title: v("Ứng viên hứa: nước Mỹ sẽ là thủ đô crypto", "The candidate promises a crypto capital"),
        explain: v(
          "Chiến dịch 2024 ôm trọn ngành crypto: nhận tiền quyên góp bằng coin, hứa luật thân thiện và một kho dự trữ Bitcoin.",
          "The 2024 campaign embraced crypto whole: coin donations, friendly rules, and a promised Bitcoin reserve.",
        ),
        facts: [
          { k: v("7/2024", "Jul 2024"), v: v("Phát biểu ở hội nghị Bitcoin, Nashville: hứa kho dự trữ Bitcoin quốc gia.", "Nashville Bitcoin conference: promises a national Bitcoin reserve.") },
          { k: v("Lời hứa", "The promise"), v: v("Thay chủ tịch SEC — \u201ctrọng tài khó tính\u201d — bằng người thân thiện hơn. Lời hứa này được giữ.", "Replace the strict SEC referee with a friendlier one. This promise was kept.") },
        ],
        props: [
          { t: "doc", x: 70, y: 40, w: 430, r: -2, head: v("LỜI HỨA TRANH CỬ · 2024", "CAMPAIGN PROMISES · 2024"), lines: [v("Kho dự trữ Bitcoin quốc gia", "A national Bitcoin reserve"), v("Thay chủ tịch SEC", "Replace the SEC chair"), v("Mỹ = thủ đô crypto thế giới", "America = crypto capital")], hl: v("Nhận quyên góp bằng crypto", "Crypto donations accepted"), stamp: v("ĐÃ HỨA", "PROMISED") },
          { t: "tent", x: 600, y: 60, big: v("7/2024", "7/2024"), sub: v("Hội nghị Bitcoin · Nashville", "Bitcoin conference · Nashville") },
          { t: "coin", x: 640, y: 300, d: 200, r: 10, img: "/btc.svg" },
          { t: "bills", x: 150, y: 470, r: 4, label: v("TIỀN VẬN ĐỘNG", "CAMPAIGN CASH") },
        ],
        mbox: [60, 30, 450, 470],
      },
      {
        id: "launch",
        title: v("Ba ngày trước nhậm chức, chủ sòng phát hành coin riêng", "Three days before the oath, the owner mints his own chips"),
        explain: v(
          "Ngày 17/1/2025, coin $TRUMP ra mắt. Hai ngày sau giá chạm ~75 USD — và 80% lượng coin nằm trong tay các công ty của nhà phát hành.",
          "On Jan 17, 2025, the $TRUMP coin launched. Two days later it touched ~$75 — with 80% of the supply held by the issuer's own companies.",
        ),
        facts: [
          { k: v("80%", "80%"), v: v("800 triệu trên 1 tỷ coin thuộc CIC Digital và Fight Fight Fight — hai công ty liên hệ Trump, mở khoá dần trong 3 năm.", "800m of 1bn coins sit with CIC Digital and Fight Fight Fight, two Trump-linked firms, unlocking over 3 years."), red: true },
          { k: v("Điều khoản", "Terms"), v: v("Người mua phải cam kết không tham gia kiện tập thể chống dự án.", "Buyers must waive the right to join class actions against the project."), red: true },
        ],
        note: v("Sòng mở cửa trước giờ tuyên thệ. Khách đã xếp hàng kín cửa.", "The casino opened before the swearing-in. The queue was already around the block."),
        props: [
          { t: "coin", x: 50, y: 80, d: 320, r: -8, img: "/trump-coin.png", tag: v("17/1/2025", "Jan 17, 2025") },
          { t: "chart", x: 430, y: 30, w: 530, pts: [8, 12, 18, 30, 44, 61, 75], from: v("17/1", "Jan 17"), to: v("~75 $", "~$75"), title: v("$TRUMP · 48 GIỜ ĐẦU", "$TRUMP · FIRST 48 HOURS") },
          { t: "doc", x: 470, y: 330, w: 430, r: 3, head: v("PHÂN BỔ 1 TỶ COIN", "ALLOCATION · 1BN COINS"), lines: [v("CIC Digital + Fight Fight Fight: 80%", "CIC Digital + Fight Fight Fight: 80%"), v("Công chúng + thanh khoản: 20%", "Public + liquidity: 20%")], hl: v("Cấm người mua kiện tập thể", "Buyers waive class actions"), stamp: v("80%", "80%") },
        ],
        mbox: [40, 70, 380, 420],
      },
    ],
  },

  /* ============================ 2 ============================ */
  {
    id: "meme",
    card: v("CHƯƠNG 2", "CHAPTER 2"),
    name: v("Bàn memecoin", "The Memecoin Table"),
    rule: v("Nhà cái trả 1 ăn 20 — cho nhà cái", "House pays 20 to 1 — to the house"),
    screens: [
      {
        id: "melania",
        title: v("Một coin chưa đủ: Đệ nhất phu nhân ra coin thứ hai", "One coin wasn't enough: the First Lady mints a second"),
        explain: v(
          "Ngày 19/1/2025, $MELANIA ra mắt. Tiền người chơi chạy từ coin chồng sang coin vợ — $TRUMP rơi khoảng 40–50% trong vài giờ.",
          "On Jan 19, 2025, $MELANIA launched. Players' money ran from his coin to hers — $TRUMP fell about 40–50% within hours.",
        ),
        facts: [
          { k: v("19/1", "Jan 19"), v: v("$MELANIA ra mắt ngay giữa lúc $TRUMP còn đang sốt giá.", "$MELANIA launched while $TRUMP was still mid-frenzy.") },
          { k: v("−50%", "−50%"), v: v("$TRUMP mất gần nửa giá trị trong vài giờ sau thông báo.", "$TRUMP shed nearly half its value within hours of the announcement."), red: true },
        ],
        note: v("Bàn số 1 chưa kịp gom chip, nhà cái đã mở bàn số 2. Chuyên nghiệp.", "Table one hadn't even settled and the house opened table two. Professional."),
        props: [
          { t: "coin", x: 80, y: 150, d: 280, r: -10, img: "/trump-coin.png", tag: v("17/1", "Jan 17") },
          { t: "coin", x: 600, y: 120, d: 280, r: 8, img: "/melania-coin.png", tag: v("19/1", "Jan 19") },
          { t: "arrow", x: 300, y: 140, x2: 620, y2: 130, bend: -90, label: v("tiền chạy sang", "money runs over") },
          { t: "tent", x: 360, y: 450, big: v("−50%", "−50%"), sub: v("$TRUMP sau vài giờ", "$TRUMP within hours"), red: true },
        ],
        mbox: [60, 60, 860, 560],
      },
      {
        id: "libra",
        title: v("Đơn kiện: coin của phu nhân và coin Argentina có chung ê-kíp", "A lawsuit says: the First Lady's coin and Argentina's shared a crew"),
        explain: v(
          "Một vụ kiện tập thể ở Mỹ cáo buộc cùng một nhóm đứng sau ít nhất 15 token theo một kịch bản — gồm $MELANIA và $LIBRA, coin từng làm rung chuyển Argentina.",
          "A US class action alleges one crew ran at least 15 tokens on a single playbook — including $MELANIA and $LIBRA, the coin that rocked Argentina.",
        ),
        facts: [
          { k: v("15 token", "15 tokens"), v: v("Đơn kiện nêu tên Ben Chow (Meteora) và Hayden Davis (Kelsier); người nổi tiếng chỉ là \u201cđạo cụ\u201d mượn uy tín.", "The suit names Ben Chow (Meteora) and Hayden Davis (Kelsier); celebrities were \u201cprops\u201d lending credibility."), red: true },
          { k: v("30 tr $", "$30m"), v: v("Bubblemaps: ví của nhóm $MELANIA lặng lẽ bán khoảng 30 triệu USD coin.", "Bubblemaps: $MELANIA team wallets quietly sold about $30m of coins."), red: true },
          { k: v("Lưu ý", "Note"), v: v("Bà Melania không bị kiện. Các bị đơn chưa bị kết luận; một thẩm phán còn nghi ngờ khả năng thắng của bên kiện.", "Melania is not a defendant. Nothing is proven; one judge even doubted the plaintiffs' chances.") },
        ],
        note: v("Hai bàn ở hai châu lục, cùng một người chia bài. Theo đơn kiện thôi nhé.", "Two tables, two continents, same dealer. Allegedly."),
        props: [
          { t: "doc", x: 40, y: 40, w: 440, r: -3, head: v("ĐƠN KIỆN TẬP THỂ · HURLOCK v. KELSIER", "CLASS ACTION · HURLOCK v. KELSIER"), lines: [v("Bị đơn: Meteora, Ben Chow", "Defendants: Meteora, Ben Chow"), v("Bị đơn: Kelsier, Hayden Davis", "Defendants: Kelsier, Hayden Davis"), v("$MELANIA · $LIBRA · $ENRON · $TRUST…", "$MELANIA · $LIBRA · $ENRON · $TRUST…")], hl: v("≥15 token, cùng một kịch bản", "≥15 tokens, one playbook"), stamp: v("CÁO BUỘC", "ALLEGED") },
          { t: "coin", x: 560, y: 50, d: 200, r: 6, img: "/melania-coin.png" },
          { t: "token", x: 800, y: 110, d: 170, r: -8, label: "LIBRA", c: "#6fb0e8" },
          { t: "arrow", x: 700, y: 70, x2: 860, y2: 105, bend: -80, label: v("cùng ê-kíp?", "same crew?"), red: true },
          { t: "receipt", x: 600, y: 320, w: 320, r: 3, head: v("VÍ NHÓM $MELANIA", "$MELANIA TEAM WALLETS"), rows: [{ k: v("Bán lặng lẽ", "Quiet sales"), v: v("~30 tr $", "~$30m"), red: true }, { k: v("Giá đỉnh", "Peak"), v: v("13,73 $", "$13.73") }, { k: v("Sau đó", "Later"), v: v("−99%", "−99%"), red: true }] },
        ],
        mbox: [540, 40, 440, 580],
      },
      {
        id: "crash",
        title: v("Máy kéo dừng: hai coin bay 92% và 99%", "The reels stop: the two coins drop 92% and 99%"),
        explain: v(
          "Đến đầu 2026, $TRUMP mất ~92% và $MELANIA ~99% từ đỉnh. Gần 2 triệu ví đang lỗ tổng cộng 4,3 tỷ USD.",
          "By early 2026, $TRUMP was down ~92% and $MELANIA ~99% from their peaks. Nearly 2 million wallets sat on $4.3bn of losses.",
        ),
        facts: [
          { k: v("2 triệu", "2 million"), v: v("Số ví đang lỗ vì hai coin, theo CryptoRank (2/2026). Đa số là ví nhỏ.", "Wallets underwater on the two coins, per CryptoRank (Feb 2026). Mostly small ones."), red: true },
          { k: v("75 → <1 $", "$75 → <$1"), v: v("Một coin $TRUMP mua ở đỉnh 75 USD, đến cuối 2026 còn chưa đầy 1 USD.", "A $TRUMP bought at the $75 peak was worth under $1 by late 2026."), red: true },
        ],
        props: [
          { t: "chart", x: 40, y: 50, w: 560, h: 330, pts: [75, 52, 38, 21, 14, 9, 11, 6, 4, 2.5, 1.2, 0.9], from: v("1/2025: 75 $", "Jan 2025: $75"), to: v("<1 $", "<$1"), title: v("$TRUMP · 2025 → 2026", "$TRUMP · 2025 → 2026"), red: true },
          { t: "tent", x: 660, y: 40, big: v("−92%", "−92%"), sub: v("$TRUMP từ đỉnh", "$TRUMP from peak"), red: true },
          { t: "tent", x: 660, y: 250, big: v("−99%", "−99%"), sub: v("$MELANIA từ đỉnh", "$MELANIA from peak"), red: true },
          { t: "note", x: 140, y: 430, r: -4, text: v("≈ 2 triệu ví đang lỗ ≈ 4,3 tỷ $", "≈ 2 million wallets down ≈ $4.3bn") },
        ],
        mbox: [640, 30, 320, 430],
      },
      {
        id: "ratio",
        title: v("Cứ 1 đô nhà cái thắng, người chơi mất 20 đô", "For every dollar the house won, players lost twenty"),
        explain: v(
          "45 ví vào sớm lãi 1,2 tỷ USD. Nhà phát hành thu thêm ít nhất 635 triệu USD từ coin, theo chính bản kê khai tài sản của tổng thống.",
          "45 early wallets made $1.2bn. The issuer collected at least another $635m from the coin, per the president's own financial disclosure.",
        ),
        facts: [
          { k: v("635 tr $", "$635m"), v: v("Thu nhập từ coin $TRUMP trong kê khai tài sản công bố 6/2026.", "Meme-coin income in the June 2026 financial disclosure.") },
          { k: v("2,7 tỷ $", "$2.7bn"), v: v("Token của nhóm phát hành còn khoá đến 2028 — ván chót vẫn chưa chia bài.", "Issuer tokens stay locked until 2028 — the final hand hasn't been dealt."), red: true },
        ],
        note: v("Đừng buồn nếu bạn lỗ. Về mặt thống kê, bạn có 2 triệu người bạn.", "Don't feel bad about losing. Statistically, you have two million friends."),
        props: [
          { t: "chips", x: 70, y: 60, stacks: [{ n: 13, c: "#caa43a" }, { n: 11, c: "#caa43a" }, { n: 12, c: "#caa43a" }], label: v("45 ví · +1,2 tỷ $", "45 wallets · +$1.2bn") },
          { t: "chips", x: 520, y: 330, stacks: [{ n: 2, c: "#c23b2e" }, { n: 1, c: "#c23b2e" }, { n: 2, c: "#c23b2e" }, { n: 1, c: "#c23b2e" }, { n: 1, c: "#c23b2e" }], label: v("~2 triệu ví · −4,3 tỷ $", "~2m wallets · −$4.3bn"), red: true },
          { t: "tent", x: 600, y: 40, big: v("1 : 20", "1 : 20"), sub: v("nhà cái thắng 1 · khách mất 20", "house wins 1 · players lose 20"), red: true },
          { t: "stamp", x: 100, y: 470, r: -9, text: v("NHÀ CÁI THẮNG", "THE HOUSE WINS") },
        ],
        mbox: [40, 30, 920, 580],
      },
    ],
  },

  /* ============================ 3 ============================ */
  {
    id: "vip",
    card: v("CHƯƠNG 3", "CHAPTER 3"),
    name: v("Phòng VIP", "The VIP Room"),
    rule: v("Ghế ngồi tính theo số coin", "Seats priced in coins"),
    screens: [
      {
        id: "unlock",
        title: v("Đúng tuần mở khoá coin của nhóm phát hành, bữa tối xuất hiện", "The week the insiders' coins unlocked, a dinner appeared"),
        explain: v(
          "Ngày 18/4/2025, khoảng 40 triệu coin (~309 triệu USD) của nhóm phát hành đến hạn mở khoá. Năm ngày sau: \u201c220 người giữ nhiều nhất được ăn tối với Tổng thống\u201d. Giá vọt 58% trong một giờ.",
          "On Apr 18, 2025, about 40m insider coins (~$309m) came due to unlock. Five days later: \u201cthe top 220 holders dine with the President\u201d. The price jumped 58% in an hour.",
        ),
        facts: [
          { k: v("Ghế = coin", "Seat = coins"), v: v("Suất mời tính theo lượng coin nắm giữ bình quân — top 25 được tiếp riêng và tham quan.", "Seats ranked by average holdings — the top 25 got a private reception and tour."), red: true },
          { k: v("90 ngày", "90 days"), v: v("Dự án cũng thông báo phần coin đến hạn sẽ khoá thêm 90 ngày — đúng lúc giá đang cần đỡ.", "The project also said the coins due would stay locked 90 more days — just when the price needed propping.") },
        ],
        note: v("Đến hạn xả hàng thì mở tiệc. Trùng hợp kiểu này hiếm lắm, chắc vậy.", "Unlock week, party week. Surely a rare coincidence."),
        props: [
          { t: "receipt", x: 50, y: 50, w: 330, r: -3, head: v("LỊCH MỞ KHOÁ $TRUMP", "$TRUMP UNLOCK SCHEDULE"), rows: [{ k: v("Ngày", "Date"), v: v("18/4/2025", "Apr 18, 2025") }, { k: v("Số coin", "Coins"), v: v("40 triệu", "40 million") }, { k: v("Trị giá", "Value"), v: v("~309 tr $", "~$309m"), red: true }], total: { k: v("Chủ", "To"), v: v("CIC Digital & nhóm", "CIC Digital & team") } },
          { t: "invite", x: 480, y: 40, w: 450, r: 3, head: v("THƯ MỜI · CÔNG BỐ 23/4/2025", "INVITATION · ANNOUNCED APR 23, 2025"), big: v("Ăn tối cùng Tổng thống", "Dinner with the President"), sub: v("220 ghế cho người giữ nhiều $TRUMP nhất", "220 seats for the biggest $TRUMP holders") },
          { t: "arrow", x: 250, y: 500, x2: 540, y2: 360, bend: 70, label: v("5 ngày sau", "5 days later") },
          { t: "tent", x: 640, y: 420, big: v("+58%", "+58%"), sub: v("trong 1 giờ", "in one hour") },
        ],
        mbox: [460, 40, 490, 560],
      },
      {
        id: "guests",
        title: v("Hơn nửa số khách VIP nạp tiền từ sàn cấm người Mỹ", "Over half the VIP guests funded from exchanges barring Americans"),
        explain: v(
          "Public Citizen soi bảng xếp hạng: quá nửa số ví mua suất dự tiệc gắn với sàn không phục vụ khách Mỹ — tức nhiều khả năng là tiền nước ngoài mua ghế ngồi gần tổng thống.",
          "Public Citizen checked the leaderboard: over half the wallets were tied to exchanges that bar US customers — likely foreign money buying seats near a president.",
        ),
        facts: [
          { k: v("Khách #1", "Guest #1"), v: v("Justin Sun — người đã rót 75 triệu USD vào WLFI của gia đình; vụ kiện của SEC với ông được tạm dừng.", "Justin Sun — who put $75m into the family's WLFI; the SEC's case against him was paused."), red: true },
          { k: v("Xung đột", "Conflict"), v: v("Giới nghiên cứu đạo đức công vụ gọi đây là xung đột lợi ích chưa có tiền lệ.", "Ethics scholars call it a conflict of interest without precedent.") },
        ],
        props: [
          { t: "doc", x: 50, y: 40, w: 430, r: -2, head: v("BẢNG XẾP HẠNG KHÁCH MỜI", "GUEST LEADERBOARD"), lines: [v("#1 ······ Justin Sun", "#1 ······ Justin Sun"), v("#2 ······ ví ẩn danh", "#2 ······ anonymous"), v("#3 ······ ví ẩn danh", "#3 ······ anonymous"), v("#4 ······ ví ẩn danh", "#4 ······ anonymous")], hl: v(">50% ví gắn với sàn cấm khách Mỹ", ">50% wallets tied to US-barred exchanges"), stamp: v("VIP", "VIP") },
          { t: "coin", x: 580, y: 60, d: 180, r: 8, img: "/trx.svg", tag: v("Justin Sun · TRON", "Justin Sun · TRON") },
          { t: "tent", x: 590, y: 360, big: v(">50%", ">50%"), sub: v("ví nạp từ sàn cấm người Mỹ", "wallets via US-barred exchanges"), red: true },
        ],
        mbox: [40, 30, 450, 560],
      },
      {
        id: "dinner2",
        title: v("Bữa tối tiếp theo: món cũ, giá vé rẻ hơn 98%", "The next dinner: same menu, tickets 98% off"),
        explain: v(
          "Ngày 22/11/2026, lại một bữa tối cho holder — khi coin đã xuống dưới 1 USD. Lần này chỉ 130 ví đủ chuẩn ngồi vào bàn.",
          "On Nov 22, 2026, another holders' dinner — with the coin under $1. This time only 130 wallets qualified for a seat.",
        ),
        facts: [
          { k: v("130 ví", "130 wallets"), v: v("Số ví trên bảng xếp hạng chốt cho bữa tối cuối 2026, so với 220 suất năm 2025.", "Wallets on the closing leaderboard for the late-2026 dinner, versus 220 seats in 2025.") },
          { k: v("~0,9 $", "~$0.9"), v: v("Giá $TRUMP quanh ngày diễn ra bữa tối, theo The Block.", "$TRUMP's price around dinner day, per The Block."), red: true },
        ],
        note: v("Thực đơn không đổi. Chỉ có khoản lỗ của khách là được phục vụ trước.", "The menu hasn't changed. Only the guests' losses get served first."),
        props: [
          { t: "invite", x: 40, y: 60, w: 420, r: -4, head: v("BỮA TỐI #1 · 22/5/2025", "DINNER #1 · MAY 22, 2025"), big: v("220 ghế", "220 seats"), sub: v("$TRUMP quanh 14 $", "$TRUMP around $14") },
          { t: "invite", x: 530, y: 90, w: 420, r: 4, head: v("BỮA TỐI · 22/11/2026", "DINNER · NOV 22, 2026"), big: v("130 ví", "130 wallets"), sub: v("$TRUMP ~0,9 $", "$TRUMP ~$0.9") },
          { t: "tent", x: 380, y: 410, big: v("−98,8%", "−98.8%"), sub: v("so với đỉnh", "from the peak"), red: true },
        ],
        mbox: [30, 50, 940, 560],
      },
    ],
  },

  /* ============================ 4 ============================ */
  {
    id: "loudspeaker",
    card: v("CHƯƠNG 4", "CHAPTER 4"),
    name: v("Cái loa trong sòng", "The Casino Loudspeaker"),
    rule: v("Kết quả do loa quyết định", "Results decided by the loudspeaker"),
    screens: [
      {
        id: "reserve-post",
        title: v("Một bài đăng, coin bay 63%. Rồi rơi tự do.", "One post, a coin up 63%. Then straight back down."),
        explain: v(
          "Ngày 2/3/2025, một bài đăng của tổng thống nêu tên XRP, SOL, ADA cho \u201ckho dự trữ crypto\u201d. Bốn ngày sau, sắc lệnh thật chỉ có Bitcoin — ai đu đỉnh thì tự lo.",
          "On Mar 2, 2025, a presidential post named XRP, SOL and ADA for a \u201ccrypto reserve\u201d. Four days later the real order covered only Bitcoin — top buyers were on their own.",
        ),
        facts: [
          { k: v("Ai soạn?", "Who wrote it?"), v: v("Politico: bài đăng do người của hãng vận động hành lang có khách hàng là Ripple soạn sẵn; ông Trump \u201cnổi giận\u201d khi biết.", "Politico: drafted by staff at a lobbying firm whose clients include Ripple; Trump was \u201cfurious\u201d to learn it."), red: true },
          { k: v("200 tr $", "$200m"), v: v("Vài giờ trước bài đăng, một ví ẩn danh mở vị thế 50x trị giá 200 triệu USD — lãi khoảng 7 triệu USD trong một ngày.", "Hours before the post, an anonymous wallet opened $200m of 50x positions — about $7m profit in a day."), red: true },
        ],
        note: v("Người thường cần cả đội kéo giá. Ở đây chỉ cần một ngón tay cái.", "Mortals need a whole team to pump a price. Here it takes one thumb."),
        props: [
          { t: "phone", x: 50, y: 30, r: -3, who: "Donald J. Trump", initials: "DJT", time: v("2/3/2025", "Mar 2, 2025"), text: v("\u201c…Kho dự trữ crypto chiến lược gồm XRP, SOL và ADA.\u201d", "\u201c…a Crypto Strategic Reserve that includes XRP, SOL, and ADA.\u201d"), note: v("Trích bài đăng thật, có lược", "Real post, excerpted") },
          { t: "token", x: 420, y: 50, d: 160, r: -6, label: "ADA", c: "#2a5ada", tag: v("+63%", "+63%") },
          { t: "token", x: 600, y: 30, d: 160, r: 5, label: "SOL", c: "#7a3cf0", tag: v("+23%", "+23%") },
          { t: "token", x: 780, y: 60, d: 160, r: -3, label: "XRP", c: "#23292f", tag: v("+32%", "+32%") },
          { t: "doc", x: 450, y: 320, w: 430, r: 3, head: v("SẮC LỆNH · 6/3/2025", "EXECUTIVE ORDER · MAR 6, 2025"), lines: [v("Kho dự trữ: chỉ Bitcoin", "Reserve: Bitcoin only"), v("Không cơ chế mua XRP, SOL, ADA", "No mechanism to buy XRP, SOL, ADA")], stamp: v("ĐU ĐỈNH", "BAGHOLDER") },
        ],
        mbox: [400, 20, 580, 330],
      },
      {
        id: "greattime",
        title: v("Dìm cả chợ bằng thuế, hô \u201cmua đi\u201d, rồi quay xe", "Sink the market with tariffs, yell \u201cbuy\u201d, then U-turn"),
        explain: v(
          "Thuế quan 2/4 làm thị trường sập. 9:37 sáng 9/4, ông đăng \u201cTHIS IS A GREAT TIME TO BUY!!!\u201d — bốn tiếng sau tuyên bố hoãn thuế 90 ngày, thị trường bùng nổ. Ai biết trước, người đó thắng.",
          "The Apr 2 tariffs sank the market. At 9:37am on Apr 9 he posted \u201cTHIS IS A GREAT TIME TO BUY!!!\u201d — four hours later came the 90-day pause and a historic rally. Whoever knew first, won.",
        ),
        facts: [
          { k: v("SEC đâu?", "Where's the SEC?"), v: v("Schumer, Warren và các nghị sĩ yêu cầu SEC điều tra thao túng và nội gián — kể cả việc người nhà tổng thống có biết trước hay không.", "Schumer, Warren and colleagues asked the SEC to probe manipulation and insider trading — including whether the president's family knew in advance."), red: true },
          { k: v("\u201cDJT\u201d", "\u201cDJT\u201d"), v: v("Bài đăng ký tên \u201cDJT\u201d — vừa là tên viết tắt, vừa là mã cổ phiếu công ty truyền thông của chính ông.", "The post was signed \u201cDJT\u201d — his initials, and the ticker of his own media company.") },
          { k: v("Kết luận", "Finding"), v: v("Chưa có kết luận chính thức nào về thao túng.", "No official finding of manipulation to date.") },
        ],
        props: [
          { t: "phone", x: 60, y: 30, r: 3, who: "Donald J. Trump", initials: "DJT", time: v("9:37 · 9/4/2025", "9:37am · Apr 9, 2025"), text: v("\u201cTHIS IS A GREAT TIME TO BUY!!! DJT\u201d", "\u201cTHIS IS A GREAT TIME TO BUY!!! DJT\u201d"), note: v("Nguyên văn bài đăng", "Verbatim post") },
          { t: "tent", x: 450, y: 50, big: v("+4 giờ", "+4 hrs"), sub: v("13:18: hoãn thuế 90 ngày", "1:18pm: 90-day pause") },
          { t: "chart", x: 420, y: 290, w: 540, h: 280, pts: [100, 96, 91, 86, 83, 81, 80, 89, 93], from: v("2/4: thuế quan", "Apr 2: tariffs"), to: v("9/4: bật tăng", "Apr 9: rally"), title: v("CHỨNG KHOÁN MỸ · 4/2025 (minh hoạ)", "US STOCKS · APR 2025 (illustrative)") },
        ],
        mbox: [40, 20, 340, 600],
      },
      {
        id: "oct10",
        title: v("Đêm 10/10: một bài đăng, 19 tỷ đô bốc hơi", "The night of Oct 10: one post, $19bn gone"),
        explain: v(
          "20:50 (giờ quốc tế) ngày 10/10/2025, bài đăng doạ thuế 100% lên hàng Trung Quốc. Trong 24 giờ, khoảng 19 tỷ USD vị thế bị thanh lý — cú cháy tài khoản lớn nhất lịch sử crypto, 1,6 triệu tài khoản.",
          "At 20:50 UTC on Oct 10, 2025, a post threatened 100% tariffs on China. Within 24 hours about $19bn of positions were liquidated — crypto's largest wipeout, 1.6 million accounts.",
        ),
        facts: [
          { k: v("30 phút", "30 minutes"), v: v("Trước bài đăng, một ví mở short ~1,1 tỷ USD; lãi gần 200 triệu USD. Cả mạng tố \u201cđánh hơi tin trước\u201d — ví này phủ nhận.", "Before the post, one wallet opened ~$1.1bn of shorts and made nearly $200m. Front-running was alleged — the wallet denies it."), red: true },
          { k: v("Điều tra?", "Any probe?"), v: v("Đến giữa 10/2025, không có cuộc điều tra chính thức nào được công bố. Trọng tài thân thiện có cái lợi của nó.", "As of mid-Oct 2025, no formal investigation had been announced. A friendly referee has its uses."), red: true },
        ],
        note: v("Loa ở sòng khác chỉ đọc kết quả. Loa ở sòng này quyết định kết quả.", "Other casinos' loudspeakers announce the results. This one decides them."),
        props: [
          { t: "receipt", x: 30, y: 40, w: 420, r: -3, head: v("SỔ LỆNH · 10/10/2025", "ORDER LOG · OCT 10, 2025"), rows: [{ k: v("20:20", "20:20"), v: v("Ví X: short ~1,1 tỷ $", "Wallet X: ~$1.1bn short"), red: true }, { k: v("20:50", "20:50"), v: v("Bài đăng thuế 100%", "100% tariff post") }, { k: v("+24 giờ", "+24 h"), v: v("19 tỷ $ thanh lý", "$19bn liquidated"), red: true }], total: { k: v("Ví X", "Wallet X"), v: v("+~190 tr $", "+~$190m") } },
          { t: "tent", x: 470, y: 60, w: 300, big: v("19 tỷ $", "$19bn"), sub: v("cháy trong 24 giờ", "wiped in 24 hours"), red: true },
          { t: "chips", x: 470, y: 330, stacks: [{ n: 1, c: "#c23b2e" }, { n: 0, c: "#c23b2e" }, { n: 1, c: "#c23b2e" }], label: v("1,6 triệu tài khoản về 0", "1.6 million accounts zeroed"), red: true },
          { t: "stamp", x: 120, y: 520, r: -8, text: v("ĐÁNH HƠI?", "FRONT-RUN?") },
        ],
        mbox: [30, 30, 760, 560],
      },
    ],
  },

  /* ============================ 5 ============================ */
  {
    id: "rules",
    card: v("CHƯƠNG 5", "CHAPTER 5"),
    name: v("Quầy đổi luật", "The Rules Counter"),
    rule: v("Luật có thể thay đổi theo người chơi", "Rules may vary by player"),
    screens: [
      {
        id: "reallaws",
        title: v("Công bằng mà nói: có hai lá bài thật", "To be fair: two cards are real"),
        explain: v(
          "Ngày 6/3/2025, nước Mỹ lập Kho dự trữ Bitcoin từ ~200.000 BTC tịch thu. Ngày 18/7/2025, GENIUS Act thành luật — stablecoin phải có đủ tiền thật đứng sau.",
          "On Mar 6, 2025, the US set up a Bitcoin reserve from ~200,000 seized BTC. On Jul 18, 2025, the GENIUS Act became law — stablecoins must be fully backed.",
        ),
        facts: [
          { k: v("Lưỡng đảng", "Bipartisan"), v: v("GENIUS Act được cả hai đảng bỏ phiếu — luật liên bang đầu tiên riêng cho crypto.", "The GENIUS Act passed with both parties' votes — the first crypto-specific federal law.") },
          { k: v("Chỉ một chi tiết", "One detail"), v: v("USD1, stablecoin của công ty gia đình Trump, ra mắt 3/2025 — bốn tháng trước khi luật được ký.", "USD1, the Trump family firm's stablecoin, launched in Mar 2025 — four months before the law was signed."), red: true },
        ],
        note: v("Ván này nhà cái chơi đẹp. Chỉ có điều nhà cái cũng đang bán đúng món hàng vừa được luật hoá.", "This hand, the house played straight. It just also sells the very product the law blessed."),
        props: [
          { t: "card", x: 80, y: 40, w: 300, r: -6, idx: "A♠", head: v("Kho dự trữ Bitcoin", "Bitcoin reserve"), body: v("6/3/2025 · ~200.000 BTC tịch thu · giữ, không bán", "Mar 6, 2025 · ~200,000 seized BTC · held, not sold") },
          { t: "card", x: 420, y: 70, w: 300, r: 4, idx: "A♥", head: v("GENIUS Act", "GENIUS Act"), body: v("18/7/2025 · stablecoin phải đủ dự trữ, có kiểm toán", "Jul 18, 2025 · stablecoins fully backed and audited"), red: true },
          { t: "coin", x: 760, y: 80, d: 180, r: 10, img: "/btc.svg" },
          { t: "coin", x: 770, y: 340, d: 170, r: -8, img: "/usd1.png", tag: v("ra mắt 3/2025", "launched Mar 2025"), red: true },
        ],
        mbox: [60, 30, 680, 560],
      },
      {
        id: "referee",
        title: v("Trọng tài mới của sòng rất, rất thân thiện", "The casino's new referee is very, very friendly"),
        explain: v(
          "Tháng 2/2025, SEC rút hoặc đình chỉ ít nhất 9 vụ kiện crypto, có Coinbase và Binance. Tháng 4, Bộ Tư pháp giải tán luôn tổ chuyên điều tra tội phạm crypto.",
          "In Feb 2025 the SEC dropped or paused at least nine crypto cases, including Coinbase and Binance. In April, the Justice Department disbanded its crypto crime team outright.",
        ),
        facts: [
          { k: v("Người ký", "Signed by"), v: v("Bản ghi nhớ giải tán do Thứ trưởng Todd Blanche ký — cựu luật sư bào chữa của ông Trump trong phiên toà hình sự 2024.", "The memo was signed by Deputy AG Todd Blanche — Trump's defense lawyer at his 2024 criminal trial."), red: true },
          { k: v("Tổ NCET", "NCET"), v: v("Tổ bị giải tán từng phối hợp vụ án Binance và CZ.", "The disbanded team had worked the Binance and CZ case.") },
        ],
        note: v("Khi luật sư của chủ sòng ký lệnh giải tán đội kiểm tra sòng — thì ai còn kiểm tra?", "When the owner's lawyer signs away the inspection team — who's left to inspect?"),
        props: [
          { t: "doc", x: 50, y: 40, w: 450, r: -2, head: v("BẢN GHI NHỚ · BỘ TƯ PHÁP · 7/4/2025", "MEMO · DEPT. OF JUSTICE · APR 7, 2025"), lines: [v("Tổ cưỡng chế crypto (NCET):", "Crypto enforcement team (NCET):"), v("\u201cgiải tán, có hiệu lực ngay\u201d", "\u201cdisbanded effective immediately\u201d")], hl: v("Ký: Todd Blanche — cựu luật sư của Trump", "Signed: Todd Blanche — Trump's ex-lawyer"), stamp: v("GIẢI TÁN", "DISBANDED") },
          { t: "receipt", x: 570, y: 40, w: 340, r: 3, head: v("SEC · 2/2025", "SEC · FEB 2025"), rows: [{ k: v("Coinbase", "Coinbase"), v: v("rút", "dropped") }, { k: v("Binance", "Binance"), v: v("rút", "dropped") }, { k: v("Justin Sun", "Justin Sun"), v: v("tạm dừng", "paused") }], total: { k: v("Tổng", "Total"), v: v("≥9 vụ", "≥9 cases") } },
          { t: "note", x: 590, y: 390, r: 4, text: v("Trọng tài nay mặc áo nhà cái", "The referee now wears house colors") },
        ],
        mbox: [40, 30, 470, 520],
      },
      {
        id: "pardon",
        title: v("Ân xá người \u201ckhông quen biết\u201d", "Pardoning a man he \u201cdidn't know\u201d"),
        explain: v(
          "Ngày 23/10/2025, ông Trump ân xá vô điều kiện CZ — nhà sáng lập Binance, người từng nhận tội vi phạm luật chống rửa tiền. Vài ngày sau, ông nói trên 60 Minutes rằng không biết CZ là ai.",
          "On Oct 23, 2025, Trump gave a full pardon to CZ — Binance's founder, who had pleaded guilty to anti-money-laundering failures. Days later he told 60 Minutes he didn't know who CZ was.",
        ),
        facts: [
          { k: v("4,3 tỷ $", "$4.3bn"), v: v("Tiền phạt Binance nộp năm 2023 khi nhận tội.", "The penalty Binance paid in 2023 when it pleaded guilty.") },
          { k: v("Trước đó", "Before that"), v: v("Binance đã giúp viết mã và quảng bá USD1 của gia đình Trump (Bloomberg) — xem chương \u201cKét\u201d.", "Binance had helped code and promote the Trump family's USD1 (Bloomberg) — see the Vault chapter."), red: true },
        ],
        note: v("Không quen mà vẫn ân xá. Tưởng tượng nếu quen thì sao.", "A pardon for a stranger. Imagine what friends get."),
        props: [
          { t: "photo", x: 60, y: 30, w: 300, r: -4, img: "/cz.png", cap: v("CZ · ân xá 23/10/2025", "CZ · pardoned Oct 23, 2025"), tape: true },
          { t: "clip", x: 430, y: 40, w: 500, r: 2, kicker: v("60 MINUTES · 11/2025", "60 MINUTES · NOV 2025"), head: v("Trump nói không biết CZ là ai", "Trump says he doesn't know who CZ is") },
          { t: "receipt", x: 470, y: 330, w: 360, r: -2, head: v("HỒ SƠ CZ", "CZ FILE"), rows: [{ k: v("2023", "2023"), v: v("Nhận tội (AML)", "Guilty plea (AML)") }, { k: v("Phạt", "Fine"), v: v("4,3 tỷ $", "$4.3bn") }, { k: v("10/2025", "Oct 2025"), v: v("Ân xá toàn phần", "Full pardon"), red: true }] },
        ],
        mbox: [50, 20, 330, 470],
      },
    ],
  },

  /* ============================ 6 ============================ */
  {
    id: "vault",
    card: v("CHƯƠNG 6", "CHAPTER 6"),
    name: v("Két của gia đình", "The Family Vault"),
    rule: v("Tiền vào: mọi quốc tịch đều được", "Deposits accepted from any nationality"),
    screens: [
      {
        id: "wlfi",
        title: v("Công ty crypto của gia đình: hưởng 75% tiền bán coin", "The family crypto firm: 75% of every token sale"),
        explain: v(
          "World Liberty Financial do gia đình Trump đồng sáng lập ngay trước bầu cử 2024. Theo thoả thuận công bố, gia đình nhận 75% tiền bán token WLFI.",
          "World Liberty Financial was co-founded by the Trump family just before the 2024 election. Per disclosed terms, the family takes 75% of WLFI token sales.",
        ),
        facts: [
          { k: v("~987 tr $", "~$987m"), v: v("Ước tính tiền về gia đình từ các đợt bán WLFI đã công bố (Reuters).", "Estimated family take from disclosed WLFI sales (Reuters).") },
          { k: v("1,4 tỷ $", "$1.4bn"), v: v("Thu nhập liên quan crypto năm 2025 trong bản kê khai của tổng thống.", "Crypto-related income for 2025 in the president's disclosure.") },
        ],
        note: v("Két này không nằm sau quầy. Nó ghi thẳng tên chủ sòng.", "This vault isn't behind the counter. It has the owner's name on the door."),
        props: [
          { t: "coin", x: 50, y: 110, d: 300, r: -6, img: "/wlfi.png" },
          { t: "doc", x: 420, y: 40, w: 450, r: 2, head: v("THOẢ THUẬN WORLD LIBERTY", "WORLD LIBERTY TERMS"), lines: [v("Đồng sáng lập: gia đình Trump", "Co-founders: the Trump family"), v("Ra mắt: 9/2024", "Launched: Sep 2024")], hl: v("75% tiền bán token về gia đình", "75% of token sales to the family"), stamp: v("75%", "75%") },
          { t: "bills", x: 470, y: 400, r: -3, label: v("~987 TR $", "~$987M") },
        ],
        mbox: [40, 30, 860, 580],
      },
      {
        id: "sheikh",
        title: v("Một \u201csheikh gián điệp\u201d bí mật mua 49% công ty", "A \u201cspy sheikh\u201d secretly bought 49% of the firm"),
        explain: v(
          "WSJ: vài ngày trước lễ nhậm chức, một quỹ do Sheikh Tahnoon — cố vấn an ninh quốc gia UAE — hậu thuẫn đã trả 500 triệu USD mua 49% World Liberty. Thương vụ không được công bố.",
          "WSJ: days before the inauguration, a vehicle backed by Sheikh Tahnoon — the UAE's national security adviser — paid $500m for 49% of World Liberty. The deal was never disclosed.",
        ),
        facts: [
          { k: v("263 tr $", "$263m"), v: v("Phần tiền từ thương vụ chảy về các pháp nhân của gia đình Trump (CNBC).", "The share of the deal routed to Trump family entities (CNBC)."), red: true },
          { k: v("500.000", "500,000"), v: v("Vài tháng sau, Mỹ đồng ý cho UAE tiếp cận 500.000 chip AI tiên tiến mỗi năm.", "Months later, the US agreed to give the UAE access to 500,000 advanced AI chips a year."), red: true },
          { k: v("Phía Nhà Trắng", "White House"), v: v("World Liberty và Nhà Trắng bác bỏ sai phạm, nói ông Trump không tham gia thương vụ.", "World Liberty and the White House deny wrongdoing and say Trump wasn't involved.") },
        ],
        note: v("Khách VIP không cần mua coin. Họ mua luôn nửa cái két.", "Real VIPs don't buy coins. They buy half the vault."),
        props: [
          { t: "photo", x: 40, y: 40, w: 280, r: -5, cap: v("Sheikh Tahnoon · UAE", "Sheikh Tahnoon · UAE") },
          { t: "clip", x: 380, y: 30, w: 520, r: 2, kicker: v("WALL STREET JOURNAL · 31/1/2026", "WALL STREET JOURNAL · JAN 31, 2026"), head: v("Bí mật mua 49% World Liberty — vài ngày trước lễ nhậm chức", "Secret 49% stake in World Liberty — days before the inauguration") },
          { t: "bills", x: 400, y: 340, r: 3, label: v("500 TR $ → 263 TR $ VỀ NHÀ", "$500M → $263M HOME") },
          { t: "tent", x: 720, y: 370, w: 250, big: v("500k", "500k"), sub: v("chip AI/năm cho UAE", "AI chips/yr for UAE"), red: true },
        ],
        mbox: [370, 20, 560, 600],
      },
      {
        id: "binance-loop",
        title: v("Vòng tròn khép kín: Binance viết mã, UAE trả tiền, CZ được ân xá", "A closed loop: Binance writes the code, the UAE pays, CZ walks"),
        explain: v(
          "Bloomberg: Binance viết phần mã nền của USD1. Tháng 5/2025, quỹ MGX (Abu Dhabi) rót 2 tỷ USD vào Binance — trả bằng USD1. Hơn 90% USD1 nằm trong ví Binance, lãi dự trữ chảy về nhà phát hành. Tháng 10, CZ được ân xá.",
          "Bloomberg: Binance wrote USD1's base code. In May 2025, Abu Dhabi's MGX put $2bn into Binance — paid in USD1. Over 90% of USD1 sat in Binance wallets, its reserve interest flowing to the issuer. In October, CZ was pardoned.",
        ),
        facts: [
          { k: v("127 tr → 2,1 tỷ", "$127m → $2.1bn"), v: v("Giá trị lưu hành USD1 sau khi Binance vào cuộc, mùa xuân 2025.", "USD1 in circulation after Binance stepped in, spring 2025."), red: true },
          { k: v("Phản hồi", "Response"), v: v("World Liberty gọi bài báo là \u201csai sự thật\u201d, CZ gọi là \u201cFUD\u201d; Binance nói không quyết định việc dùng USD1.", "World Liberty called the report \u201cfactually deficient\u201d, CZ called it \u201cFUD\u201d; Binance says it didn't choose USD1.") },
        ],
        note: v("Bạn chơi bài thì tiền đi một chiều. Họ chơi bài thì tiền đi vòng tròn.", "When you play, money moves one way. When they play, it moves in a circle."),
        props: [
          { t: "token", x: 60, y: 80, d: 190, r: -6, label: "BINANCE", c: "#f0b90b", dark: true },
          { t: "coin", x: 420, y: 50, d: 190, r: 4, img: "/usd1.png" },
          { t: "token", x: 770, y: 90, d: 180, r: 8, label: "MGX", c: "#0c5e57" },
          { t: "arrow", x: 250, y: 140, x2: 425, y2: 130, bend: -60, label: v("viết mã", "writes code") },
          { t: "arrow", x: 800, y: 270, x2: 230, y2: 280, bend: -150, label: v("2 tỷ $ trả bằng USD1", "$2bn paid in USD1") },
          { t: "doc", x: 50, y: 400, w: 400, r: -2, head: v("23/10/2025", "OCT 23, 2025"), lines: [v("CZ được ân xá toàn phần", "CZ fully pardoned")], stamp: v("ÂN XÁ", "PARDON") },
          { t: "tent", x: 700, y: 420, w: 260, big: v(">90%", ">90%"), sub: v("USD1 nằm ở Binance", "USD1 held at Binance") },
        ],
        mbox: [40, 30, 920, 380],
      },
      {
        id: "aqua1",
        title: v("Nhà đầu tư 100 triệu đô mà không ai biết là ai", "A $100m investor nobody could identify"),
        explain: v(
          "Tháng 6/2025, \u201cAqua 1\u201d — quỹ tự xưng ở UAE, website mới 44 ngày tuổi — mua 100 triệu USD WLFI. Trung tâm tài chính Abu Dhabi nói quỹ này không đăng ký với họ. Khoản đầu tư khác duy nhất: 20 triệu USD vào… một hãng quinoa.",
          "In June 2025, \u201cAqua 1\u201d — a self-described UAE fund with a 44-day-old website — bought $100m of WLFI. Abu Dhabi's financial centre said it wasn't registered there. Its only other disclosed bet: $20m in… a quinoa company.",
        ),
        facts: [
          { k: v("NYT · 8/2026", "NYT · Aug 2026"), v: v("Người đứng sau được cho là Guren \u201cBobby\u201d Zhou — từng bị bắt ở Anh năm 2021 vì nghi rửa tiền; chưa bị truy tố.", "The man behind it was reported to be Guren \u201cBobby\u201d Zhou — arrested in the UK in 2021 on suspicion of money laundering; not charged."), red: true },
          { k: v("75%", "75%"), v: v("Gia đình hưởng 3/4 tiền bán token, nên vài chục triệu đô từ khoản này vào thẳng túi nhà.", "The family takes three-quarters of token sales — tens of millions from this one deal."), red: true },
          { k: v("World Liberty", "World Liberty"), v: v("Công ty nói đã tuân thủ mọi luật lệ.", "The firm says it followed all applicable laws.") },
        ],
        props: [
          { t: "photo", x: 50, y: 40, w: 280, r: -4, cap: v("\u201cAqua 1\u201d · ai vậy?", "\u201cAqua 1\u201d · who?") },
          { t: "doc", x: 390, y: 30, w: 450, r: 2, head: v("HỒ SƠ AQUA 1 FOUNDATION", "AQUA 1 FOUNDATION FILE"), lines: [v("Website: 44 ngày tuổi", "Website: 44 days old"), v("Abu Dhabi: \u201ckhông đăng ký\u201d", "Abu Dhabi: \u201cnot registered\u201d"), v("Đầu tư khác: 20 tr $ vào quinoa", "Other bet: $20m in quinoa")], hl: v("Mua 100 triệu $ WLFI", "Bought $100m of WLFI"), stamp: v("?", "?") },
          { t: "clip", x: 420, y: 370, w: 480, r: -2, kicker: v("NEW YORK TIMES · 8/2026", "NEW YORK TIMES · AUG 2026"), head: v("Người đứng sau từng bị bắt ở Anh vì nghi rửa tiền", "Man behind it was arrested in UK on laundering suspicion") },
          { t: "bills", x: 70, y: 450, r: 4, label: v("100 TR $", "$100M") },
        ],
        mbox: [380, 20, 540, 600],
      },
    ],
  },

  /* ============================ 7 ============================ */
  {
    id: "side",
    card: v("CHƯƠNG 7", "CHAPTER 7"),
    name: v("Chiếu phụ", "The Side Tables"),
    rule: v("Bàn nhỏ, lỗ to", "Small tables, big losses"),
    screens: [
      {
        id: "sun-frozen",
        title: v("Khoá luôn ví của nhà đầu tư lớn nhất", "Freezing the wallet of their biggest backer"),
        explain: v(
          "Ngày 4/9/2025, Justin Sun chuyển 50 triệu WLFI (~9 triệu USD) lên sàn. Vài giờ sau, World Liberty đưa ví ông vào danh sách đen — khoá khoảng 595 triệu WLFI, trị giá ~104 triệu USD.",
          "On Sep 4, 2025, Justin Sun moved 50m WLFI (~$9m) to an exchange. Hours later, World Liberty blacklisted his wallet — freezing about 595m WLFI, worth ~$104m.",
        ),
        facts: [
          { k: v("Phi tập trung?", "Decentralized?"), v: v("Một token \u201cphi tập trung\u201d nhưng nhà phát hành bấm nút là khoá được ví bất kỳ ai.", "A \u201cdecentralized\u201d token whose issuer can freeze anyone's wallet with a click."), red: true },
          { k: v("Hai phía", "Both sides"), v: v("Sun: \u201cbị khoá vô lý\u201d, \u201ctoken là thiêng liêng\u201d. World Liberty: khoá các ví bị xâm nhập để bảo vệ người dùng.", "Sun: \u201cunreasonably frozen\u201d, \u201ctokens are sacred\u201d. World Liberty: it froze compromised wallets to protect users.") },
        ],
        note: v("Ở sòng này, khách sộp nhất cũng chỉ là khách. Chìa khoá két vẫn ở nhà cái.", "Even the biggest whale here is just a guest. The house keeps the keys."),
        props: [
          { t: "coin", x: 60, y: 90, d: 290, r: -6, img: "/wlfi.png" },
          { t: "stamp", x: 70, y: 200, r: -14, size: 54, text: v("ĐÓNG BĂNG", "FROZEN") },
          { t: "clip", x: 420, y: 40, w: 500, r: 2, kicker: v("4/9/2025", "SEP 4, 2025"), head: v("World Liberty khoá ví của chính Justin Sun", "World Liberty freezes Justin Sun's own wallet") },
          { t: "receipt", x: 480, y: 330, w: 340, r: -3, head: v("VÍ JUSTIN SUN", "JUSTIN SUN WALLET"), rows: [{ k: v("Bị khoá", "Frozen"), v: v("~595 tr WLFI", "~595m WLFI"), red: true }, { k: v("Trị giá", "Value"), v: v("~104 tr $", "~$104m"), red: true }, { k: v("Còn chờ mở", "Still locked"), v: v("2,4 tỷ WLFI", "2.4bn WLFI") }] },
          { t: "coin", x: 300, y: 440, d: 130, r: 10, img: "/trx.svg" },
        ],
        mbox: [40, 70, 340, 360],
      },
      {
        id: "alt5",
        title: v("Thương vụ 1,5 tỷ đô: tiền đi một vòng rồi về nhà", "A $1.5bn deal: money takes a lap and comes home"),
        explain: v(
          "Tháng 8/2025, công ty niêm yết ALT5 Sigma huy động để mua 1,5 tỷ USD token WLFI — ước tính hơn 500 triệu USD chảy về pháp nhân của gia đình Trump. Eric Trump và Don Jr. lên Nasdaq rung chuông ăn mừng.",
          "In Aug 2025, listed company ALT5 Sigma raised money to buy $1.5bn of WLFI — an estimated $500m+ flowing to a Trump-family entity. Eric Trump and Don Jr. rang the Nasdaq bell.",
        ),
        facts: [
          { k: v("Rwanda", "Rwanda"), v: v("Một công ty con của ALT5 bị toà Rwanda kết tội rửa tiền — điều không được công bố trước thương vụ.", "An ALT5 subsidiary had been convicted of money laundering in Rwanda — not disclosed before the deal."), red: true },
          { k: v("Sau đó", "Then"), v: v("CEO bị đình chỉ (10/2025), CEO tạm quyền và COO bị thay (11/2025); đến 12/2026 cổ phiếu gần như mất trắng.", "CEO suspended (Oct 2025), acting CEO and COO replaced (Nov 2025); by Dec 2026 the stock was nearly worthless."), red: true },
          { k: v("Phía Trump", "Trump side"), v: v("Tổ chức Trump nói Eric và Don Jr. nay không còn liên quan tới ALT5.", "The Trump Organization says Eric and Don Jr. now have no involvement.") },
        ],
        props: [
          { t: "doc", x: 40, y: 40, w: 440, r: -2, head: v("THƯƠNG VỤ ALT5 SIGMA · 8/2025", "ALT5 SIGMA DEAL · AUG 2025"), lines: [v("Mua 1,5 tỷ $ token WLFI", "Buy $1.5bn of WLFI tokens"), v("Ước tính >500 tr $ về nhà Trump", "Est. $500m+ to the Trump side")], hl: v("Mua token của chính đối tác", "Buying the partner's own token"), stamp: v("VÒNG TRÒN", "CIRCULAR") },
          { t: "clip", x: 530, y: 40, w: 420, r: 3, kicker: v("TOÀ ÁN RWANDA", "RWANDA COURT"), head: v("Công ty con của ALT5 bị kết tội rửa tiền", "ALT5 subsidiary convicted of money laundering") },
          { t: "chart", x: 500, y: 330, w: 460, h: 260, pts: [10, 8, 6.5, 4, 3, 1.6, 1, 0.5, 0.2], from: v("8/2025", "Aug 2025"), to: v("~0", "~0"), title: v("CỔ PHIẾU ALT5 (minh hoạ)", "ALT5 SHARES (illustrative)"), red: true },
        ],
        mbox: [30, 30, 460, 470],
      },
      {
        id: "cro-abtc",
        title: v("Token \u201cđã đốt\u201d được in lại, cổ phiếu nhà sập trong 30 phút", "\u201cBurned\u201d tokens reprinted, a family stock halved in 30 minutes"),
        explain: v(
          "Crypto.com in lại 70 tỷ CRO từng tuyên bố \u201cđốt\u201d — rồi lập quỹ CRO 6,4 tỷ USD với Trump Media, phần lớn là hạn mức vay. Còn American Bitcoin của Eric Trump mất hơn nửa giá trong 30 phút khi cổ phiếu hết hạn khoá.",
          "Crypto.com re-minted 70bn CRO it had \u201cburned\u201d — then set up a $6.4bn CRO treasury with Trump Media, mostly a credit line. Eric Trump's American Bitcoin lost over half its value in 30 minutes when a lockup ended.",
        ),
        facts: [
          { k: v("+233%", "+233%"), v: v("Lượng CRO tăng từ 30 lên 100 tỷ sau đợt in lại 3/2025.", "CRO supply went from 30bn to 100bn after the Mar 2025 re-mint."), red: true },
          { k: v("2/12/2025", "Dec 2, 2025"), v: v("American Bitcoin đóng cửa −38,8% ngày hết khoá; Eric Trump nói ông không bán.", "American Bitcoin closed −38.8% on lockup day; Eric Trump said he wasn't selling."), red: true },
        ],
        note: v("Đốt rồi vẫn in lại được. Ở sòng này, tro cũng biết hồi sinh.", "Burned, then reprinted. In this casino, even ashes come back."),
        props: [
          { t: "token", x: 50, y: 60, d: 210, r: -6, label: "CRO", c: "#103f68", tag: v("in lại 70 tỷ", "70bn re-minted"), red: true },
          { t: "receipt", x: 320, y: 40, w: 320, r: 2, head: v("TRUMP MEDIA × CRYPTO.COM", "TRUMP MEDIA × CRYPTO.COM"), rows: [{ k: v("Quỹ CRO", "CRO treasury"), v: v("6,42 tỷ $", "$6.42bn") }, { k: v("Trong đó vay", "Credit line"), v: v("5 tỷ $", "$5bn"), red: true }], total: { k: v("Cung CRO", "CRO supply"), v: v("30 → 100 tỷ", "30 → 100bn") } },
          { t: "chart", x: 300, y: 340, w: 500, h: 260, pts: [3.6, 3.5, 2.6, 1.9, 1.75, 2.0, 2.19], from: v("3,60 $", "$3.60"), to: v("2,19 $", "$2.19"), title: v("AMERICAN BITCOIN · 2/12/2025", "AMERICAN BITCOIN · DEC 2, 2025"), red: true },
          { t: "tent", x: 720, y: 60, w: 250, big: v("30'", "30'"), sub: v("mất hơn nửa giá", "lost over half"), red: true },
        ],
        mbox: [30, 30, 620, 360],
      },
      {
        id: "depeg",
        title: v("Tháng trước: két kẹt cửa", "Last month: the vault door jammed"),
        explain: v(
          "Cuối tháng 11/2026, WLFI sập xuống đáy lịch sử; USD1 tuột mốc 1 đô, xuống 0,94. Một pool cho vay 105 triệu USD chỉ còn chưa tới 10 đô cho người muốn rút.",
          "In late Nov 2026, WLFI crashed to a record low; USD1 slipped to $0.94. A $105m lending pool had under $10 left for withdrawals.",
        ),
        facts: [
          { k: v("75 tr $", "$75m"), v: v("Dự án từng vay bằng cách thế chấp chính token mình phát hành.", "The project had borrowed against its own token as collateral."), red: true },
          { k: v("15/12/2026", "Dec 15, 2026"), v: v("Thượng nghị sĩ chất vấn cơ quan cấp phép về giấy phép ngân hàng của World Liberty sau vụ tuột giá.", "Senators grilled the regulator over World Liberty's bank charter after the depeg.") },
          { k: v("Công ty nói", "Company says"), v: v("USD1 \u201cvẫn được bảo chứng đủ 1:1\u201d.", "USD1 \u201cremains fully backed 1:1\u201d.") },
        ],
        note: v("Khi nhà cái phải đem chip của mình đi cầm cố, hãy để ý cửa thoát hiểm.", "When the house starts pawning its own chips, locate the fire exit."),
        props: [
          { t: "gauge", x: 50, y: 50, w: 440, from: "1,00", to: "0,94", label: v("USD1 · 28/11/2026", "USD1 · Nov 28, 2026") },
          { t: "receipt", x: 560, y: 40, w: 340, r: 3, head: v("POOL USD1 · DOLOMITE", "USD1 POOL · DOLOMITE"), rows: [{ k: v("Tiền gửi", "Deposits"), v: v("~105 tr $", "~$105m") }, { k: v("Rút được", "Withdrawable"), v: v("< 10 $", "< $10"), red: true }] },
          { t: "clip", x: 500, y: 350, w: 450, r: -2, kicker: v("THƯỢNG VIỆN · 15/12/2026", "SENATE · DEC 15, 2026"), head: v("Nghị sĩ chất vấn giấy phép ngân hàng của World Liberty", "Senators press regulator on World Liberty bank charter") },
          { t: "coin", x: 120, y: 420, d: 150, r: -8, img: "/usd1.png" },
        ],
        mbox: [40, 40, 460, 380],
      },
    ],
  },

  /* ============================ 8 ============================ */
  {
    id: "elon",
    card: v("CHƯƠNG 8", "CHAPTER 8"),
    name: v("Người bạn ở bàn bên", "The Friend at the Next Table"),
    rule: v("Úp bô miễn phí bằng bàn phím", "Free dumps, by keyboard"),
    screens: [
      {
        id: "dogefather",
        title: v("Người không phát hành coin vẫn úp bô được", "You don't need to issue a coin to dump on the crowd"),
        explain: v(
          "Elon Musk chưa từng phát hành coin. Ông chỉ cần đăng bài: các tweet về Dogecoin từng thổi giá +15%, +50% mỗi lần — cho tới đêm lên truyền hình.",
          "Elon Musk never issued a coin. He just posted: his Dogecoin tweets pumped the price +15%, +50% a time — until the night he went on TV.",
        ),
        facts: [
          { k: v("4/2019", "Apr 2019"), v: v("Tweet đầu tiên về Dogecoin: giá +15%.", "First Dogecoin tweet: +15%.") },
          { k: v("1–2/2021", "Jan–Feb 2021"), v: v("\u201cCoin của nhân dân\u201d, đổi tiểu sử thành \u201ccựu CEO Dogecoin\u201d: mỗi lần +50%.", "\u201cThe people's crypto\u201d, bio set to \u201cformer Dogecoin CEO\u201d: +50% each time.") },
        ],
        props: [
          { t: "photo", x: 50, y: 20, w: 320, r: -3, img: "/elon.webp", cap: v("\u201cDogefather\u201d", "\u201cDogefather\u201d"), tape: true },
          { t: "phone", x: 470, y: 30, r: 4, who: "Elon Musk", initials: "EM", time: v("2/4/2019", "Apr 2, 2019"), text: v("\u201cDogecoin có lẽ là đồng crypto tôi thích nhất. Khá hay đấy.\u201d", "\u201cDogecoin might be my fav cryptocurrency. It's pretty cool.\u201d"), note: v("Trích bài đăng thật, dịch", "Real post") },
          { t: "token", x: 800, y: 380, d: 170, r: 8, label: "DOGE", c: "#c2a633", tag: v("+15%", "+15%") },
        ],
        mbox: [40, 10, 340, 480],
      },
      {
        id: "snl",
        title: v("Lên TV, gọi coin mình bơm là \u201ctrò kiếm chác\u201d", "On live TV, he called the coin he pumped \u201ca hustle\u201d"),
        explain: v(
          "Ngày 8/5/2021, trên sóng SNL, Musk gọi Dogecoin là \u201ca hustle\u201d — trò kiếm chác. Giá sập gần 30% trong đêm; một năm sau còn mất 91%.",
          "On May 8, 2021, live on SNL, Musk called Dogecoin \u201ca hustle\u201d. It fell nearly 30% overnight; a year on it was down 91%.",
        ),
        facts: [
          { k: v("0,7376 $", "$0.7376"), v: v("Đỉnh lịch sử của DOGE — ngay trước đêm diễn.", "DOGE's all-time high — right before the show."), red: true },
          { k: v("Robinhood", "Robinhood"), v: v("Tính năng giao dịch crypto của Robinhood sập vì người bán tháo quá đông.", "Robinhood's crypto trading buckled under the stampede out."), red: true },
        ],
        note: v("Người ta mất tiền thật vì một tiểu phẩm hài. Đến đoạn này thì không ai cười.", "People lost real money to a comedy sketch. Nobody laughed at that part."),
        props: [
          { t: "tv", x: 40, y: 40, w: 480, r: -2, title: v("TRỰC TIẾP · SNL · 8/5/2021", "LIVE · SNL · MAY 8, 2021"), line: v("\u201c…it's a hustle\u201d", "\u201c…it's a hustle\u201d") },
          { t: "chart", x: 560, y: 40, w: 400, h: 270, pts: [0.74, 0.7, 0.62, 0.55, 0.49, 0.52], from: v("0,74 $", "$0.74"), to: v("0,49 $", "$0.49"), title: v("DOGE · ĐÊM 8/5/2021", "DOGE · MAY 8, 2021"), red: true },
          { t: "tent", x: 600, y: 380, big: v("−91%", "−91%"), sub: v("một năm sau", "a year later"), red: true },
        ],
        mbox: [30, 30, 500, 420],
      },
      {
        id: "doge-dept",
        title: v("Đặt tên bộ trùng tên coin — giá lại bay, rồi lại rơi", "Name a department after the coin — pump, then dump, again"),
        explain: v(
          "Sau bầu cử 11/2024, Musk cầm \u201cBộ Hiệu quả Chính phủ\u201d — viết tắt D.O.G.E. DOGE vọt 200%. Tháng 6/2025, hai người bạn cãi nhau trên mạng: DOGE −22% trong một tuần, $TRUMP cũng rơi theo.",
          "After the Nov 2024 election, Musk fronted the \u201cDepartment of Government Efficiency\u201d — D.O.G.E. The coin jumped 200%. In June 2025 the two friends feuded online: DOGE −22% in a week, $TRUMP down too.",
        ),
        facts: [
          { k: v("+14%", "+14%"), v: v("Logo chú chó thoáng xuất hiện trên website của bộ — giá lại vọt.", "The dog logo briefly appeared on the department's website — another spike.") },
          { k: v("11/6/2025", "Jun 11, 2025"), v: v("Musk đăng \u201ctôi hối tiếc vài bài đăng\u201d — DOGE +3% trong vài phút. Bàn phím vẫn còn phép.", "Musk posted \u201cI regret some of my posts\u201d — DOGE +3% in minutes. The keyboard still works.") },
          { k: v("12/2026", "Dec 2026"), v: v("DOGE quanh 0,09 USD — thấp hơn đỉnh 2021 khoảng 88%.", "DOGE near $0.09 — roughly 88% below the 2021 peak."), red: true },
        ],
        note: v("Bàn bên không bán vé vào cửa. Họ úp bô miễn phí, bằng bàn phím.", "The next table never sold tickets. They dump on you free of charge, by keyboard."),
        props: [
          { t: "doc", x: 40, y: 40, w: 440, r: -3, head: v("BỘ HIỆU QUẢ CHÍNH PHỦ · D.O.G.E.", "DEPT. OF GOVERNMENT EFFICIENCY · D.O.G.E."), lines: [v("Trùng tên coin Dogecoin", "Same name as Dogecoin"), v("11/2024: DOGE +200%", "Nov 2024: DOGE +200%")], hl: v("Logo chú chó trên website: +14%", "Dog logo on the site: +14%"), stamp: v("TRÙNG HỢP?", "COINCIDENCE?") },
          { t: "clip", x: 520, y: 40, w: 440, r: 3, kicker: v("5/6/2025", "JUN 5, 2025"), head: v("Musk – Trump cãi nhau: DOGE −22% trong một tuần", "Musk–Trump feud: DOGE −22% in a week") },
          { t: "note", x: 560, y: 360, r: 4, text: v("11/6: \u201cTôi hối tiếc vài bài đăng\u201d → +3%", "Jun 11: \u201cI regret some posts\u201d → +3%") },
          { t: "token", x: 140, y: 400, d: 170, r: -6, label: "DOGE", c: "#c2a633", tag: v("0,09 $ · 12/2026", "$0.09 · Dec 2026"), red: true },
        ],
        mbox: [30, 30, 460, 560],
      },
    ],
  },

  /* ============================ 9 ============================ */
  {
    id: "count",
    card: v("CHƯƠNG 9", "CHAPTER 9"),
    name: v("Buồng đếm tiền", "The Counting Room"),
    rule: v("Tiền không mất, chỉ đổi túi", "Money never vanishes, it changes pockets"),
    screens: [
      {
        id: "scales",
        title: v("Một bên cộng 2,3 tỷ. Một bên trừ đúng 2,3 tỷ.", "One side gained $2.3bn. The other lost exactly $2.3bn."),
        explain: v(
          "Reuters tính đến 4/2026: gia đình Trump lãi ít nhất 2,3 tỷ USD từ 4 dự án crypto, gần như không bỏ vốn. Nhà đầu tư bên ngoài lỗ đúng chừng ấy.",
          "Reuters, through Apr 2026: the Trump family made at least $2.3bn from four crypto ventures with almost no capital in. Outside investors lost the same amount.",
        ),
        facts: [
          { k: v("~3 tỷ $", "~$3bn"), v: v("Ước tính của Center for American Progress cho tổng thu nhiệm kỳ 2, hơn 2 tỷ từ crypto (11/2026).", "Center for American Progress estimate of second-term earnings, over $2bn from crypto (Nov 2026).") },
        ],
        note: v("Cái cân này cân bằng tuyệt đối. Tiền không biến mất — nó chỉ đổi túi.", "The scale balances perfectly. Money never vanishes — it just changes pockets."),
        props: [
          { t: "scales", x: 100, y: 30, w: 800, left: v("+2,3 tỷ $", "+$2.3bn"), right: v("−2,3 tỷ $", "−$2.3bn"), subL: v("gia đình Trump", "the Trump family"), subR: v("nhà đầu tư bên ngoài", "outside investors") },
        ],
        mbox: [80, 20, 840, 600],
      },
      {
        id: "burn",
        title: v("Rồi cả sòng bốc cháy — nhưng tiền mặt đã ra khỏi cửa", "Then the casino caught fire — but the cash had left"),
        explain: v(
          "Năm 2026, giá trị ba khoản crypto gắn với gia đình bay khoảng 4 tỷ USD (−88%). Kho WLFI của nhà từ gần 3 tỷ còn khoảng 145 triệu USD.",
          "In 2026, three family-linked crypto holdings lost about $4bn (−88%). The family's WLFI stash fell from nearly $3bn to about $145m.",
        ),
        facts: [
          { k: v("Trên giấy", "On paper"), v: v("Phần bay hơi chủ yếu là giá trị token đang nắm giữ.", "What evaporated was mostly the paper value of tokens still held.") },
          { k: v("Tiền tươi", "In cash"), v: v("Phí giao dịch và tiền bán token đã thu từ 2025 — là tiền thật, đã về két.", "Fees and token-sale proceeds banked since 2025 — real money, already in the vault."), red: true },
        ],
        note: v("Giấy ghi nợ thì cháy được. Tiền mặt rút từ 2025 thì không.", "IOUs burn. Cash withdrawn in 2025 doesn't."),
        props: [
          { t: "receipt", x: 50, y: 40, w: 380, r: -3, head: v("KÉT GIA ĐÌNH · 2026", "FAMILY VAULT · 2026"), rows: [{ k: v("Kho WLFI", "WLFI stash"), v: v("~3 tỷ → 145 tr $", "~$3bn → $145m"), red: true }, { k: v("3 khoản crypto", "3 holdings"), v: v("−4 tỷ $", "−$4bn"), red: true }], total: { k: v("Tiền đã rút", "Cash taken"), v: v("vẫn còn", "still there") } },
          { t: "tent", x: 540, y: 60, big: v("−88%", "−88%"), sub: v("giá trị trên giấy, 2026", "paper value, 2026"), red: true },
          { t: "bills", x: 520, y: 330, r: 3, label: v("TIỀN MẶT 2025 · ĐÃ VỀ KÉT", "2025 CASH · BANKED") },
          { t: "note", x: 150, y: 430, r: -4, text: v("Giấy thì cháy. Tiền mặt thì không.", "Paper burns. Cash doesn't.") },
        ],
        mbox: [40, 30, 420, 560],
      },
      {
        id: "whopays",
        title: v("Bữa tiệc nào cũng có người nhận hoá đơn", "Every party sends somebody the bill"),
        explain: v(
          "Không phải \u201cthị trường\u201d trả. Là 2 triệu ví nhỏ mua ở đỉnh, người gửi tiền kẹt trong pool, cổ đông các công ty \u201cvệ tinh\u201d, và người tin rằng coin mang tên tổng thống thì không thể sập.",
          "\u201cThe market\u201d didn't pay. Two million small wallets who bought the top did, plus depositors stuck in pools, shareholders of the satellite firms, and everyone who believed a president's coin couldn't fall.",
        ),
        facts: [
          { k: v("20 : 1", "20 : 1"), v: v("Tỷ lệ tiền người chơi mất trên mỗi đô insider kiếm được ở bàn memecoin.", "Dollars lost by players per dollar made by insiders at the memecoin table."), red: true },
        ],
        props: [
          { t: "receipt", x: 300, y: 10, w: 400, head: v("HOÁ ĐƠN · TIỆC 2025–2026", "BILL · PARTY 2025–2026"), rows: [{ k: v("Ví nhỏ mua đỉnh", "Wallets that bought the top"), v: v("~2 triệu", "~2 million"), red: true }, { k: v("Người gửi pool USD1", "USD1 pool depositors"), v: v("kẹt", "stuck"), red: true }, { k: v("Cổ đông ALT5, ABTC", "ALT5, ABTC holders"), v: v("lỗ", "losses"), red: true }, { k: v("Tin coin tổng thống", "Believed the president's coin"), v: v("—", "—") }], total: { k: v("NGƯỜI TRẢ", "PAID BY"), v: v("BẠN", "YOU") } },
          { t: "stamp", x: 590, y: 450, r: -10, size: 46, text: v("NHÀ CÁI THẮNG", "THE HOUSE WINS") },
          { t: "chips", x: 40, y: 380, stacks: [{ n: 1, c: "#c23b2e" }, { n: 2, c: "#c23b2e" }], label: v("chip của bạn", "your chips"), red: true },
        ],
        box: [20, 0, 900, 640],
        mbox: [280, 0, 440, 640],
      },
    ],
  },

  /* ============================ 10 ============================ */
  {
    id: "cashout",
    card: v("CHƯƠNG 10", "CHAPTER 10"),
    name: v("Tàn cuộc", "Cashing Out"),
    rule: v("Xin quý khách giữ chip của mình", "Please keep hold of your chips"),
    screens: [
      {
        id: "fair",
        title: v("Công bằng: có những thứ ở lại sau bữa tiệc", "To be fair: some things outlast the party"),
        explain: v(
          "Luật chơi rõ hơn là có thật. Khung pháp lý, kho dự trữ, dòng vốn tổ chức — những thứ này nhiều khả năng sống lâu hơn một nhiệm kỳ.",
          "The clearer rules are real. The legal framework, the reserve, institutional money — these will likely outlive one term.",
        ),
        facts: [
          { k: v("Di sản", "Legacy"), v: v("Ngay cả người chỉ trích gay gắt nhất cũng thừa nhận: crypto ở Mỹ được hợp pháp hoá trong giai đoạn này.", "Even the harshest critics concede: US crypto got legitimized in this era.") },
        ],
        props: [
          { t: "card", x: 60, y: 60, w: 270, r: -7, idx: "✓", head: v("GENIUS Act", "GENIUS Act"), body: v("stablecoin có luật, có kiểm toán", "stablecoins have law and audits") },
          { t: "card", x: 365, y: 40, w: 270, r: 0, idx: "✓", head: v("Kho Bitcoin", "Bitcoin reserve"), body: v("BTC có ghế trong tài sản quốc gia", "BTC sits among national assets"), red: true },
          { t: "card", x: 670, y: 60, w: 270, r: 7, idx: "✓", head: v("Vốn tổ chức", "Institutions"), body: v("ngân hàng, quỹ đã bước hẳn vào", "banks and funds are in for good") },
        ],
        mbox: [40, 20, 920, 560],
      },
      {
        id: "but",
        title: v("Nhưng luật dựa vào thiện chí thì đổi theo người cầm quyền", "But rules built on goodwill change with whoever holds power"),
        explain: v(
          "Quy định thân thiện nhờ một chính quyền thì có thể đổi cùng chính quyền. Và khi dự án của người làm luật cạnh tranh với dự án của bạn — bàn chơi không cân.",
          "Rules that are friendly by one administration's grace can flip with the next. And when the lawmaker's own project competes with yours, the table isn't level.",
        ),
        facts: [
          { k: v("Niềm tin", "Trust"), v: v("Mỗi cú úp bô gắn mác chính trị lại bào mòn niềm tin chung của cả thị trường.", "Every politically branded rug wears down trust in the whole market."), red: true },
          { k: v("Lợi thế", "The edge"), v: v("Dự án có quan hệ chính trị gọi vốn dễ hơn, được \u201ctrọng tài\u201d nương tay hơn — không công bằng với phần còn lại.", "Connected projects raise easier and get gentler refereeing — unfair to everyone else."), red: true },
        ],
        props: [
          { t: "tent", x: 80, y: 60, w: 380, big: v("NHƯNG…", "BUT…"), sub: v("luật thân thiện đổi theo người cầm quyền", "friendly rules change with the ruler"), red: true },
          { t: "clip", x: 520, y: 40, w: 430, r: 3, kicker: v("BÀI HỌC", "THE LESSON"), head: v("Khi người làm luật cũng là người bán hàng", "When the lawmaker is also the seller") },
          { t: "note", x: 560, y: 360, r: -3, text: v("Bàn có người quen thì không bao giờ cân.", "A table with friends of the house is never level.") },
          { t: "chips", x: 120, y: 360, stacks: [{ n: 8, c: "#caa43a" }, { n: 2, c: "#c23b2e" }] },
        ],
        mbox: [60, 30, 420, 330],
      },
      {
        id: "lessons",
        title: v("Ba câu hỏi trước khi đặt chip vào coin người nổi tiếng", "Three questions before betting on a celebrity coin"),
        explain: v(
          "Sòng không xấu hổ khi thắng tiền của bạn — đó là nghề của sòng. Việc của bạn là nhìn ra mình đang ngồi ở bàn nào.",
          "The house isn't ashamed to win your money — that's its job. Your job is to notice which table you're sitting at.",
        ),
        facts: [
          { k: v("Câu chốt", "Bottom line"), v: v("Nhìn quanh bàn mà không biết ai là gà — thì gà chính là bạn.", "If you look around the table and can't spot the sucker — it's you."), red: true },
        ],
        note: v("Hồ lì xin hết ca. Chúc quý khách giữ được chip của mình.", "Dealer's shift is over. May you leave with your own chips."),
        props: [
          { t: "card", x: 50, y: 50, w: 280, r: -7, idx: "A♥", head: v("Ai giữ coin?", "Who holds it?"), body: v("Nhóm phát hành giữ bao nhiêu %, khoá đến khi nào? ($TRUMP: 80%.)", "What % does the issuer hold, until when? ($TRUMP: 80%.)"), red: true },
          { t: "card", x: 360, y: 30, w: 280, r: 0, idx: "K♠", head: v("Ai thu phí?", "Who takes the rake?"), body: v("Nhà cái thu phí thì thắng thua gì cũng lời.", "A house that takes the rake wins either way.") },
          { t: "card", x: 670, y: 50, w: 280, r: 7, idx: "Q♦", head: v("Nếu họ im lặng?", "If they go quiet?"), body: v("Bỏ người nổi tiếng ra, coin còn lại gì?", "Strip away the celebrity — what's left?"), red: true },
        ],
        mbox: [30, 20, 940, 560],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* UI strings                                                          */
/* ------------------------------------------------------------------ */
export const ui = {
  vi: {
    toc: "Mục lục",
    close: "Đóng",
    cover: "Bìa",
    dealer: "Lời hồ lì",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote:
      "Trang này có giọng châm biếm — nhưng mọi con số đều có nguồn kèm ngày truy cập dưới đây. Những điều là cáo buộc hay tin báo chí đều được ghi rõ; chưa vụ nào trong số đó có phán quyết của toà. Giá coin thay đổi từng ngày; các mốc giá gắn với thời điểm ghi chú.",
    disclaimerTitle: "Nội dung giáo dục",
    disclaimer:
      "Đây là nội dung giáo dục, không phải lời khuyên đầu tư. Bài viết phê bình cách các dự án được phát hành và quảng bá, dựa trên số liệu công khai và đưa tin của báo chí; các bên liên quan đều đã phủ nhận sai phạm. Không khuyến nghị mua hay bán bất kỳ tài sản nào.",
    credits: "Hình coin và nhân vật: tư liệu minh hoạ của dự án; biểu tượng BTC, TRX từ bộ cryptocurrency-icons (CC0). Biểu đồ có ghi \u201cminh hoạ\u201d chỉ thể hiện xu hướng.",
    reduced: "Bạn đang bật chế độ giảm chuyển động nên các hiệu ứng đã được tắt.",
    backToTop: "Về đầu trang",
    closing: "Chip của bạn. Két của họ.",
    accessed: "truy cập",
  },
  en: {
    toc: "Contents",
    close: "Close",
    cover: "Cover",
    dealer: "Dealer's note",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote:
      "The tone is satirical — the numbers are sourced below with access dates. Allegations and press reports are labelled as such; none has a court ruling. Coin prices move daily; prices in the story are tied to the dates noted.",
    disclaimerTitle: "Educational content",
    disclaimer:
      "This is educational content, not investment advice. It critiques how these projects were launched and promoted, using public figures and press reporting; the parties named deny wrongdoing. It does not recommend buying or selling any asset.",
    credits: "Coin and character artwork: project illustration material; BTC and TRX icons from cryptocurrency-icons (CC0). Charts marked \u201cillustrative\u201d show the trend only.",
    reduced: "Reduced motion is on, so effects are disabled.",
    backToTop: "Back to top",
    closing: "Your chips. Their vault.",
    accessed: "accessed",
  },
};
