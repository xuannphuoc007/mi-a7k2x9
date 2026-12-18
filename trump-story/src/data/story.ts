import type { L } from "@/lib/i18n";

/* ------------------------------------------------------------------ */
/* Visual specs: what sits on the felt above the bet slip.             */
/* ------------------------------------------------------------------ */
export type Visual =
  | { kind: "bigword"; word: L; sub?: L }
  | { kind: "coin"; img: string; name: string; from?: L; to?: L; drop?: L }
  | { kind: "coins2"; a: string; b: string; tagA: L; tagB: L }
  | { kind: "slots"; reels: { label: L; value: L; red?: boolean }[] }
  | { kind: "chips"; left: { n: L; label: L; sub: L }; right: { n: L; label: L; sub: L }; plate: L }
  | { kind: "dinner"; seats: L; tag: L; price: L }
  | { kind: "portrait"; img: string; name: L; plaque: L; wide?: boolean }
  | { kind: "poster"; img: string; caption: L }
  | { kind: "scales"; left: L; right: L; subL: L; subR: L }
  | { kind: "gauge"; from: string; to: string; label: L }
  | { kind: "tricards"; cards: { t: L; d: L }[] }
  | { kind: "lawbook"; rows: { d: string; t: L }[] };

export type Fact = { k: L; v: L; red?: boolean };

export type Screen = {
  id: string;
  visual: Visual;
  title: L;
  explain: L;
  facts: Fact[];
  note?: L; // dealer's aside, handwritten
  stamp?: boolean; // "THE HOUSE WINS" ink stamp
};

export type Chapter = { id: string; card: L; name: L; screens: Screen[] };

/* ------------------------------------------------------------------ */
/* Cover                                                               */
/* ------------------------------------------------------------------ */
export const cover = {
  kicker: { vi: "SỰ KIỆN LỚN · 2025–2026", en: "BIG EVENT · 2025–2026" },
  title: { vi: "Nhà cái luôn thắng", en: "The House Always Wins" },
  sub: {
    vi: "Donald Trump, Elon Musk và sòng bạc crypto lớn nhất lịch sử.",
    en: "Donald Trump, Elon Musk and the biggest crypto casino in history.",
  },
  why: {
    vi: "Người từng gọi Bitcoin là \u201ctrò lừa đảo\u201d trở thành tổng thống thân crypto nhất lịch sử Mỹ. Khoảng 2 triệu ví đã trả phí vào cửa. Đọc 10 phút để bạn không phải người tiếp theo.",
    en: "The man who once called Bitcoin \u201ca scam\u201d became America's most crypto-friendly president. Some 2 million wallets paid the cover charge. Ten minutes of reading so you aren't next.",
  },
  marquee: { vi: "AI CŨNG THẮNG*", en: "EVERYBODY WINS*" },
  small: { vi: "*trừ khoảng 2 triệu ví đang lỗ", en: "*except roughly 2 million wallets now underwater" },
  scroll: { vi: "Lăn chuột để vào sòng", en: "Scroll to enter" },
};

/* ------------------------------------------------------------------ */
/* Chapters                                                            */
/* ------------------------------------------------------------------ */
export const chapters: Chapter[] = [
  {
    id: "open",
    card: { vi: "CHƯƠNG 1", en: "CHAPTER 1" },
    name: { vi: "Mở cửa sòng", en: "The Doors Open" },
    screens: [
      {
        id: "scam",
        visual: { kind: "bigword", word: { vi: "\u201cLỪA ĐẢO\u201d", en: "\u201cA SCAM\u201d" }, sub: { vi: "— Donald Trump nói về Bitcoin, 2021", en: "— Donald Trump on Bitcoin, 2021" } },
        title: { vi: "Ông chủ sòng từng rất ghét bài bạc", en: "The house owner used to hate gambling" },
        explain: {
          vi: "Năm 2021, ông Trump gọi Bitcoin là \u201ctrò lừa đảo cạnh tranh với đồng đô la\u201d. Bốn năm sau, chính ông mở sòng.",
          en: "In 2021, Trump called Bitcoin \u201ca scam competing against the dollar\u201d. Four years later, he opened the casino himself.",
        },
        facts: [
          { k: { vi: "2019", en: "2019" }, v: { vi: "Đăng bài: tiền mã hoá \u201ckhông phải tiền\u201d, giá trị \u201cdựa trên không khí\u201d.", en: "Posted that crypto is \u201cnot money\u201d, with value \u201cbased on thin air\u201d." } },
          { k: { vi: "2021", en: "2021" }, v: { vi: "Trả lời phỏng vấn: Bitcoin là \u201ctrò lừa đảo\u201d, nên bị \u201cquản thật chặt\u201d.", en: "Told an interviewer Bitcoin was \u201ca scam\u201d that deserved \u201cvery high regulation\u201d." } },
          { k: { vi: "2024", en: "2024" }, v: { vi: "Quay xe toàn tập: hứa biến Mỹ thành \u201cthủ đô crypto của thế giới\u201d.", en: "Full U-turn: promised to make America \u201cthe crypto capital of the planet\u201d." } },
        ],
        note: { vi: "Ở Vegas, đổi kèo giữa ván là bị mời ra ngoài. Ở đây thì được bầu làm chủ sòng.", en: "In Vegas, switching sides mid-hand gets you escorted out. Here it gets you the casino." },
      },
      {
        id: "campaign",
        visual: {
          kind: "lawbook",
          rows: [
            { d: "7/2024", t: { vi: "Phát biểu tại hội nghị Bitcoin ở Nashville: hứa kho dự trữ Bitcoin quốc gia", en: "Speaks at the Nashville Bitcoin conference: promises a national Bitcoin reserve" } },
            { d: "7/2024", t: { vi: "Hứa thay chủ tịch SEC Gary Gensler — người chuyên đi kiện các công ty crypto", en: "Promises to replace SEC chair Gary Gensler, crypto's chief prosecutor" } },
            { d: "2024", t: { vi: "Chiến dịch nhận quyên góp bằng crypto; ngành crypto chi đậm cho mùa bầu cử", en: "Campaign takes crypto donations; the industry spends big on the election" } },
          ],
        },
        title: { vi: "Ứng viên hứa: nước Mỹ sẽ là thủ đô crypto", en: "The candidate promises a crypto capital" },
        explain: {
          vi: "Chiến dịch 2024 ôm trọn ngành crypto: nhận tiền quyên góp bằng coin, hứa luật thân thiện và một kho dự trữ Bitcoin.",
          en: "The 2024 campaign embraced crypto whole: coin donations, friendly rules, and a promised Bitcoin reserve.",
        },
        facts: [
          { k: { vi: "Lá phiếu", en: "The vote" }, v: { vi: "Ngành crypto trở thành một trong những nhà tài trợ lớn của mùa bầu cử 2024.", en: "Crypto became one of the big donor industries of the 2024 race." } },
          { k: { vi: "Lời hứa", en: "The promise" }, v: { vi: "Sa thải \u201ctrọng tài khó tính\u201d, thay bằng người thân thiện hơn. Lời hứa này được giữ.", en: "Fire the strict referee, hire a friendlier one. This promise was kept." } },
        ],
      },
      {
        id: "launch",
        visual: {
          kind: "coin",
          img: "/trump-coin.png",
          name: "$TRUMP",
          from: { vi: "17/1/2025 · ra mắt", en: "Jan 17, 2025 · launch" },
          to: { vi: "Đỉnh ~75 USD sau 2 ngày", en: "Peak ~$75 in 2 days" },
        },
        title: { vi: "Ba ngày trước nhậm chức, chủ sòng phát hành coin riêng", en: "Three days before the oath, the owner mints his own chips" },
        explain: {
          vi: "Ngày 17/1/2025, coin $TRUMP ra mắt. Hai ngày sau giá chạm ~75 USD — và 80% lượng coin nằm trong tay các công ty của nhà phát hành.",
          en: "On Jan 17, 2025, the $TRUMP coin launched. Two days later it touched ~$75 — with 80% of the supply held by the issuer's own companies.",
        },
        facts: [
          { k: { vi: "80%", en: "80%" }, v: { vi: "800 triệu trên 1 tỷ coin thuộc CIC Digital và Fight Fight Fight — hai công ty liên hệ Trump, mở khoá dần trong 3 năm.", en: "800m of 1bn coins sit with CIC Digital and Fight Fight Fight, two Trump-linked firms, unlocking over 3 years." }, red: true },
          { k: { vi: "Điều khoản", en: "Terms" }, v: { vi: "Người mua phải cam kết không tham gia kiện tập thể chống dự án.", en: "Buyers must waive the right to join class actions against the project." }, red: true },
          { k: { vi: "Phí", en: "The rake" }, v: { vi: "Mỗi lần coin đổi chủ, một phần phí giao dịch chảy về các công ty này.", en: "Every trade routes a cut of fees back to those firms." } },
        ],
        note: { vi: "Sòng mở cửa trước giờ tuyên thệ. Khách đã xếp hàng kín cửa.", en: "The casino opened before the swearing-in. The queue was already around the block." },
      },
    ],
  },
  {
    id: "meme",
    card: { vi: "CHƯƠNG 2", en: "CHAPTER 2" },
    name: { vi: "Bàn memecoin", en: "The Memecoin Table" },
    screens: [
      {
        id: "melania",
        visual: {
          kind: "coins2",
          a: "/trump-coin.png",
          b: "/melania-coin.png",
          tagA: { vi: "$TRUMP · 17/1", en: "$TRUMP · Jan 17" },
          tagB: { vi: "$MELANIA · 19/1", en: "$MELANIA · Jan 19" },
        },
        title: { vi: "Một coin chưa đủ: Đệ nhất phu nhân ra coin thứ hai", en: "One coin wasn't enough: the First Lady mints a second" },
        explain: {
          vi: "Hai ngày sau, 19/1/2025, $MELANIA ra mắt. Tiền người chơi chạy từ coin chồng sang coin vợ — $TRUMP rơi khoảng 40–50% ngay sau tin.",
          en: "Two days later, on Jan 19, 2025, $MELANIA launched. Players' money ran from his coin to hers — $TRUMP dropped about 40–50% on the news.",
        },
        facts: [
          { k: { vi: "19/1", en: "Jan 19" }, v: { vi: "$MELANIA ra mắt ngay giữa lúc $TRUMP còn đang sốt giá.", en: "$MELANIA launched while $TRUMP was still mid-frenzy." } },
          { k: { vi: "−50%", en: "−50%" }, v: { vi: "$TRUMP mất gần nửa giá trị trong vài giờ sau thông báo.", en: "$TRUMP shed nearly half its value within hours of the announcement." }, red: true },
        ],
        note: { vi: "Bàn số 1 chưa kịp gom chip, nhà cái đã mở bàn số 2. Chuyên nghiệp.", en: "Table one hadn't even settled and the house opened table two. Professional." },
      },
      {
        id: "crash",
        visual: {
          kind: "slots",
          reels: [
            { label: { vi: "$TRUMP từ đỉnh", en: "$TRUMP from peak" }, value: { vi: "−92%", en: "−92%" }, red: true },
            { label: { vi: "$MELANIA từ đỉnh", en: "$MELANIA from peak" }, value: { vi: "−99%", en: "−99%" }, red: true },
            { label: { vi: "Người chơi lỗ", en: "Retail losses" }, value: { vi: "4,3 tỷ $", en: "$4.3bn" }, red: true },
          ],
        },
        title: { vi: "Máy kéo dừng: hai coin bay 92% và 99%", en: "The reels stop: the two coins drop 92% and 99%" },
        explain: {
          vi: "Đến đầu 2026, $TRUMP mất ~92% và $MELANIA ~99% từ đỉnh. Gần 2 triệu ví đang lỗ tổng cộng 4,3 tỷ USD.",
          en: "By early 2026, $TRUMP was down ~92% and $MELANIA ~99% from their peaks. Nearly 2 million wallets sat on $4.3bn of losses.",
        },
        facts: [
          { k: { vi: "2 triệu", en: "2 million" }, v: { vi: "Số ví đang lỗ vì hai coin, theo hãng phân tích CryptoRank (2/2026). Đa số là ví nhỏ.", en: "Wallets underwater on the two coins, per analytics firm CryptoRank (Feb 2026). Mostly small ones." }, red: true },
          { k: { vi: "75 → <1 $", en: "$75 → <$1" }, v: { vi: "Một coin $TRUMP mua ở đỉnh 75 USD, đến cuối 2026 còn chưa đầy 1 USD.", en: "A $TRUMP bought at the $75 peak was worth under $1 by late 2026." }, red: true },
        ],
      },
      {
        id: "ratio",
        visual: {
          kind: "chips",
          left: { n: { vi: "45 ví", en: "45 wallets" }, label: { vi: "vào sớm", en: "early entrants" }, sub: { vi: "+1,2 tỷ USD", en: "+$1.2bn" } },
          right: { n: { vi: "~2.000.000 ví", en: "~2,000,000 wallets" }, label: { vi: "vào sau", en: "late entrants" }, sub: { vi: "−4,3 tỷ USD", en: "−$4.3bn" } },
          plate: { vi: "Nhà cái thắng 1 — người chơi mất 20", en: "House wins 1 — players lose 20" },
        },
        title: { vi: "Cứ 1 đô nhà cái thắng, người chơi mất 20 đô", en: "For every dollar the house won, players lost twenty" },
        explain: {
          vi: "45 ví vào sớm lãi 1,2 tỷ USD. Nhà phát hành thu thêm ít nhất 635 triệu USD từ coin, theo chính bản kê khai tài sản của tổng thống.",
          en: "45 early wallets made $1.2bn. The issuer collected at least another $635m from the coin, per the president's own financial disclosure.",
        },
        facts: [
          { k: { vi: "635 tr $", en: "$635m" }, v: { vi: "Thu nhập từ coin $TRUMP trong kê khai tài sản công bố 6/2026.", en: "Meme-coin income in the June 2026 financial disclosure." } },
          { k: { vi: "2,7 tỷ $", en: "$2.7bn" }, v: { vi: "Token của nhóm phát hành còn khoá đến 2028 — ván chót vẫn chưa chia bài.", en: "Issuer tokens stay locked until 2028 — the final hand hasn't been dealt." }, red: true },
        ],
        note: { vi: "Đừng buồn nếu bạn lỗ. Về mặt thống kê, bạn có 2 triệu người bạn.", en: "Don't feel bad about losing. Statistically, you have two million friends." },
        stamp: true,
      },
    ],
  },
  {
    id: "vip",
    card: { vi: "CHƯƠNG 3", en: "CHAPTER 3" },
    name: { vi: "Phòng VIP", en: "The VIP Room" },
    screens: [
      {
        id: "dinner1",
        visual: { kind: "dinner", seats: { vi: "220 GHẾ", en: "220 SEATS" }, tag: { vi: "Giá vé: mua thật nhiều coin", en: "Ticket price: buy a lot of coins" }, price: { vi: "+50% trong 1 ngày", en: "+50% in one day" } },
        title: { vi: "Mua đủ coin, được ăn tối với tổng thống", en: "Buy enough coins, get dinner with the president" },
        explain: {
          vi: "Tháng 4/2025, website của coin thông báo: 220 người giữ nhiều $TRUMP nhất được mời ăn tối với ông Trump. Giá coin vọt hơn 50% ngay hôm đó.",
          en: "In April 2025, the coin's website announced dinner with Trump for its 220 biggest holders. The price jumped over 50% that day.",
        },
        facts: [
          { k: { vi: "22/5/2025", en: "May 22, 2025" }, v: { vi: "Bữa tối diễn ra tại câu lạc bộ golf của ông Trump; top 25 được tiếp riêng và tham quan.", en: "Dinner held at Trump's golf club; the top 25 got a private reception and tour." } },
          { k: { vi: "Ghế = coin", en: "Seat = coins" }, v: { vi: "Suất mời tính theo lượng coin nắm giữ bình quân — một cuộc đấu giá trá hình.", en: "Seats ranked by average holdings — an auction in costume." }, red: true },
        ],
        note: { vi: "Sòng nào cũng có phòng VIP. Khác ở chỗ phòng này nằm cạnh Nhà Trắng.", en: "Every casino has a VIP room. This one just happens to sit next to the White House." },
      },
      {
        id: "foreign",
        visual: {
          kind: "lawbook",
          rows: [
            { d: ">50%", t: { vi: "Số ví trên bảng xếp hạng dự tiệc nạp tiền từ các sàn không phục vụ khách Mỹ", en: "Of leaderboard wallets funded via exchanges that bar US customers" } },
            { d: "75 tr $", t: { vi: "Justin Sun — khách số 1 của bữa tối — đã rót vào dự án WLFI của gia đình", en: "Justin Sun, the dinner's No.1 guest, had put into the family's WLFI project" } },
            { d: "2/2025", t: { vi: "Vụ kiện của SEC với Sun được tạm dừng; Sun nói hai việc không liên quan", en: "The SEC's case against Sun was paused; Sun says the two are unrelated" } },
          ],
        },
        title: { vi: "Hơn nửa số khách VIP nạp tiền từ sàn cấm người Mỹ", en: "Over half the VIP guests funded from exchanges barring Americans" },
        explain: {
          vi: "Tổ chức Public Citizen soi bảng xếp hạng: quá nửa số ví mua suất dự tiệc nhiều khả năng là tiền từ nước ngoài — mua ghế ngồi gần tổng thống Mỹ.",
          en: "Public Citizen checked the leaderboard: over half the wallets likely held foreign money — buying seats near a US president.",
        },
        facts: [
          { k: { vi: "Xung đột", en: "Conflict" }, v: { vi: "Giới nghiên cứu đạo đức công vụ gọi đây là xung đột lợi ích chưa từng có tiền lệ.", en: "Ethics scholars call it a conflict of interest without precedent." }, red: true },
        ],
      },
      {
        id: "dinner3",
        visual: {
          kind: "coin",
          img: "/trump-coin.png",
          name: "$TRUMP",
          from: { vi: "Đỉnh 1/2025: ~75 USD", en: "Peak Jan 2025: ~$75" },
          to: { vi: "Bữa tối 22/11/2026: ~0,9 USD", en: "Dinner Nov 22, 2026: ~$0.9" },
          drop: { vi: "−98,8%", en: "−98.8%" },
        },
        title: { vi: "Bữa tối tiếp theo: món cũ, giá vé rẻ hơn 98%", en: "The next dinner: same menu, tickets 98% off" },
        explain: {
          vi: "Ngày 22/11/2026, lại một bữa tối cho holder — khi coin đã xuống dưới 1 USD. Lần này chỉ 130 ví đủ chuẩn ngồi vào bàn.",
          en: "On Nov 22, 2026, another holders' dinner — with the coin under $1. This time only 130 wallets qualified for a seat.",
        },
        facts: [
          { k: { vi: "130 ví", en: "130 wallets" }, v: { vi: "Số ví trên bảng xếp hạng chốt cho bữa tối cuối 2026, so với 220 suất năm 2025.", en: "Wallets on the closing leaderboard for the late-2026 dinner, versus 220 seats in 2025." } },
          { k: { vi: "~0,9 $", en: "~$0.9" }, v: { vi: "Giá $TRUMP quanh ngày diễn ra bữa tối, theo The Block.", en: "$TRUMP's price around dinner day, per The Block." }, red: true },
        ],
        note: { vi: "Thực đơn không đổi. Chỉ có khoản lỗ của khách là được phục vụ trước.", en: "The menu hasn't changed. Only the guests' losses get served first." },
        stamp: true,
      },
    ],
  },
  {
    id: "rules",
    card: { vi: "CHƯƠNG 4", en: "CHAPTER 4" },
    name: { vi: "Quầy đổi luật", en: "The Rules Counter" },
    screens: [
      {
        id: "sbr",
        visual: {
          kind: "slots",
          reels: [
            { label: { vi: "Kho dự trữ Bitcoin", en: "Bitcoin reserve" }, value: { vi: "~200.000 BTC", en: "~200,000 BTC" } },
            { label: { vi: "Trị giá lúc lập", en: "Value at creation" }, value: { vi: "~17 tỷ $", en: "~$17bn" } },
          ],
        },
        title: { vi: "Nước Mỹ lập kho dự trữ Bitcoin thật", en: "America builds a real Bitcoin reserve" },
        explain: {
          vi: "Ngày 6/3/2025, sắc lệnh lập Kho dự trữ Bitcoin chiến lược: ~200.000 BTC tịch thu từ các vụ án được giữ làm tài sản quốc gia, không đem bán.",
          en: "On Mar 6, 2025, an executive order created the Strategic Bitcoin Reserve: ~200,000 seized BTC held as a national asset, not to be sold.",
        },
        facts: [
          { k: { vi: "1/2025", en: "Jan 2025" }, v: { vi: "Sắc lệnh đầu tiên coi tài sản số là ưu tiên quốc gia, cấm phát hành đô la số CBDC.", en: "A first order made digital assets a national priority and banned a CBDC." } },
          { k: { vi: "Có thật", en: "For real" }, v: { vi: "Đây là chính sách thật, có giá trị dài hạn — không phải memecoin.", en: "This one is real, durable policy — not a memecoin." } },
        ],
        note: { vi: "Công bằng mà nói: ván này nhà cái chơi đẹp.", en: "Credit where due: this hand, the house played it straight." },
      },
      {
        id: "genius",
        visual: {
          kind: "lawbook",
          rows: [
            { d: "18/7/2025", t: { vi: "GENIUS Act được ký — luật liên bang đầu tiên cho stablecoin", en: "GENIUS Act signed — the first federal stablecoin law" } },
            { d: "100%", t: { vi: "Stablecoin phải có đủ dự trữ bằng tiền mặt và trái phiếu Mỹ, kiểm toán định kỳ", en: "Stablecoins must hold full cash & T-bill reserves, with regular audits" } },
            { d: "Lưỡng đảng", t: { vi: "Luật được cả hai đảng bấm nút — hiếm có ở Washington", en: "Passed with both parties' votes — rare in Washington" } },
          ],
        },
        title: { vi: "Lần đầu tiên, stablecoin có luật riêng", en: "For the first time, stablecoins get their own law" },
        explain: {
          vi: "GENIUS Act là bước tiến thật: đồng đô la số phải có tiền thật đứng sau. Chỉ có một chi tiết nhỏ: gia đình người ký luật cũng đang bán một đồng đô la số.",
          en: "The GENIUS Act is real progress: digital dollars must hold real money behind them. One small detail: the signer's family also sells a digital dollar.",
        },
        facts: [
          { k: { vi: "USD1", en: "USD1" }, v: { vi: "Stablecoin của công ty gia đình Trump ra mắt 3/2025 — bốn tháng trước khi luật được ký.", en: "The Trump family firm's stablecoin launched in Mar 2025 — four months before the law was signed." }, red: true },
        ],
      },
      {
        id: "referee",
        visual: { kind: "portrait", img: "/cz.png", name: { vi: "CZ — nhà sáng lập Binance", en: "CZ — Binance founder" }, plaque: { vi: "Nhận tội 2023 · Ân xá 10/2025", en: "Pleaded guilty 2023 · Pardoned Oct 2025" } },
        title: { vi: "Trọng tài mới của sòng rất, rất thân thiện", en: "The casino's new referee is very, very friendly" },
        explain: {
          vi: "SEC giải tán tổ cưỡng chế crypto, đóng hơn 10 cuộc điều tra, tuyên bố memecoin ngoài thẩm quyền. Tháng 10/2025, nhà sáng lập Binance được ân xá vô điều kiện.",
          en: "The SEC disbanded its crypto enforcement unit, closed 10+ probes and declared memecoins outside its remit. In Oct 2025, Binance's founder got a full pardon.",
        },
        facts: [
          { k: { vi: "4,3 tỷ $", en: "$4.3bn" }, v: { vi: "Tiền phạt Binance từng nộp năm 2023 khi nhận tội vi phạm luật chống rửa tiền.", en: "The fine Binance paid in 2023 after pleading guilty to anti-money-laundering failures." } },
          { k: { vi: "2 tỷ $", en: "$2bn" }, v: { vi: "Quỹ MGX (Abu Dhabi) rót vào Binance — thanh toán bằng USD1, stablecoin của gia đình tổng thống.", en: "MGX (Abu Dhabi) invested in Binance — paid in USD1, the first family's stablecoin." }, red: true },
          { k: { vi: "2/2025", en: "Feb 2025" }, v: { vi: "SEC: memecoin nói chung không thuộc thẩm quyền chứng khoán của chúng tôi.", en: "SEC: memecoins generally fall outside our securities remit." } },
        ],
        note: { vi: "Khi trọng tài đổi áo theo màu nhà cái, kết quả trận đấu dễ đoán hẳn.", en: "When the referee wears the house's colors, the match gets easier to call." },
      },
    ],
  },
  {
    id: "vault",
    card: { vi: "CHƯƠNG 5", en: "CHAPTER 5" },
    name: { vi: "Két của gia đình", en: "The Family Vault" },
    screens: [
      {
        id: "wlfi",
        visual: {
          kind: "coin",
          img: "/wlfi.png",
          name: "WLFI",
          from: { vi: "Đồng sáng lập: gia đình Trump", en: "Co-founded by the Trump family" },
          to: { vi: "Gia đình hưởng 75% tiền bán token", en: "Family takes 75% of token sales" },
        },
        title: { vi: "Công ty crypto của gia đình: hưởng 75% tiền bán coin", en: "The family crypto firm: 75% of every token sale" },
        explain: {
          vi: "World Liberty Financial do gia đình Trump đồng sáng lập ngay trước bầu cử 2024. Theo thoả thuận công bố, gia đình nhận 75% tiền bán token WLFI.",
          en: "World Liberty Financial was co-founded by the Trump family just before the 2024 election. Per disclosed terms, the family takes 75% of WLFI token sale proceeds.",
        },
        facts: [
          { k: { vi: "~987 tr $", en: "~$987m" }, v: { vi: "Ước tính tiền về gia đình từ các đợt bán token WLFI đã công bố (Reuters).", en: "Estimated family take from disclosed WLFI token sales (Reuters)." } },
          { k: { vi: "1,4 tỷ $", en: "$1.4bn" }, v: { vi: "Thu nhập liên quan crypto năm 2025 trong bản kê khai của tổng thống.", en: "Crypto-related income for 2025 in the president's disclosure." } },
        ],
        note: { vi: "Két này không nằm sau quầy. Nó ghi thẳng tên chủ sòng.", en: "This vault isn't behind the counter. It has the owner's name on the door." },
      },
      {
        id: "usd1",
        visual: {
          kind: "coin",
          img: "/usd1.png",
          name: "USD1",
          from: { vi: "3/2025 · ra mắt", en: "Mar 2025 · launch" },
          to: { vi: "Cung đỉnh ~6 tỷ USD", en: "Peak supply ~$6bn" },
        },
        title: { vi: "Đồng đô la số mang họ tổng thống", en: "A digital dollar with the president's name on it" },
        explain: {
          vi: "USD1 — stablecoin của WLFI — phình lên nhờ thương vụ 2 tỷ USD của quỹ Abu Dhabi rót vào Binance. Lãi từ kho dự trữ chảy về nhà phát hành.",
          en: "USD1 — WLFI's stablecoin — ballooned on the back of Abu Dhabi's $2bn Binance deal. Reserve interest flows to the issuer.",
        },
        facts: [
          { k: { vi: "Lãi kép", en: "The interest" }, v: { vi: "Người giữ USD1 không nhận lãi; lãi trái phiếu trong kho dự trữ thuộc về nhà phát hành.", en: "USD1 holders earn nothing; T-bill interest in the reserve belongs to the issuer." } },
          { k: { vi: "Trùng vai", en: "Dual role" }, v: { vi: "Người định hình luật stablecoin và người bán stablecoin là một nhà.", en: "The family shaping stablecoin law and the family selling a stablecoin are the same family." }, red: true },
        ],
      },
      {
        id: "depeg",
        visual: { kind: "gauge", from: "1,00", to: "0,94", label: { vi: "USD1 tuột mốc 1 đô · 28/11/2026", en: "USD1 slips the $1 peg · Nov 28, 2026" } },
        title: { vi: "Tháng trước: két kẹt cửa", en: "Last month: the vault door jammed" },
        explain: {
          vi: "Cuối tháng 11/2026, token WLFI sập xuống đáy lịch sử; USD1 tuột mốc 1 đô, xuống 0,94. Một pool cho vay 105 triệu USD chỉ còn chưa tới 10 đô cho người muốn rút.",
          en: "In late Nov 2026, WLFI crashed to a record low; USD1 slipped to $0.94. A $105m lending pool had under $10 left for withdrawals.",
        },
        facts: [
          { k: { vi: "−50%", en: "−50%" }, v: { vi: "WLFI mất quá nửa giá trị trong một cuối tuần; tính từ đỉnh đã bay ~98%.", en: "WLFI halved in a weekend; down ~98% from its peak." }, red: true },
          { k: { vi: "75 tr $", en: "$75m" }, v: { vi: "Dự án từng vay bằng cách thế chấp chính token mình phát hành.", en: "The project had borrowed against its own token as collateral." }, red: true },
          { k: { vi: "6 → 2,5 tỷ", en: "6 → 2.5bn" }, v: { vi: "Cung USD1 co lại hơn một nửa; công ty nói dự trữ vẫn đủ 1:1.", en: "USD1 supply more than halved; the firm says reserves remain 1:1." } },
        ],
        note: { vi: "Khi nhà cái phải đem chip của mình đi cầm cố, hãy để ý cửa thoát hiểm.", en: "When the house starts pawning its own chips, locate the fire exit." },
      },
    ],
  },
  {
    id: "elon",
    card: { vi: "CHƯƠNG 6", en: "CHAPTER 6" },
    name: { vi: "Người bạn ở bàn bên", en: "The Friend at the Next Table" },
    screens: [
      {
        id: "dogefather",
        visual: { kind: "portrait", img: "/elon.webp", name: { vi: "Elon Musk", en: "Elon Musk" }, plaque: { vi: "\u201cDogefather\u201d · không phát hành coin nào", en: "\u201cDogefather\u201d · never issued a coin" }, wide: true },
        title: { vi: "Người không phát hành coin vẫn úp bô được", en: "You don't need to issue a coin to dump on the crowd" },
        explain: {
          vi: "Elon Musk chưa từng phát hành coin. Ông chỉ cần đăng bài: các tweet về Dogecoin từng thổi giá +15%, +50% mỗi lần — cho tới đêm lên truyền hình.",
          en: "Elon Musk never issued a coin. He just posted: his Dogecoin tweets pumped the price +15%, +50% a time — until the night he went on TV.",
        },
        facts: [
          { k: { vi: "4/2019", en: "Apr 2019" }, v: { vi: "Tweet đầu tiên về Dogecoin: giá +15%.", en: "First Dogecoin tweet: +15%." } },
          { k: { vi: "1–2/2021", en: "Jan–Feb 2021" }, v: { vi: "\u201cCoin của nhân dân\u201d, đổi tiểu sử thành \u201ccựu CEO Dogecoin\u201d: mỗi lần +50%.", en: "\u201cThe people's crypto\u201d, bio set to \u201cformer Dogecoin CEO\u201d: +50% each time." } },
          { k: { vi: "0,7376 $", en: "$0.7376" }, v: { vi: "Đỉnh lịch sử của DOGE — ngay trước đêm diễn SNL 8/5/2021.", en: "DOGE's all-time high — right before the May 8, 2021 SNL night." } },
        ],
      },
      {
        id: "snl",
        visual: {
          kind: "slots",
          reels: [
            { label: { vi: "Trong đêm SNL", en: "During SNL" }, value: { vi: "−30%", en: "−30%" }, red: true },
            { label: { vi: "Một năm sau", en: "One year later" }, value: { vi: "−91%", en: "−91%" }, red: true },
          ],
        },
        title: { vi: "Lên TV, gọi coin mình bơm là \u201ctrò kiếm chác\u201d", en: "On live TV, he called the coin he pumped \u201ca hustle\u201d" },
        explain: {
          vi: "Ngay trên sóng SNL, Musk gọi Dogecoin là \u201ca hustle\u201d — trò kiếm chác. Giá sập gần 30% trong đêm; một năm sau còn mất 91% so với đỉnh.",
          en: "Live on SNL, Musk called Dogecoin \u201ca hustle\u201d. It fell nearly 30% overnight; a year on it was 91% below the peak.",
        },
        facts: [
          { k: { vi: "8/5/2021", en: "May 8, 2021" }, v: { vi: "Robinhood còn sập tính năng giao dịch crypto vì người bán tháo quá đông.", en: "Robinhood's crypto trading buckled under the stampede out." }, red: true },
          { k: { vi: "258 tỷ $", en: "$258bn" }, v: { vi: "Mức đòi bồi thường trong vụ kiện cáo buộc ông thổi giá DOGE — toà bác năm 2024.", en: "Damages sought in a suit alleging he pumped DOGE — dismissed in 2024." } },
        ],
        note: { vi: "Người ta mất tiền thật vì một tiểu phẩm hài. Đến đoạn này thì không ai cười.", en: "People lost real money to a comedy sketch. Nobody laughed at that part." },
      },
      {
        id: "doge-dept",
        visual: {
          kind: "lawbook",
          rows: [
            { d: "11/2024", t: { vi: "Musk cầm bộ mới tên \u201cD.O.G.E.\u201d — trùng tên coin; DOGE +200% hậu bầu cử", en: "Musk heads a new \u201cD.O.G.E.\u201d department; the coin pumps +200% post-election" } },
            { d: "+14%", t: { vi: "Logo chú chó thoáng xuất hiện trên website của bộ — giá lại vọt", en: "The dog logo flashes on the department site — another spike" } },
            { d: "6/2025", t: { vi: "Cãi nhau với Trump trên mạng: DOGE −22% một tuần, $TRUMP cũng sập theo", en: "The online feud with Trump: DOGE −22% in a week, $TRUMP down too" } },
          ],
        },
        title: { vi: "Đặt tên bộ trùng tên coin — giá lại bay, rồi lại rơi", en: "Name a department after the coin — pump, then dump, again" },
        explain: {
          vi: "Không cần mua một đồng coin nào: chỉ cái tên \u201cD.O.G.E.\u201d đã đủ thổi giá. Rồi hai người bạn cãi nhau, và người giữ coin lại là bên trả tiền.",
          en: "No one had to buy a single coin: the name \u201cD.O.G.E.\u201d alone moved the price. Then the two friends fell out — and coin holders footed the bill.",
        },
        facts: [
          { k: { vi: "5/6/2025", en: "Jun 5, 2025" }, v: { vi: "Ngày cãi nhau to nhất: DOGE về 0,17 USD; Musk rời bộ, thị trường bay hàng tỷ USD.", en: "Peak-feud day: DOGE at $0.17; Musk out of the department, billions wiped off the market." }, red: true },
          { k: { vi: "11/6/2025", en: "Jun 11, 2025" }, v: { vi: "Musk đăng lời xin lỗi — DOGE +3% trong vài phút. Bàn phím vẫn còn phép.", en: "Musk posted an apology — DOGE +3% in minutes. The keyboard still works." } },
          { k: { vi: "12/2026", en: "Dec 2026" }, v: { vi: "DOGE quanh 0,09 USD — thấp hơn đỉnh 2021 khoảng 88%.", en: "DOGE sits near $0.09 — roughly 88% below the 2021 peak." }, red: true },
        ],
        note: { vi: "Bàn bên không bán vé vào cửa. Họ úp bô miễn phí, bằng bàn phím.", en: "The next table never sold tickets. They dump on you free of charge, by keyboard." },
        stamp: true,
      },
    ],
  },
  {
    id: "loudspeaker",
    card: { vi: "CHƯƠNG 7", en: "CHAPTER 7" },
    name: { vi: "Cái loa trong sòng", en: "The Casino Loudspeaker" },
    screens: [
      {
        id: "reserve-post",
        visual: {
          kind: "lawbook",
          rows: [
            { d: "2/3/2025", t: { vi: "Một bài đăng trên Truth Social nêu tên XRP, SOL, ADA cho kho dự trữ quốc gia", en: "One Truth Social post names XRP, SOL and ADA for a national reserve" } },
            { d: "+63%", t: { vi: "ADA vọt 63% trong 2 giờ; SOL +23%, XRP +32% — chỉ nhờ một bài đăng", en: "ADA jumps 63% in two hours; SOL +23%, XRP +32% — on one post" } },
            { d: "6/3/2025", t: { vi: "Sắc lệnh chính thức chỉ nêu Bitcoin; các coin kia rơi ngược trở lại", en: "The actual executive order names only Bitcoin; the rest fall back down" } },
          ],
        },
        title: { vi: "Một bài đăng, coin bay 63%. Rồi rơi tự do.", en: "One post, a coin up 63%. Then straight back down." },
        explain: {
          vi: "Ngày 2/3/2025, một bài đăng của tổng thống thổi ADA, SOL, XRP dựng đứng. Bốn ngày sau, văn bản thật chỉ có Bitcoin — ai đu đỉnh theo bài đăng thì tự lo.",
          en: "On Mar 2, 2025, one presidential post sent ADA, SOL and XRP vertical. Four days later the real order covered only Bitcoin — top buyers were on their own.",
        },
        facts: [
          { k: { vi: "Ai soạn?", en: "Who wrote it?" }, v: { vi: "Politico: bài đăng do người của hãng lobby có khách hàng là Ripple soạn sẵn; ông Trump \u201cnổi giận\u201d khi biết.", en: "Politico: the post was drafted by staff of a lobbying firm whose clients include Ripple; Trump was \u201cfurious\u201d when he found out." }, red: true },
          { k: { vi: "200 tr $", en: "$200m" }, v: { vi: "Vài giờ trước bài đăng, một ví ẩn danh mở vị thế long 50x trị giá 200 triệu USD — lãi ~7 triệu USD trong một ngày. Nghị sĩ Schiff đòi điều tra giao dịch nội gián.", en: "Hours before the post, an anonymous wallet opened $200m of 50x longs — ~$7m profit in a day. Sen. Schiff demanded an insider-trading probe." }, red: true },
        ],
        note: { vi: "Người thường cần cả đội kéo giá. Ở đây chỉ cần một ngón tay cái.", en: "Mortals need a whole team to pump a price. Here it takes one thumb." },
      },
      {
        id: "greattime",
        visual: {
          kind: "bigword",
          word: { vi: "\u201cGREAT TIME TO BUY!!!\u201d", en: "\u201cGREAT TIME TO BUY!!!\u201d" },
          sub: { vi: "9:37 sáng 9/4/2025 — bốn tiếng trước khi quay xe thuế quan", en: "9:37am, Apr 9, 2025 — four hours before the tariff U-turn" },
        },
        title: { vi: "Dìm cả chợ bằng thuế, hô \u201cmua đi\u201d, rồi quay xe", en: "Sink the market with tariffs, yell \u201cbuy\u201d, then U-turn" },
        explain: {
          vi: "Thuế quan 2/4 làm thị trường sập. Sáng 9/4, ông đăng \u201cTHIS IS A GREAT TIME TO BUY!!!\u201d — bốn tiếng sau tuyên bố hoãn thuế 90 ngày, thị trường bùng nổ. Ai biết trước, người đó thắng.",
          en: "The Apr 2 tariffs sank the market. On Apr 9 he posted \u201cTHIS IS A GREAT TIME TO BUY!!!\u201d — four hours later came the 90-day pause and a historic rally. Whoever knew first, won.",
        },
        facts: [
          { k: { vi: "SEC đâu?", en: "Where's the SEC?" }, v: { vi: "Schumer, Warren và các nghị sĩ gửi thư yêu cầu SEC điều tra thao túng thị trường và nội gián — kể cả việc người nhà tổng thống có biết trước hay không.", en: "Schumer, Warren and colleagues asked the SEC to probe manipulation and insider trading — including whether the president's family knew in advance." }, red: true },
          { k: { vi: "\u201cDJT\u201d", en: "\u201cDJT\u201d" }, v: { vi: "Bài đăng ký tên \u201cDJT\u201d — vừa là tên viết tắt, vừa là mã cổ phiếu công ty truyền thông của chính ông.", en: "The post was signed \u201cDJT\u201d — his initials, and the ticker of his own media company." } },
          { k: { vi: "Hạ viện", en: "The House" }, v: { vi: "Nhóm Dân chủ Uỷ ban Tài chính Hạ viện: \u201cmàn thao túng thị trường lớn nhất thế giới\u201d. Chưa có kết luận chính thức nào.", en: "House Financial Services Democrats: \u201cthe world's biggest market manipulation scheme\u201d. No official finding to date." } },
        ],
      },
      {
        id: "oct10",
        visual: {
          kind: "slots",
          reels: [
            { label: { vi: "Thanh lý trong 24 giờ", en: "Liquidated in 24h" }, value: { vi: "19 tỷ $", en: "$19bn" }, red: true },
            { label: { vi: "Tài khoản cháy", en: "Accounts zeroed" }, value: { vi: "1,6 triệu", en: "1.6 million" }, red: true },
            { label: { vi: "Một ví short trước tin", en: "One wallet, short before" }, value: { vi: "+~190 tr $", en: "+~$190m" } },
          ],
        },
        title: { vi: "Đêm 10/10: một bài đăng, 19 tỷ đô bốc hơi", en: "The night of Oct 10: one post, $19bn gone" },
        explain: {
          vi: "20:50 tối 10/10/2025, bài đăng doạ thuế 100% lên hàng Trung Quốc. Trong 24 giờ, 19 tỷ USD vị thế bị thanh lý — cú cháy tài khoản lớn nhất lịch sử crypto.",
          en: "At 20:50 UTC on Oct 10, 2025, a post threatened 100% tariffs on China. Within 24 hours, $19bn of positions were liquidated — the largest wipeout in crypto history.",
        },
        facts: [
          { k: { vi: "30 phút", en: "30 minutes" }, v: { vi: "Trước bài đăng, một ví mở short ~1,1 tỷ USD trên Hyperliquid; lãi gần 200 triệu USD. Cả mạng tố \u201cđánh hơi tin trước\u201d — ví này phủ nhận.", en: "Before the post, one wallet opened ~$1.1bn of Hyperliquid shorts; nearly $200m profit. The internet cried front-running — the wallet denies it." }, red: true },
          { k: { vi: "Điều tra?", en: "Any probe?" }, v: { vi: "Tính đến giữa 10/2025, không có cuộc điều tra chính thức nào được công bố. Trọng tài thân thiện có cái lợi của nó.", en: "As of mid-Oct 2025, no formal investigation had been announced. A friendly referee has its uses." }, red: true },
        ],
        note: { vi: "Loa phóng thanh ở sòng khác chỉ đọc kết quả. Loa ở sòng này quyết định kết quả.", en: "Other casinos' loudspeakers announce the results. This one decides them." },
        stamp: true,
      },
    ],
  },
  {
    id: "count",
    card: { vi: "CHƯƠNG 8", en: "CHAPTER 8" },
    name: { vi: "Buồng đếm tiền", en: "The Counting Room" },
    screens: [
      {
        id: "scales",
        visual: {
          kind: "scales",
          left: { vi: "+2,3 tỷ $", en: "+$2.3bn" },
          right: { vi: "−2,3 tỷ $", en: "−$2.3bn" },
          subL: { vi: "gia đình Trump", en: "the Trump family" },
          subR: { vi: "nhà đầu tư bên ngoài", en: "outside investors" },
        },
        title: { vi: "Một bên cộng 2,3 tỷ. Một bên trừ đúng 2,3 tỷ.", en: "One side gained $2.3bn. The other lost exactly $2.3bn." },
        explain: {
          vi: "Reuters tính đến 4/2026: gia đình Trump lãi ít nhất 2,3 tỷ USD từ 4 dự án crypto, gần như không bỏ vốn. Nhà đầu tư bên ngoài lỗ đúng chừng ấy.",
          en: "Reuters, through Apr 2026: the Trump family made at least $2.3bn from four crypto ventures with almost no capital in. Outside investors lost the same amount.",
        },
        facts: [
          { k: { vi: "4 dự án", en: "4 ventures" }, v: { vi: "Memecoin, WLFI/USD1, công ty đào Bitcoin và truyền thông — trọn bộ từ A đến Z.", en: "Memecoins, WLFI/USD1, Bitcoin mining and media — the full menu." } },
          { k: { vi: "~3 tỷ $", en: "~$3bn" }, v: { vi: "Ước tính của Center for American Progress cho tổng thu nhiệm kỳ 2, trong đó hơn 2 tỷ từ crypto (11/2026).", en: "Center for American Progress estimate for total second-term earnings, over $2bn of it crypto (Nov 2026)." } },
        ],
        note: { vi: "Cái cân này cân bằng tuyệt đối. Tiền không biến mất — nó chỉ đổi túi.", en: "The scale balances perfectly. Money never vanishes — it just changes pockets." },
      },
      {
        id: "burn",
        visual: {
          kind: "slots",
          reels: [
            { label: { vi: "Tài sản crypto gắn gia đình, 2026", en: "Family-linked crypto holdings, 2026" }, value: { vi: "−88%", en: "−88%" }, red: true },
            { label: { vi: "Bay trong năm", en: "Gone in a year" }, value: { vi: "~4 tỷ $", en: "~$4bn" }, red: true },
          ],
        },
        title: { vi: "Rồi cả sòng bốc cháy", en: "Then the casino caught fire" },
        explain: {
          vi: "Thị trường crypto 2026 lao dốc. Giá trị ba khoản crypto gắn với gia đình bay khoảng 4 tỷ USD trong năm — giảm 88% (CNBC, 12/2026).",
          en: "Crypto slumped through 2026. Three family-linked crypto holdings shed about $4bn in value — down 88% (CNBC, Dec 2026).",
        },
        facts: [
          { k: { vi: "Trên giấy", en: "On paper" }, v: { vi: "Phần bay hơi chủ yếu là giá trị token đang nắm giữ — tiền trên giấy.", en: "What evaporated was mostly the paper value of tokens still held." } },
          { k: { vi: "Tiền tươi", en: "In cash" }, v: { vi: "Phí giao dịch và tiền bán token đã thu từ 2025 — là tiền thật, đã về két.", en: "Trading fees and token-sale proceeds were banked back in 2025 — real money, already in the vault." }, red: true },
        ],
        note: { vi: "Giấy ghi nợ thì cháy được. Tiền mặt đã rút từ 2025 thì không.", en: "IOUs burn. Cash withdrawn in 2025 doesn't." },
      },
      {
        id: "whopays",
        visual: { kind: "bigword", word: { vi: "AI TRẢ TIỀN?", en: "WHO PAYS?" }, sub: { vi: "Gợi ý: không phải \u201cthị trường\u201d", en: "Hint: not \u201cthe market\u201d" } },
        title: { vi: "Bữa tiệc nào cũng có người nhận hoá đơn", en: "Every party sends somebody the bill" },
        explain: {
          vi: "Không phải \u201cthị trường\u201d trả. Là 2 triệu ví nhỏ mua ở đỉnh, người gửi tiền kẹt trong pool, và người tin rằng coin có tên tổng thống thì không thể sập.",
          en: "\u201cThe market\u201d didn't pay. Two million small wallets who bought the top did, plus depositors stuck in pools, and everyone who believed a president's coin couldn't fall.",
        },
        facts: [
          { k: { vi: "20 : 1", en: "20 : 1" }, v: { vi: "Tỷ lệ tiền người chơi mất trên mỗi đô insider kiếm được ở bàn memecoin.", en: "Dollars lost by players per dollar made by insiders at the memecoin table." }, red: true },
        ],
        stamp: true,
      },
    ],
  },
  {
    id: "cashout",
    card: { vi: "CHƯƠNG 9", en: "CHAPTER 9" },
    name: { vi: "Tàn cuộc", en: "Cashing Out" },
    screens: [
      {
        id: "fair",
        visual: {
          kind: "lawbook",
          rows: [
            { d: "✓", t: { vi: "GENIUS Act vẫn còn đó — stablecoin có luật, có kiểm toán", en: "The GENIUS Act stands — stablecoins have law and audits" } },
            { d: "✓", t: { vi: "Kho dự trữ Bitcoin vẫn còn đó — BTC có ghế trong tài sản quốc gia", en: "The Bitcoin reserve stands — BTC has a seat among national assets" } },
            { d: "✓", t: { vi: "Ngân hàng, quỹ đầu tư đã bước hẳn vào thị trường", en: "Banks and funds have stepped into the market for good" } },
          ],
        },
        title: { vi: "Công bằng: có những thứ ở lại sau bữa tiệc", en: "To be fair: some things outlast the party" },
        explain: {
          vi: "Luật chơi rõ hơn là có thật. Khung pháp lý, kho dự trữ, dòng vốn tổ chức — những thứ này nhiều khả năng sống lâu hơn một nhiệm kỳ.",
          en: "The clearer rules are real. The legal framework, the reserve, institutional money — these will likely outlive one term.",
        },
        facts: [
          { k: { vi: "Di sản", en: "The legacy" }, v: { vi: "Ngay cả người chỉ trích gay gắt nhất cũng thừa nhận: ngành crypto Mỹ được hợp pháp hoá trong giai đoạn này.", en: "Even the harshest critics concede: US crypto got legitimized in this era." } },
        ],
      },
      {
        id: "but",
        visual: { kind: "bigword", word: { vi: "NHƯNG…", en: "BUT…" }, sub: { vi: "luật thân thiện đổi theo người cầm quyền", en: "friendly rules change with the ruler" } },
        title: { vi: "Luật dựa vào thiện chí thì đổi theo người cầm quyền", en: "Rules built on goodwill change with whoever holds power" },
        explain: {
          vi: "Quy định thân thiện nhờ một chính quyền thì có thể đổi cùng chính quyền. Và khi dự án của người làm luật cạnh tranh với dự án của bạn — bàn chơi không cân.",
          en: "Rules that are friendly by one administration's grace can flip with the next. And when the lawmaker's own project competes with yours, the table isn't level.",
        },
        facts: [
          { k: { vi: "Niềm tin", en: "Trust" }, v: { vi: "Mỗi cú úp bô gắn mác chính trị lại bào mòn niềm tin chung của cả thị trường.", en: "Every politically branded rug wears down trust in the whole market." }, red: true },
          { k: { vi: "Lợi thế", en: "The edge" }, v: { vi: "Dự án có quan hệ chính trị gọi vốn dễ hơn, được \u201ctrọng tài\u201d nương tay hơn — không công bằng với phần còn lại.", en: "Politically connected projects raise easier and get gentler refereeing — unfair to everyone else." }, red: true },
        ],
      },
      {
        id: "lessons",
        visual: {
          kind: "tricards",
          cards: [
            { t: { vi: "Ai giữ coin?", en: "Who holds it?" }, d: { vi: "Nhóm phát hành giữ bao nhiêu %, khoá đến khi nào? ($TRUMP: 80%, mở dần 3 năm.)", en: "What % does the issuer hold, locked until when? ($TRUMP: 80%, 3-year unlock.)" } },
            { t: { vi: "Ai thu phí?", en: "Who takes the fee?" }, d: { vi: "Ai hưởng phí mỗi lần bạn mua bán? Nhà cái thu phí thì thắng thua gì cũng lời.", en: "Who earns on every trade? A house that takes the rake wins either way." } },
            { t: { vi: "Nếu họ im lặng?", en: "If they go quiet?" }, d: { vi: "Bỏ người nổi tiếng ra, coin còn lại gì? Nếu câu trả lời là \u201ckhông gì cả\u201d — bạn đã có câu trả lời.", en: "Strip away the celebrity — what's left? If the answer is \u201cnothing\u201d, there's your answer." } },
          ],
        },
        title: { vi: "Ba câu hỏi trước khi đặt chip vào coin người nổi tiếng", en: "Three questions before betting on a celebrity coin" },
        explain: {
          vi: "Sòng không xấu hổ khi thắng tiền của bạn — đó là nghề của sòng. Việc của bạn là nhìn ra mình đang ngồi ở bàn nào.",
          en: "The house isn't ashamed to win your money — that's its job. Your job is to notice which table you're sitting at.",
        },
        facts: [
          { k: { vi: "Câu chốt", en: "Bottom line" }, v: { vi: "Nhìn quanh bàn mà không biết ai là gà — thì gà chính là bạn.", en: "If you look around the table and can't spot the sucker — it's you." }, red: true },
        ],
        note: { vi: "Hồ lì xin hết ca. Chúc quý khách giữ được chip của mình.", en: "Dealer's shift is over. May you leave with your own chips." },
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* UI strings                                                          */
/* ------------------------------------------------------------------ */
export const ui = {
  vi: {
    chapter: "Chương",
    of: "trên",
    toc: "Mục lục",
    close: "Đóng",
    stamp: "NHÀ CÁI THẮNG",
    dealer: "Lời hồ lì",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote:
      "Trang này có giọng châm biếm — nhưng mọi con số đều là thật và có nguồn kèm ngày truy cập dưới đây. Giá coin thay đổi từng ngày; các mốc giá trong bài gắn với thời điểm được ghi chú.",
    disclaimerTitle: "Nội dung giáo dục",
    disclaimer:
      "Đây là nội dung giáo dục, không phải lời khuyên đầu tư. Bài viết phê bình cách các dự án được phát hành và quảng bá, dựa trên số liệu công khai; không khuyến nghị mua hay bán bất kỳ tài sản nào.",
    credits: "Hình coin và nhân vật: tư liệu minh hoạ của dự án. Thiết kế và nội dung: chuỗi 'Chuyện crypto cho người mới'.",
    reduced: "Bạn đang bật chế độ giảm chuyển động nên các hiệu ứng đã được tắt.",
    backToTop: "Về đầu trang",
    closing: "Chip của bạn. Két của họ.",
    accessed: "truy cập",
  },
  en: {
    chapter: "Chapter",
    of: "of",
    toc: "Contents",
    close: "Close",
    stamp: "THE HOUSE WINS",
    dealer: "Dealer's note",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote:
      "The tone here is satirical — the numbers are not. Every figure is sourced below with an access date. Coin prices move daily; prices in the story are tied to the dates noted.",
    disclaimerTitle: "Educational content",
    disclaimer:
      "This is educational content, not investment advice. It critiques how these projects were launched and promoted, using public figures and filings; it does not recommend buying or selling any asset.",
    credits: "Coin and character artwork: project illustration material. Design and words: the 'Crypto stories for beginners' series.",
    reduced: "Reduced motion is on, so effects are disabled.",
    backToTop: "Back to top",
    closing: "Your chips. Their vault.",
    accessed: "accessed",
  },
};
