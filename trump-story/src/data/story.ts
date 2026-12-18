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
  /** date label shown on the card and the timeline */
  when: L;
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

export type Chapter = { id: string; card: L; name: L; period: L; rule: L; bridge: L; screens: Screen[] };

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
  /* ============================ 1 · 2019–2021 ============================ */
  {
    id: "before",
    card: v("CHƯƠNG 1", "CHAPTER 1"),
    name: v("Trước giờ mở sòng", "Before the Doors Opened"),
    period: v("2019–21", "2019–21"),
    rule: v("Khách vào cửa tự chịu rủi ro", "Guests enter at their own risk"),
    bridge: v(
      "Câu chuyện bắt đầu với hai người: một người ghét Bitcoin, một người biến một đồng coin thành trò đùa.",
      "It starts with two men: one who hated Bitcoin, one who turned a coin into a joke.",
    ),
    screens: [
      {
        id: "scam",
        when: v("2019 – 2021", "2019 – 2021"),
        title: v("Ông chủ sòng tương lai từng rất ghét bài bạc", "The future casino owner used to hate gambling"),
        explain: v(
          "Năm 2019 và 2021, ông Donald Trump chê Bitcoin là \u201ckhông phải tiền\u201d, \u201ctrông như trò lừa đảo\u201d. Hãy nhớ câu này — vài năm sau, chính ông mở sòng.",
          "In 2019 and 2021, Donald Trump dismissed Bitcoin as \u201cnot money\u201d that \u201cjust seems like a scam\u201d. Remember that — a few years later, he opened the casino himself.",
        ),
        facts: [
          { k: v("2019", "2019"), v: v("Đăng bài: tiền mã hoá \u201ckhông phải tiền\u201d, giá trị \u201cdựa trên không khí\u201d.", "Posted that crypto is \u201cnot money\u201d, its value \u201cbased on thin air\u201d.") },
          { k: v("2021", "2021"), v: v("Trả lời phỏng vấn: Bitcoin \u201ctrông như một trò lừa đảo\u201d cạnh tranh với đồng đô la.", "Told an interviewer Bitcoin \u201cjust seems like a scam\u201d competing with the dollar.") },
        ],
        note: v("Ở Vegas, đổi kèo giữa ván là bị mời ra ngoài. Ở đây thì được bầu làm chủ sòng.", "In Vegas, switching sides mid-hand gets you escorted out. Here it gets you the casino."),
        props: [
          { t: "clip", x: 60, y: 70, w: 470, r: -3, kicker: v("PHỎNG VẤN TRUYỀN HÌNH · 6/2021", "TV INTERVIEW · JUN 2021"), head: v("Trump: Bitcoin \u201ctrông như một trò lừa đảo\u201d", "Trump: Bitcoin \u201cjust seems like a scam\u201d") },
          { t: "phone", x: 620, y: 30, r: 5, who: "Donald J. Trump", initials: "DJT", time: v("11/7/2019", "Jul 11, 2019"), text: v("\u201cTôi không ưa Bitcoin… chúng không phải là tiền… giá trị dựa trên không khí.\u201d", "\u201cI am not a fan of Bitcoin… not money… based on thin air.\u201d"), note: v("Trích bài đăng thật, có lược", "Real post, excerpted") },
          { t: "stamp", x: 150, y: 470, r: -10, text: v("SẼ QUAY XE", "WILL U-TURN") },
        ],
        mbox: [50, 60, 500, 380],
      },
      {
        id: "dogefather",
        when: v("4/2019 – 2/2021", "Apr 2019 – Feb 2021"),
        title: v("Người bạn tương lai: chỉ cần đăng bài là giá coin bay", "The future friend: one post and a coin takes off"),
        explain: v(
          "Tỷ phú Elon Musk không phát hành coin nào. Nhưng mỗi lần ông đăng bài khen Dogecoin — một đồng coin sinh ra để đùa — giá lại vọt 15%, rồi 50%.",
          "Billionaire Elon Musk never issued a coin. But each time he praised Dogecoin — a coin born as a joke — its price jumped 15%, then 50%.",
        ),
        facts: [
          { k: v("4/2019", "Apr 2019"), v: v("Bài đăng đầu tiên về Dogecoin: giá +15%.", "First Dogecoin post: +15%.") },
          { k: v("1–2/2021", "Jan–Feb 2021"), v: v("Gọi Dogecoin là \u201ccoin của nhân dân\u201d, tự xưng \u201ccựu CEO Dogecoin\u201d: mỗi lần +50%.", "Called it \u201cthe people's crypto\u201d, styled himself \u201cformer Dogecoin CEO\u201d: +50% each time.") },
          { k: v("Dogecoin", "Dogecoin"), v: v("Đồng coin lấy hình chú chó Shiba, ra đời năm 2013 như một trò đùa — không có công ty nào đứng sau.", "A coin with a Shiba dog mascot, launched in 2013 as a joke — no company behind it.") },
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
        when: v("8/5/2021", "May 8, 2021"),
        title: v("Lên truyền hình, ông gọi coin mình thổi giá là \u201ctrò kiếm chác\u201d", "On live TV, he called the coin he pumped \u201ca hustle\u201d"),
        explain: v(
          "Trong chương trình hài SNL, Musk nói Dogecoin là \u201ca hustle\u201d — trò kiếm chác. Ai mua theo ông đêm đó mất gần 30% trong vài giờ; một năm sau mất 91%.",
          "On the comedy show SNL, Musk called Dogecoin \u201ca hustle\u201d. Anyone who bought on his hype lost nearly 30% within hours; a year later, 91%.",
        ),
        facts: [
          { k: v("0,7376 $", "$0.7376"), v: v("Giá cao nhất mọi thời của DOGE — ngay trước đêm diễn.", "DOGE's all-time high — right before the show."), red: true },
          { k: v("Robinhood", "Robinhood"), v: v("Ứng dụng giao dịch Robinhood bị nghẽn vì quá nhiều người cùng bán.", "The Robinhood trading app buckled as everyone sold at once."), red: true },
        ],
        note: v("Người ta mất tiền thật vì một tiểu phẩm hài. Đến đoạn này thì không ai cười.", "People lost real money to a comedy sketch. Nobody laughed at that part."),
        props: [
          { t: "tv", x: 40, y: 40, w: 480, r: -2, title: v("TRỰC TIẾP · SNL · 8/5/2021", "LIVE · SNL · MAY 8, 2021"), line: v("\u201c…it's a hustle\u201d", "\u201c…it's a hustle\u201d") },
          { t: "chart", x: 560, y: 40, w: 400, h: 270, pts: [0.74, 0.7, 0.62, 0.55, 0.49, 0.52], from: v("0,74 $", "$0.74"), to: v("0,49 $", "$0.49"), title: v("DOGE · ĐÊM 8/5/2021", "DOGE · MAY 8, 2021"), red: true },
          { t: "tent", x: 600, y: 380, big: v("−91%", "−91%"), sub: v("một năm sau", "a year later"), red: true },
        ],
        mbox: [30, 30, 500, 420],
      },
    ],
  },

  /* ============================ 2 · 2024 ============================ */
  {
    id: "turn",
    card: v("CHƯƠNG 2", "CHAPTER 2"),
    name: v("Ứng viên đổi phe", "The Candidate Switches Sides"),
    period: v("2024", "2024"),
    rule: v("Lời hứa không được hoàn tiền", "Promises are non-refundable"),
    bridge: v(
      "Ba năm sau câu \u201clừa đảo\u201d, ông Trump tái tranh cử — và lần này ông cần tiền, phiếu bầu của giới crypto.",
      "Three years after \u201cscam\u201d, Trump ran again — and this time he wanted crypto's money and votes.",
    ),
    screens: [
      {
        id: "campaign",
        when: v("7/2024", "Jul 2024"),
        title: v("Ứng viên hứa: nước Mỹ sẽ là thủ đô crypto", "The candidate promises a crypto capital"),
        explain: v(
          "Khi tranh cử, ông nhận quyên góp bằng tiền mã hoá và hứa ba điều: một kho Bitcoin quốc gia, luật dễ thở hơn, và thay người đứng đầu cơ quan đang kiện các công ty crypto.",
          "On the campaign trail he took crypto donations and promised three things: a national Bitcoin stockpile, easier rules, and a new head for the agency suing crypto firms.",
        ),
        facts: [
          { k: v("Nashville", "Nashville"), v: v("Lời hứa được đưa ra tại hội nghị Bitcoin lớn nhất năm, tháng 7/2024.", "The pledges came at the year's biggest Bitcoin conference, July 2024.") },
          { k: v("SEC", "SEC"), v: v("Uỷ ban Chứng khoán Mỹ — \u201ctrọng tài\u201d của thị trường, khi đó đang kiện nhiều sàn crypto. Ông hứa thay người đứng đầu, và đã làm thật.", "The US securities regulator — the market's \u201creferee\u201d, then suing many crypto exchanges. He promised to replace its chief, and did.") },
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
        id: "wlfi",
        when: v("9/2024", "Sep 2024"),
        title: v("Gia đình mở công ty crypto — hưởng 75% tiền bán coin", "The family opens a crypto firm — and takes 75% of coin sales"),
        explain: v(
          "Ngay trước bầu cử, các con trai ông Trump lập công ty World Liberty Financial. Công ty bán ra một loại coin tên WLFI; theo thoả thuận công bố, 75% tiền bán coin về tay gia đình.",
          "Just before the election, Trump's sons set up World Liberty Financial. It sells a coin called WLFI; under the disclosed terms, 75% of the sale money goes to the family.",
        ),
        facts: [
          { k: v("WLFI", "WLFI"), v: v("Coin chỉ dùng để bỏ phiếu cho các quyết định của công ty — không chia lãi, lúc đầu còn không được bán lại.", "Used only to vote on company decisions — no dividends, and at first it couldn't even be resold.") },
          { k: v("~987 tr $", "~$987m"), v: v("Ước tính tiền về gia đình từ các đợt bán WLFI tính đến 4/2026 (Reuters).", "Estimated family take from WLFI sales through Apr 2026 (Reuters).") },
        ],
        note: v("Két này không nằm sau quầy. Nó ghi thẳng tên chủ sòng.", "This vault isn't behind the counter. It has the owner's name on the door."),
        props: [
          { t: "coin", x: 50, y: 110, d: 300, r: -6, img: "/wlfi.png" },
          { t: "doc", x: 420, y: 40, w: 450, r: 2, head: v("THOẢ THUẬN WORLD LIBERTY", "WORLD LIBERTY TERMS"), lines: [v("Đồng sáng lập: gia đình Trump", "Co-founders: the Trump family"), v("Ra mắt: 9/2024", "Launched: Sep 2024")], hl: v("75% tiền bán coin về gia đình", "75% of coin sales to the family"), stamp: v("75%", "75%") },
          { t: "bills", x: 470, y: 420, r: -3, label: v("~987 TR $", "~$987M") },
        ],
        mbox: [40, 30, 860, 580],
      },
      {
        id: "doge-naming",
        when: v("11/2024", "Nov 2024"),
        title: v("Đặt tên cơ quan trùng tên coin: giá lại bay 200%", "Name an agency after the coin: price jumps 200%"),
        explain: v(
          "Ông Trump thắng cử và giao cho Musk một cơ quan cắt giảm chi tiêu tên \u201cBộ Hiệu quả Chính phủ\u201d — viết tắt đúng là D.O.G.E. Chỉ nhờ cái tên, Dogecoin tăng khoảng 200%.",
          "Trump won and handed Musk a cost-cutting body, the \u201cDepartment of Government Efficiency\u201d — D.O.G.E. for short. On the name alone, Dogecoin rose about 200%.",
        ),
        facts: [
          { k: v("+14%", "+14%"), v: v("Logo chú chó thoáng xuất hiện trên website của cơ quan — giá lại vọt.", "The dog logo briefly appeared on the agency's website — another spike.") },
          { k: v("0 đồng", "$0"), v: v("Musk không cần phát hành hay bán coin — chỉ cần cái tên là đủ khiến người khác mua.", "Musk didn't need to issue or sell anything — the name alone made others buy.") },
        ],
        note: v("Trùng hợp thôi mà. Trùng hợp 200%.", "Just a coincidence. A 200% coincidence."),
        props: [
          { t: "doc", x: 40, y: 40, w: 450, r: -3, head: v("BỘ HIỆU QUẢ CHÍNH PHỦ · D.O.G.E.", "DEPT. OF GOVERNMENT EFFICIENCY · D.O.G.E."), lines: [v("Phụ trách: Elon Musk", "Led by: Elon Musk"), v("Viết tắt = tên coin Dogecoin", "Acronym = Dogecoin's ticker")], hl: v("11/2024: DOGE +200%", "Nov 2024: DOGE +200%"), stamp: v("TRÙNG HỢP?", "COINCIDENCE?") },
          { t: "token", x: 600, y: 50, d: 220, r: 8, label: "DOGE", c: "#c2a633", tag: v("+200%", "+200%") },
          { t: "note", x: 560, y: 380, r: 4, text: v("Logo chú chó trên website của bộ → +14%", "Dog logo on the agency site → +14%") },
        ],
        mbox: [30, 30, 470, 520],
      },
    ],
  },

  /* ============================ 3 · 1/2025 ============================ */
  {
    id: "inauguration",
    card: v("CHƯƠNG 3", "CHAPTER 3"),
    name: v("Tuần lễ nhậm chức", "Inauguration Week"),
    period: v("1/2025", "Jan 25"),
    rule: v("Sòng mở cửa trước giờ tuyên thệ", "Open before the swearing-in"),
    bridge: v(
      "Ông Trump nhậm chức ngày 20/1/2025. Nhưng sòng đã mở cửa từ ba ngày trước đó.",
      "Trump took office on Jan 20, 2025. The casino opened three days earlier.",
    ),
    screens: [
      {
        id: "launch",
        when: v("17/1/2025", "Jan 17, 2025"),
        title: v("Ba ngày trước nhậm chức, ông phát hành coin mang tên mình", "Three days before the oath, he launches a coin in his name"),
        explain: v(
          "$TRUMP là một \u201cmemecoin\u201d — đồng coin không dùng vào việc gì, giá chỉ dựa vào độ nổi tiếng. Hai ngày sau khi ra mắt, mỗi coin đã lên khoảng 75 USD.",
          "$TRUMP is a \u201cmemecoin\u201d — a coin with no use, priced purely on fame. Two days after launch, each coin was worth about $75.",
        ),
        facts: [
          { k: v("80%", "80%"), v: v("8 trên 10 coin thuộc hai công ty liên quan đến ông Trump; họ được bán dần trong 3 năm.", "8 in 10 coins belong to two Trump-linked companies, sellable bit by bit over 3 years."), red: true },
          { k: v("Điều khoản", "Terms"), v: v("Người mua phải cam kết không tham gia kiện tập thể chống dự án.", "Buyers must waive the right to join class actions against the project."), red: true },
        ],
        note: v("Sòng mở cửa trước giờ tuyên thệ. Khách đã xếp hàng kín cửa.", "The casino opened before the swearing-in. The queue was already around the block."),
        props: [
          { t: "coin", x: 50, y: 80, d: 320, r: -8, img: "/trump-coin.png", tag: v("17/1/2025", "Jan 17, 2025") },
          { t: "chart", x: 430, y: 30, w: 530, pts: [8, 12, 18, 30, 44, 61, 75], from: v("17/1", "Jan 17"), to: v("~75 $", "~$75"), title: v("$TRUMP · 48 GIỜ ĐẦU", "$TRUMP · FIRST 48 HOURS") },
          { t: "doc", x: 470, y: 330, w: 430, r: 3, head: v("PHÂN BỔ 1 TỶ COIN", "ALLOCATION · 1BN COINS"), lines: [v("Hai công ty liên quan Trump: 80%", "Two Trump-linked firms: 80%"), v("Công chúng: 20%", "The public: 20%")], hl: v("Cấm người mua kiện tập thể", "Buyers waive class actions"), stamp: v("80%", "80%") },
        ],
        mbox: [40, 70, 380, 420],
      },
      {
        id: "melania",
        when: v("19/1/2025", "Jan 19, 2025"),
        title: v("Hai ngày sau, Đệ nhất phu nhân ra coin thứ hai", "Two days later, the First Lady launches a second coin"),
        explain: v(
          "Coin $MELANIA ra mắt khi $TRUMP còn đang sốt. Người chơi bán coin của chồng để mua coin của vợ — $TRUMP mất gần một nửa giá trong vài giờ.",
          "$MELANIA launched while $TRUMP was still hot. Players sold his coin to buy hers — $TRUMP lost nearly half its price within hours.",
        ),
        facts: [
          { k: v("−50%", "−50%"), v: v("$TRUMP rơi khoảng 40–50% trong vài giờ sau thông báo.", "$TRUMP fell about 40–50% within hours of the announcement."), red: true },
          { k: v("Ai lỗ?", "Who lost?"), v: v("Người đã mua $TRUMP ở đỉnh hai ngày trước.", "Whoever bought $TRUMP at the top two days earlier.") },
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
        id: "sheikh",
        when: v("1/2025 · lộ ra 1/2026", "Jan 2025 · revealed Jan 2026"),
        title: v("Cùng tuần đó, một sheikh UAE bí mật mua gần nửa công ty", "That same week, a UAE sheikh secretly bought half the firm"),
        explain: v(
          "Vài ngày trước lễ nhậm chức, một quỹ của Sheikh Tahnoon — cố vấn an ninh quốc gia của UAE — trả 500 triệu USD mua 49% World Liberty. Một năm sau báo Wall Street Journal mới phát hiện ra.",
          "Days before the inauguration, a fund backed by Sheikh Tahnoon — the UAE's national security adviser — paid $500m for 49% of World Liberty. The Wall Street Journal uncovered it a year later.",
        ),
        facts: [
          { k: v("263 tr $", "$263m"), v: v("Phần tiền từ thương vụ chảy về các công ty của gia đình Trump (CNBC).", "The share of the deal routed to Trump family companies (CNBC)."), red: true },
          { k: v("500.000", "500,000"), v: v("Vài tháng sau, Mỹ đồng ý cho UAE mua 500.000 chip AI tiên tiến mỗi năm.", "Months later, the US agreed to let the UAE buy 500,000 advanced AI chips a year."), red: true },
          { k: v("Phía Nhà Trắng", "White House"), v: v("World Liberty và Nhà Trắng bác bỏ sai phạm, nói ông Trump không tham gia thương vụ.", "World Liberty and the White House deny wrongdoing and say Trump wasn't involved.") },
        ],
        note: v("Khách VIP thật sự không mua coin. Họ mua luôn nửa cái két.", "Real VIPs don't buy coins. They buy half the vault."),
        props: [
          { t: "photo", x: 40, y: 40, w: 280, r: -5, cap: v("Sheikh Tahnoon · UAE", "Sheikh Tahnoon · UAE") },
          { t: "clip", x: 380, y: 30, w: 520, r: 2, kicker: v("WALL STREET JOURNAL · 31/1/2026", "WALL STREET JOURNAL · JAN 31, 2026"), head: v("Bí mật mua 49% World Liberty — vài ngày trước lễ nhậm chức", "Secret 49% stake in World Liberty — days before the inauguration") },
          { t: "bills", x: 400, y: 340, r: 3, label: v("500 TR $ → 263 TR $ VỀ NHÀ", "$500M → $263M HOME") },
          { t: "tent", x: 720, y: 370, w: 250, big: v("500k", "500k"), sub: v("chip AI/năm cho UAE", "AI chips/yr for UAE"), red: true },
        ],
        mbox: [370, 20, 560, 600],
      },
    ],
  },

  /* ============================ 4 · 2–4/2025 ============================ */
  {
    id: "rules",
    card: v("CHƯƠNG 4", "CHAPTER 4"),
    name: v("Trọng tài đổi áo", "The Referee Changes Shirts"),
    period: v("2–4/2025", "Feb–Apr 25"),
    rule: v("Luật có thể thay đổi theo người chơi", "Rules may vary by player"),
    bridge: v(
      "Vào Nhà Trắng rồi, việc đầu tiên là đổi luật chơi — và đổi luôn trọng tài.",
      "Once in the White House, first came new rules — and a new referee.",
    ),
    screens: [
      {
        id: "referee",
        when: v("2/2025 – 4/2025", "Feb – Apr 2025"),
        title: v("Trọng tài mới của sòng rất, rất thân thiện", "The casino's new referee is very, very friendly"),
        explain: v(
          "SEC rút hoặc tạm dừng ít nhất 9 vụ kiện công ty crypto. Tháng 4, Bộ Tư pháp giải tán luôn tổ chuyên điều tra tội phạm crypto.",
          "The SEC dropped or paused at least nine cases against crypto firms. In April, the Justice Department disbanded its crypto crime team outright.",
        ),
        facts: [
          { k: v("Người ký", "Signed by"), v: v("Lệnh giải tán do Thứ trưởng Todd Blanche ký — từng là luật sư bào chữa của ông Trump năm 2024.", "The order was signed by Deputy AG Todd Blanche — Trump's defense lawyer in 2024."), red: true },
          { k: v("Justin Sun", "Justin Sun"), v: v("Vụ kiện của SEC với Justin Sun — người đã chi 75 triệu USD mua coin WLFI — cũng được tạm dừng.", "The SEC's case against Justin Sun — who had spent $75m on WLFI — was paused too."), red: true },
        ],
        note: v("Khi luật sư của chủ sòng ký lệnh giải tán đội kiểm tra sòng — thì ai còn kiểm tra?", "When the owner's lawyer signs away the inspection team — who's left to inspect?"),
        props: [
          { t: "doc", x: 50, y: 40, w: 450, r: -2, head: v("BẢN GHI NHỚ · BỘ TƯ PHÁP · 7/4/2025", "MEMO · DEPT. OF JUSTICE · APR 7, 2025"), lines: [v("Tổ điều tra crypto (NCET):", "Crypto enforcement team (NCET):"), v("\u201cgiải tán, có hiệu lực ngay\u201d", "\u201cdisbanded effective immediately\u201d")], hl: v("Ký: Todd Blanche — cựu luật sư của Trump", "Signed: Todd Blanche — Trump's ex-lawyer"), stamp: v("GIẢI TÁN", "DISBANDED") },
          { t: "receipt", x: 570, y: 40, w: 340, r: 3, head: v("SEC · 2/2025", "SEC · FEB 2025"), rows: [{ k: v("Coinbase", "Coinbase"), v: v("rút", "dropped") }, { k: v("Binance", "Binance"), v: v("rút", "dropped") }, { k: v("Justin Sun", "Justin Sun"), v: v("tạm dừng", "paused") }], total: { k: v("Tổng", "Total"), v: v("≥9 vụ", "≥9 cases") } },
          { t: "note", x: 590, y: 390, r: 4, text: v("Trọng tài nay mặc áo nhà cái", "The referee now wears house colors") },
        ],
        mbox: [40, 30, 470, 520],
      },
      {
        id: "reserve-post",
        when: v("2/3/2025", "Mar 2, 2025"),
        title: v("Một bài đăng, coin bay 63%. Bốn ngày sau rơi lại.", "One post, a coin up 63%. Four days later, back down."),
        explain: v(
          "Ông Trump đăng rằng Mỹ sẽ dự trữ ba đồng coin XRP, SOL, ADA. Giá vọt ngay. Nhưng văn bản chính thức bốn ngày sau chỉ có Bitcoin — ai mua theo bài đăng thì tự chịu.",
          "Trump posted that the US would stockpile three coins: XRP, SOL and ADA. Prices shot up. But the official order four days later covered only Bitcoin — anyone who bought on the post was on their own.",
        ),
        facts: [
          { k: v("Ai soạn?", "Who wrote it?"), v: v("Báo Politico: bài đăng do người của một hãng vận động hành lang làm cho Ripple (công ty đứng sau XRP) soạn sẵn; ông Trump \u201cnổi giận\u201d khi biết.", "Politico: drafted by staff of a lobbying firm working for Ripple (the company behind XRP); Trump was \u201cfurious\u201d to learn it."), red: true },
          { k: v("200 tr $", "$200m"), v: v("Vài giờ trước bài đăng, một ví ẩn danh đặt cược 200 triệu USD rằng giá sẽ tăng, dùng tiền vay gấp 50 lần — lãi khoảng 7 triệu USD trong một ngày.", "Hours before the post, an anonymous wallet bet $200m on prices rising, with 50× borrowed money — about $7m profit in a day."), red: true },
        ],
        note: v("Người thường cần cả đội kéo giá. Ở đây chỉ cần một ngón tay cái.", "Mortals need a whole team to pump a price. Here it takes one thumb."),
        props: [
          { t: "phone", x: 50, y: 30, r: -3, who: "Donald J. Trump", initials: "DJT", time: v("2/3/2025", "Mar 2, 2025"), text: v("\u201c…Kho dự trữ crypto chiến lược gồm XRP, SOL và ADA.\u201d", "\u201c…a Crypto Strategic Reserve that includes XRP, SOL, and ADA.\u201d"), note: v("Trích bài đăng thật, có lược", "Real post, excerpted") },
          { t: "token", x: 420, y: 50, d: 160, r: -6, label: "ADA", c: "#2a5ada", tag: v("+63%", "+63%") },
          { t: "token", x: 600, y: 30, d: 160, r: 5, label: "SOL", c: "#7a3cf0", tag: v("+23%", "+23%") },
          { t: "token", x: 780, y: 60, d: 160, r: -3, label: "XRP", c: "#23292f", tag: v("+32%", "+32%") },
          { t: "doc", x: 450, y: 320, w: 430, r: 3, head: v("SẮC LỆNH · 6/3/2025", "EXECUTIVE ORDER · MAR 6, 2025"), lines: [v("Kho dự trữ: chỉ Bitcoin", "Reserve: Bitcoin only"), v("Không mua XRP, SOL, ADA", "No purchases of XRP, SOL, ADA")], stamp: v("ĐU ĐỈNH", "BAGHOLDER") },
        ],
        mbox: [400, 20, 580, 330],
      },
      {
        id: "reallaws",
        when: v("6/3/2025 & 18/7/2025", "Mar 6 & Jul 18, 2025"),
        title: v("Công bằng mà nói: có hai lá bài thật", "To be fair: two cards are real"),
        explain: v(
          "Mỹ lập kho dự trữ khoảng 200.000 Bitcoin tịch thu từ các vụ án. Tháng 7, luật GENIUS ra đời: \u201cđô la số\u201d (stablecoin — coin luôn giữ giá 1 USD) phải có đủ tiền thật đứng sau.",
          "The US set up a reserve of about 200,000 Bitcoin seized in court cases. In July the GENIUS Act passed: \u201cdigital dollars\u201d (stablecoins — coins that always trade at $1) must be fully backed by real money.",
        ),
        facts: [
          { k: v("Lưỡng đảng", "Bipartisan"), v: v("Luật GENIUS được cả hai đảng bỏ phiếu — luật liên bang đầu tiên riêng cho crypto.", "The GENIUS Act passed with both parties' votes — the first crypto-specific federal law.") },
          { k: v("Chỉ một chi tiết", "One detail"), v: v("Gia đình Trump đã ra đô la số riêng tên USD1 từ tháng 3 — bốn tháng trước khi luật được ký. Xem chương sau.", "The Trump family had launched its own digital dollar, USD1, in March — four months before the law. See next chapter."), red: true },
        ],
        note: v("Ván này nhà cái chơi đẹp. Chỉ có điều nhà cái cũng đang bán đúng món hàng vừa được luật hoá.", "This hand, the house played straight. It just also sells the very product the law blessed."),
        props: [
          { t: "card", x: 80, y: 40, w: 300, r: -6, idx: "A♠", head: v("Kho dự trữ Bitcoin", "Bitcoin reserve"), body: v("6/3/2025 · ~200.000 BTC tịch thu · giữ, không bán", "Mar 6, 2025 · ~200,000 seized BTC · held, not sold") },
          { t: "card", x: 420, y: 70, w: 300, r: 4, idx: "A♥", head: v("Luật GENIUS", "GENIUS Act"), body: v("18/7/2025 · đô la số phải có đủ tiền thật đứng sau", "Jul 18, 2025 · digital dollars must be fully backed"), red: true },
          { t: "coin", x: 760, y: 80, d: 180, r: 10, img: "/btc.svg" },
          { t: "coin", x: 770, y: 340, d: 170, r: -8, img: "/usd1.png", tag: v("ra mắt 3/2025", "launched Mar 2025"), red: true },
        ],
        mbox: [60, 30, 680, 560],
      },
      {
        id: "greattime",
        when: v("9/4/2025", "Apr 9, 2025"),
        title: v("Dìm chợ bằng thuế, hô \u201cmua đi\u201d, rồi quay xe", "Sink the market with tariffs, yell \u201cbuy\u201d, then U-turn"),
        explain: v(
          "Thuế nhập khẩu mới làm chứng khoán và crypto lao dốc. Sáng 9/4, ông đăng \u201cĐÂY LÀ LÚC TUYỆT VỜI ĐỂ MUA!!!\u201d — bốn tiếng sau tuyên bố hoãn thuế 90 ngày, giá bật mạnh. Ai biết trước, người đó thắng.",
          "New import tariffs sank stocks and crypto. On the morning of Apr 9 he posted \u201cTHIS IS A GREAT TIME TO BUY!!!\u201d — four hours later he paused the tariffs for 90 days and prices soared. Whoever knew first, won.",
        ),
        facts: [
          { k: v("SEC đâu?", "Where's the SEC?"), v: v("Các thượng nghị sĩ yêu cầu SEC điều tra thao túng và giao dịch nội gián — kể cả việc người nhà tổng thống có biết trước hay không.", "Senators asked the SEC to probe manipulation and insider trading — including whether the president's family knew in advance."), red: true },
          { k: v("\u201cDJT\u201d", "\u201cDJT\u201d"), v: v("Bài đăng ký tên \u201cDJT\u201d — vừa là tên viết tắt, vừa là mã cổ phiếu công ty truyền thông của chính ông.", "The post was signed \u201cDJT\u201d — his initials, and his own media company's stock ticker.") },
          { k: v("Kết luận", "Finding"), v: v("Chưa có kết luận chính thức nào về thao túng.", "No official finding of manipulation to date.") },
        ],
        props: [
          { t: "phone", x: 60, y: 30, r: 3, who: "Donald J. Trump", initials: "DJT", time: v("9:37 · 9/4/2025", "9:37am · Apr 9, 2025"), text: v("\u201cTHIS IS A GREAT TIME TO BUY!!! DJT\u201d", "\u201cTHIS IS A GREAT TIME TO BUY!!! DJT\u201d"), note: v("Nguyên văn bài đăng", "Verbatim post") },
          { t: "tent", x: 450, y: 50, big: v("+4 giờ", "+4 hrs"), sub: v("13:18: hoãn thuế 90 ngày", "1:18pm: 90-day pause") },
          { t: "chart", x: 420, y: 290, w: 540, h: 280, pts: [100, 96, 91, 86, 83, 81, 80, 89, 93], from: v("2/4: thuế quan", "Apr 2: tariffs"), to: v("9/4: bật tăng", "Apr 9: rally"), title: v("CHỨNG KHOÁN MỸ · 4/2025 (minh hoạ)", "US STOCKS · APR 2025 (illustrative)") },
        ],
        mbox: [40, 20, 340, 600],
      },
    ],
  },

  /* ============================ 5 · 3–6/2025 ============================ */
  {
    id: "money",
    card: v("CHƯƠNG 5", "CHAPTER 5"),
    name: v("Tiền đổ về từ khắp nơi", "Money From Everywhere"),
    period: v("3–6/2025", "Mar–Jun 25"),
    rule: v("Tiền vào: mọi quốc tịch đều được", "Deposits accepted from any nationality"),
    bridge: v(
      "Luật đã thân thiện. Giờ là lúc gia đình bán hàng — và khách tới từ khắp thế giới.",
      "The rules were friendly now. Time for the family to sell — and buyers came from everywhere.",
    ),
    screens: [
      {
        id: "binance-loop",
        when: v("3/2025 – 5/2025", "Mar – May 2025"),
        title: v("Đô la số của gia đình: Binance viết mã, UAE trả tiền", "The family's digital dollar: Binance writes the code, the UAE pays"),
        explain: v(
          "Tháng 3, World Liberty ra USD1 — một đô la số. Theo Bloomberg, sàn Binance viết phần mã cho nó. Tháng 5, quỹ MGX của Abu Dhabi rót 2 tỷ USD vào Binance và trả bằng chính USD1.",
          "In March, World Liberty launched USD1 — a digital dollar. Per Bloomberg, the Binance exchange wrote its code. In May, Abu Dhabi's MGX fund put $2bn into Binance and paid in USD1.",
        ),
        facts: [
          { k: v("127 tr → 2,1 tỷ", "$127m → $2.1bn"), v: v("Lượng USD1 đang lưu hành tăng vọt sau khi Binance vào cuộc.", "USD1 in circulation soared after Binance stepped in."), red: true },
          { k: v("Ai hưởng?", "Who earns?"), v: v("Người giữ USD1 không nhận lãi; lãi từ khoản tiền thật đứng sau chảy về công ty phát hành.", "USD1 holders earn nothing; interest on the money behind it goes to the issuer.") },
          { k: v("Phản hồi", "Response"), v: v("World Liberty gọi bài báo là \u201csai sự thật\u201d; Binance nói không quyết định việc dùng USD1.", "World Liberty called the report \u201cfactually deficient\u201d; Binance says it didn't choose USD1.") },
        ],
        note: v("Nhớ cái tên CZ — người sáng lập Binance, đang xin ân xá. Lát nữa sẽ gặp lại.", "Remember the name CZ — Binance's founder, seeking a pardon. He returns later."),
        props: [
          { t: "token", x: 60, y: 80, d: 190, r: -6, label: "BINANCE", c: "#f0b90b", dark: true },
          { t: "coin", x: 420, y: 50, d: 190, r: 4, img: "/usd1.png" },
          { t: "token", x: 770, y: 90, d: 180, r: 8, label: "MGX", c: "#0c5e57" },
          { t: "arrow", x: 250, y: 140, x2: 425, y2: 130, bend: -60, label: v("viết mã", "writes code") },
          { t: "arrow", x: 800, y: 270, x2: 230, y2: 280, bend: -150, label: v("2 tỷ $ trả bằng USD1", "$2bn paid in USD1") },
          { t: "doc", x: 50, y: 400, w: 400, r: -2, head: v("CZ · NGƯỜI SÁNG LẬP BINANCE", "CZ · BINANCE FOUNDER"), lines: [v("2023: nhận tội vi phạm luật chống rửa tiền", "2023: guilty plea, anti-money-laundering")], stamp: v("XIN ÂN XÁ", "SEEKS PARDON") },
          { t: "tent", x: 700, y: 420, w: 260, big: v(">90%", ">90%"), sub: v("USD1 nằm ở Binance", "USD1 held at Binance") },
        ],
        mbox: [40, 30, 920, 380],
      },
      {
        id: "unlock",
        when: v("18/4 – 23/4/2025", "Apr 18 – 23, 2025"),
        title: v("Đúng tuần coin của nhà phát hành được phép bán, bữa tối xuất hiện", "The week insiders could start selling, a dinner appeared"),
        explain: v(
          "Ngày 18/4, khoảng 40 triệu coin $TRUMP (~309 triệu USD) của nhóm phát hành đến hạn được phép bán. Năm ngày sau: \u201c220 người giữ nhiều coin nhất được ăn tối với Tổng thống\u201d. Giá tăng 58% trong một giờ.",
          "On Apr 18, about 40m insider $TRUMP coins (~$309m) became sellable. Five days later: \u201cthe top 220 holders dine with the President\u201d. The price rose 58% in an hour.",
        ),
        facts: [
          { k: v("Ghế = coin", "Seat = coins"), v: v("Suất mời tính theo lượng coin nắm giữ — ai muốn ghế thì phải mua thêm.", "Seats went to the biggest holders — want a seat, buy more coins."), red: true },
          { k: v("90 ngày", "90 days"), v: v("Dự án cũng báo phần coin đến hạn sẽ khoá thêm 90 ngày — đúng lúc giá đang cần đỡ.", "The project also said the coins due would stay locked 90 more days — just when the price needed propping.") },
        ],
        note: v("Đến hạn bán hàng thì mở tiệc. Trùng hợp kiểu này hiếm lắm, chắc vậy.", "Selling week, party week. Surely a rare coincidence."),
        props: [
          { t: "receipt", x: 50, y: 50, w: 330, r: -3, head: v("LỊCH MỞ KHOÁ $TRUMP", "$TRUMP UNLOCK SCHEDULE"), rows: [{ k: v("Ngày", "Date"), v: v("18/4/2025", "Apr 18, 2025") }, { k: v("Số coin", "Coins"), v: v("40 triệu", "40 million") }, { k: v("Trị giá", "Value"), v: v("~309 tr $", "~$309m"), red: true }], total: { k: v("Chủ", "Owner"), v: v("nhóm phát hành", "the issuers") } },
          { t: "invite", x: 480, y: 40, w: 450, r: 3, head: v("THƯ MỜI · CÔNG BỐ 23/4/2025", "INVITATION · ANNOUNCED APR 23, 2025"), big: v("Ăn tối cùng Tổng thống", "Dinner with the President"), sub: v("220 ghế cho người giữ nhiều $TRUMP nhất", "220 seats for the biggest $TRUMP holders") },
          { t: "arrow", x: 250, y: 500, x2: 540, y2: 360, bend: 70, label: v("5 ngày sau", "5 days later") },
          { t: "tent", x: 640, y: 420, big: v("+58%", "+58%"), sub: v("trong 1 giờ", "in one hour") },
        ],
        mbox: [460, 30, 490, 570],
      },
      {
        id: "guests",
        when: v("22/5/2025", "May 22, 2025"),
        title: v("Bữa tối diễn ra: hơn nửa khách nạp tiền từ sàn cấm người Mỹ", "Dinner night: over half the guests funded from exchanges barring Americans"),
        explain: v(
          "Tổ chức Public Citizen soi danh sách: quá nửa số ví giành được ghế gắn với các sàn không phục vụ người Mỹ — nhiều khả năng là tiền nước ngoài mua chỗ ngồi gần tổng thống.",
          "Public Citizen checked the list: over half the winning wallets were tied to exchanges that don't serve Americans — likely foreign money buying a seat near the president.",
        ),
        facts: [
          { k: v("Khách #1", "Guest #1"), v: v("Justin Sun — người sáng lập mạng TRON, đã chi 75 triệu USD mua WLFI và được tạm dừng vụ kiện.", "Justin Sun — TRON's founder, who'd spent $75m on WLFI and saw his case paused."), red: true },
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
        id: "aqua1",
        when: v("6/2025", "Jun 2025"),
        title: v("Một nhà đầu tư 100 triệu đô mà không ai biết là ai", "A $100m investor nobody could identify"),
        explain: v(
          "\u201cAqua 1\u201d — một quỹ tự xưng ở UAE, website mới 44 ngày tuổi — mua 100 triệu USD coin WLFI. Cơ quan tài chính Abu Dhabi nói quỹ này không đăng ký với họ.",
          "\u201cAqua 1\u201d — a self-described UAE fund with a 44-day-old website — bought $100m of WLFI. Abu Dhabi's financial authority said it wasn't registered there.",
        ),
        facts: [
          { k: v("Quinoa", "Quinoa"), v: v("Khoản đầu tư khác duy nhất được biết: 20 triệu USD vào một hãng bán… hạt quinoa.", "Its only other known bet: $20m in a company selling… quinoa.") },
          { k: v("Báo NYT", "NYT"), v: v("Tháng 8/2026: người đứng sau được cho là một doanh nhân từng bị bắt ở Anh năm 2021 vì nghi rửa tiền; chưa bị truy tố.", "Aug 2026: the man behind it was reported to have been arrested in the UK in 2021 on suspicion of money laundering; not charged."), red: true },
          { k: v("75%", "75%"), v: v("Gia đình hưởng 3/4 tiền bán coin — vài chục triệu đô từ khoản này về thẳng túi nhà. World Liberty nói đã tuân thủ luật.", "The family takes 3/4 of coin sales — tens of millions from this deal. World Liberty says it followed the law."), red: true },
        ],
        props: [
          { t: "photo", x: 50, y: 40, w: 280, r: -4, cap: v("\u201cAqua 1\u201d · ai vậy?", "\u201cAqua 1\u201d · who?") },
          { t: "doc", x: 390, y: 30, w: 450, r: 2, head: v("HỒ SƠ AQUA 1", "AQUA 1 FILE"), lines: [v("Website: 44 ngày tuổi", "Website: 44 days old"), v("Abu Dhabi: \u201ckhông đăng ký\u201d", "Abu Dhabi: \u201cnot registered\u201d"), v("Đầu tư khác: 20 tr $ vào quinoa", "Other bet: $20m in quinoa")], hl: v("Mua 100 triệu $ WLFI", "Bought $100m of WLFI"), stamp: v("?", "?") },
          { t: "clip", x: 420, y: 370, w: 480, r: -2, kicker: v("NEW YORK TIMES · 8/2026", "NEW YORK TIMES · AUG 2026"), head: v("Người đứng sau từng bị bắt ở Anh vì nghi rửa tiền", "Man behind it was arrested in UK on laundering suspicion") },
          { t: "bills", x: 70, y: 450, r: 4, label: v("100 TR $", "$100M") },
        ],
        mbox: [380, 20, 540, 600],
      },
    ],
  },

  /* ============================ 6 · 6–9/2025 ============================ */
  {
    id: "summer",
    card: v("CHƯƠNG 6", "CHAPTER 6"),
    name: v("Mùa hè ồn ào", "A Noisy Summer"),
    period: v("6–9/2025", "Jun–Sep 25"),
    rule: v("Bàn nhỏ, lỗ to", "Small tables, big losses"),
    bridge: v(
      "Tiền vào ào ạt. Nhưng những người bạn bắt đầu trở mặt, và quanh gia đình mọc lên các công ty \u201cvệ tinh\u201d.",
      "Money poured in. But friends began to fall out, and \u201csatellite\u201d companies sprang up around the family.",
    ),
    screens: [
      {
        id: "doge-feud",
        when: v("5/6 – 11/6/2025", "Jun 5 – 11, 2025"),
        title: v("Hai người bạn cãi nhau, người giữ coin trả tiền", "Two friends fight, coin holders pay"),
        explain: v(
          "Musk rời cơ quan D.O.G.E. và cãi nhau với ông Trump trên mạng. Dogecoin mất 22% trong một tuần, $TRUMP cũng rơi. Sáu ngày sau Musk xin lỗi — giá nhích lại 3%.",
          "Musk left D.O.G.E. and feuded with Trump online. Dogecoin lost 22% in a week, and $TRUMP fell too. Six days later Musk apologised — the price ticked up 3%.",
        ),
        facts: [
          { k: v("5/6/2025", "Jun 5, 2025"), v: v("Ngày cãi to nhất: DOGE còn 0,17 USD.", "Peak-feud day: DOGE fell to $0.17."), red: true },
          { k: v("11/6/2025", "Jun 11, 2025"), v: v("Musk đăng \u201ctôi hối tiếc vài bài đăng\u201d — DOGE +3% trong vài phút.", "Musk posted \u201cI regret some of my posts\u201d — DOGE +3% in minutes.") },
          { k: v("Bài học", "Lesson"), v: v("Giá coin của người nổi tiếng lên xuống theo tâm trạng của họ, không theo giá trị thật.", "Celebrity coins move with celebrities' moods, not with real value.") },
        ],
        note: v("Bàn bên không bán vé vào cửa. Họ úp bô miễn phí, bằng bàn phím.", "The next table never sold tickets. They dump on you free of charge, by keyboard."),
        props: [
          { t: "photo", x: 40, y: 30, w: 270, r: -4, img: "/elon.webp", cap: v("Musk · 6/2025", "Musk · Jun 2025") },
          { t: "clip", x: 370, y: 40, w: 480, r: 3, kicker: v("5/6/2025", "JUN 5, 2025"), head: v("Musk – Trump cãi nhau: DOGE −22% trong một tuần", "Musk–Trump feud: DOGE −22% in a week") },
          { t: "note", x: 380, y: 360, r: -3, text: v("11/6: \u201cTôi hối tiếc vài bài đăng\u201d → +3%", "Jun 11: \u201cI regret some posts\u201d → +3%") },
          { t: "token", x: 760, y: 360, d: 180, r: 8, label: "DOGE", c: "#c2a633", tag: v("−22%", "−22%"), red: true },
        ],
        mbox: [360, 30, 620, 540],
      },
      {
        id: "alt5",
        when: v("8/2025", "Aug 2025"),
        title: v("Thương vụ 1,5 tỷ đô: tiền đi một vòng rồi về nhà", "A $1.5bn deal: money takes a lap and comes home"),
        explain: v(
          "ALT5 Sigma — một công ty trên sàn chứng khoán — huy động tiền để mua 1,5 tỷ USD coin WLFI. Ước tính hơn 500 triệu USD trong đó về phía gia đình Trump. Hai con trai ông lên sàn Nasdaq rung chuông ăn mừng.",
          "ALT5 Sigma — a stock-market-listed company — raised money to buy $1.5bn of WLFI. An estimated $500m+ of it reached the Trump side. Two of his sons rang the Nasdaq bell.",
        ),
        facts: [
          { k: v("Rwanda", "Rwanda"), v: v("Một công ty con của ALT5 từng bị toà Rwanda kết tội rửa tiền — điều không được công bố trước thương vụ.", "An ALT5 subsidiary had been convicted of money laundering in Rwanda — not disclosed before the deal."), red: true },
          { k: v("Sau đó", "Then"), v: v("Hai CEO bị thay trong vòng hai tháng; đến 12/2026 cổ phiếu gần như mất trắng.", "Two CEOs replaced within two months; by Dec 2026 the stock was nearly worthless."), red: true },
          { k: v("Phía Trump", "Trump side"), v: v("Tổ chức Trump nói Eric và Don Jr. nay không còn liên quan tới ALT5.", "The Trump Organization says Eric and Don Jr. now have no involvement.") },
        ],
        props: [
          { t: "doc", x: 40, y: 40, w: 440, r: -2, head: v("THƯƠNG VỤ ALT5 SIGMA · 8/2025", "ALT5 SIGMA DEAL · AUG 2025"), lines: [v("Mua 1,5 tỷ $ coin WLFI", "Buy $1.5bn of WLFI"), v("Ước tính >500 tr $ về nhà Trump", "Est. $500m+ to the Trump side")], hl: v("Mua coin của chính đối tác", "Buying the partner's own coin"), stamp: v("VÒNG TRÒN", "CIRCULAR") },
          { t: "clip", x: 530, y: 40, w: 420, r: 3, kicker: v("TOÀ ÁN RWANDA", "RWANDA COURT"), head: v("Công ty con của ALT5 bị kết tội rửa tiền", "ALT5 subsidiary convicted of money laundering") },
          { t: "chart", x: 500, y: 330, w: 460, h: 260, pts: [10, 8, 6.5, 4, 3, 1.6, 1, 0.5, 0.2], from: v("8/2025", "Aug 2025"), to: v("~0", "~0"), title: v("CỔ PHIẾU ALT5 (minh hoạ)", "ALT5 SHARES (illustrative)"), red: true },
        ],
        mbox: [30, 30, 460, 470],
      },
      {
        id: "cro",
        when: v("3/2025 – 8/2025", "Mar – Aug 2025"),
        title: v("Coin \u201cđã đốt\u201d được in lại để làm ăn với công ty của Tổng thống", "\u201cBurned\u201d coins reprinted for a deal with the President's company"),
        explain: v(
          "Năm 2021, sàn Crypto.com tuyên bố \u201cđốt\u201d — huỷ vĩnh viễn — 70 tỷ coin CRO. Năm 2025, họ in lại đúng số đó, rồi lập quỹ CRO 6,4 tỷ USD cùng Trump Media, công ty truyền thông của ông Trump.",
          "In 2021, the Crypto.com exchange said it had \u201cburned\u201d — permanently destroyed — 70bn CRO coins. In 2025 it reprinted them, then set up a $6.4bn CRO fund with Trump Media, Trump's media company.",
        ),
        facts: [
          { k: v("+233%", "+233%"), v: v("Lượng CRO tăng từ 30 lên 100 tỷ sau đợt in lại — mỗi coin cũ bị \u201cpha loãng\u201d.", "CRO supply went from 30bn to 100bn after the reprint — every old coin got diluted."), red: true },
          { k: v("Phần lớn là vay", "Mostly credit"), v: v("5 trong 6,4 tỷ USD của quỹ chỉ là hạn mức vay, chưa phải tiền thật.", "$5bn of the $6.4bn was a credit line, not cash."), red: true },
        ],
        note: v("Đốt rồi vẫn in lại được. Ở sòng này, tro cũng biết hồi sinh.", "Burned, then reprinted. In this casino, even ashes come back."),
        props: [
          { t: "token", x: 60, y: 60, d: 220, r: -6, label: "CRO", c: "#103f68", tag: v("in lại 70 tỷ", "70bn reprinted"), red: true },
          { t: "doc", x: 380, y: 40, w: 420, r: 2, head: v("CRYPTO.COM", "CRYPTO.COM"), lines: [v("2021: \u201cđốt\u201d 70 tỷ CRO", "2021: \u201cburn\u201d 70bn CRO"), v("3/2025: in lại 70 tỷ CRO", "Mar 2025: reprint 70bn CRO")], hl: v("Tổng CRO: 30 → 100 tỷ", "Total CRO: 30 → 100bn"), stamp: v("IN LẠI", "REPRINTED") },
          { t: "receipt", x: 420, y: 390, w: 360, r: -2, head: v("TRUMP MEDIA × CRYPTO.COM · 8/2025", "TRUMP MEDIA × CRYPTO.COM · AUG 2025"), rows: [{ k: v("Quỹ CRO", "CRO fund"), v: v("6,42 tỷ $", "$6.42bn") }, { k: v("Trong đó vay", "Credit line"), v: v("5 tỷ $", "$5bn"), red: true }] },
        ],
        mbox: [40, 30, 780, 360],
      },
      {
        id: "sun-frozen",
        when: v("4/9/2025", "Sep 4, 2025"),
        title: v("Khoá luôn ví của khách VIP số 1", "Freezing the wallet of guest No. 1"),
        explain: v(
          "Justin Sun — khách VIP số 1 ở bữa tối — chuyển một ít coin WLFI lên sàn. Vài giờ sau, World Liberty khoá ví ông: khoảng 595 triệu WLFI (~104 triệu USD) không thể bán hay chuyển.",
          "Justin Sun — guest No. 1 at the dinner — moved some WLFI to an exchange. Hours later, World Liberty froze his wallet: about 595m WLFI (~$104m) could no longer be sold or moved.",
        ),
        facts: [
          { k: v("\u201cPhi tập trung\u201d?", "\u201cDecentralized\u201d?"), v: v("Coin được quảng cáo là không ai kiểm soát — nhưng công ty bấm một nút là khoá được ví bất kỳ ai.", "Sold as controlled by no one — yet the company can freeze anyone's wallet with one click."), red: true },
          { k: v("Hai phía", "Both sides"), v: v("Sun: \u201cbị khoá vô lý\u201d. World Liberty: khoá các ví bị xâm nhập để bảo vệ người dùng.", "Sun: \u201cunreasonably frozen\u201d. World Liberty: it froze compromised wallets to protect users.") },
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
    ],
  },

  /* ============================ 7 · 10/2025 ============================ */
  {
    id: "october",
    card: v("CHƯƠNG 7", "CHAPTER 7"),
    name: v("Tháng Mười đen", "Black October"),
    period: v("10/2025", "Oct 25"),
    rule: v("Kết quả do loa quyết định", "Results decided by the loudspeaker"),
    bridge: v(
      "Chỉ trong tháng 10/2025: một bài đăng làm cháy 19 tỷ đô, một lệnh ân xá, và một đơn kiện.",
      "October 2025 alone: one post that burned $19bn, one pardon, and one lawsuit.",
    ),
    screens: [
      {
        id: "oct10",
        when: v("10/10/2025", "Oct 10, 2025"),
        title: v("Một bài đăng, 19 tỷ đô bốc hơi trong một đêm", "One post, $19bn gone in a night"),
        explain: v(
          "Tối 10/10, ông Trump đăng sẽ đánh thuế 100% hàng Trung Quốc. Giá crypto lao dốc. Khoảng 1,6 triệu người đang chơi bằng tiền vay bị sàn tự đóng lệnh, mất sạch tiền đặt cọc — tổng cộng 19 tỷ USD.",
          "On the night of Oct 10, Trump posted a 100% tariff on Chinese goods. Crypto plunged. About 1.6 million people trading with borrowed money were force-closed and lost their deposits — $19bn in total.",
        ),
        facts: [
          { k: v("30 phút", "30 minutes"), v: v("Trước bài đăng, một ví đặt cược ~1,1 tỷ USD rằng giá sẽ giảm, và lãi gần 200 triệu USD. Bị tố biết tin trước — ví này phủ nhận.", "Before the post, one wallet bet ~$1.1bn on prices falling and made nearly $200m. Accused of knowing early — it denies it."), red: true },
          { k: v("Điều tra?", "Any probe?"), v: v("Đến giữa 10/2025, chưa có cuộc điều tra chính thức nào được công bố.", "As of mid-Oct 2025, no formal investigation had been announced."), red: true },
        ],
        note: v("Loa ở sòng khác chỉ đọc kết quả. Loa ở sòng này quyết định kết quả.", "Other casinos' loudspeakers announce the results. This one decides them."),
        props: [
          { t: "receipt", x: 30, y: 40, w: 420, r: -3, head: v("SỔ LỆNH · 10/10/2025", "ORDER LOG · OCT 10, 2025"), rows: [{ k: v("20:20", "20:20"), v: v("Ví X cược giá giảm ~1,1 tỷ $", "Wallet X bets ~$1.1bn on a fall"), red: true }, { k: v("20:50", "20:50"), v: v("Bài đăng thuế 100%", "100% tariff post") }, { k: v("+24 giờ", "+24 h"), v: v("19 tỷ $ cháy", "$19bn wiped"), red: true }], total: { k: v("Ví X", "Wallet X"), v: v("+~190 tr $", "+~$190m") } },
          { t: "tent", x: 500, y: 60, w: 300, big: v("19 tỷ $", "$19bn"), sub: v("cháy trong 24 giờ", "wiped in 24 hours"), red: true },
          { t: "chips", x: 500, y: 330, stacks: [{ n: 1, c: "#c23b2e" }, { n: 0, c: "#c23b2e" }, { n: 1, c: "#c23b2e" }], label: v("1,6 triệu tài khoản về 0", "1.6 million accounts zeroed"), red: true },
          { t: "stamp", x: 120, y: 520, r: -8, text: v("BIẾT TRƯỚC?", "KNEW EARLY?") },
        ],
        mbox: [30, 30, 780, 560],
      },
      {
        id: "pardon",
        when: v("23/10/2025", "Oct 23, 2025"),
        title: v("Ân xá người \u201ckhông quen biết\u201d", "Pardoning a man he \u201cdidn't know\u201d"),
        explain: v(
          "Ông Trump ân xá CZ — người sáng lập Binance, từng nhận tội vi phạm luật chống rửa tiền. Nhớ chứ: chính Binance đã viết mã cho đô la số của gia đình (chương 5). Vài ngày sau, ông nói không biết CZ là ai.",
          "Trump pardoned CZ — Binance's founder, who had pleaded guilty to anti-money-laundering failures. Remember: Binance wrote the code for the family's digital dollar (chapter 5). Days later, Trump said he didn't know who CZ was.",
        ),
        facts: [
          { k: v("4,3 tỷ $", "$4.3bn"), v: v("Tiền phạt Binance nộp năm 2023 khi nhận tội.", "The penalty Binance paid in 2023 when it pleaded guilty.") },
          { k: v("60 Minutes", "60 Minutes"), v: v("Trên chương trình truyền hình này, ông Trump nói không biết CZ là ai.", "On this TV programme, Trump said he didn't know who CZ was."), red: true },
        ],
        note: v("Không quen mà vẫn ân xá. Tưởng tượng nếu quen thì sao.", "A pardon for a stranger. Imagine what friends get."),
        props: [
          { t: "photo", x: 60, y: 30, w: 300, r: -4, img: "/cz.png", cap: v("CZ · ân xá 23/10/2025", "CZ · pardoned Oct 23, 2025"), tape: true },
          { t: "clip", x: 430, y: 40, w: 500, r: 2, kicker: v("60 MINUTES · 11/2025", "60 MINUTES · NOV 2025"), head: v("Trump nói không biết CZ là ai", "Trump says he doesn't know who CZ is") },
          { t: "receipt", x: 470, y: 330, w: 360, r: -2, head: v("HỒ SƠ CZ", "CZ FILE"), rows: [{ k: v("2023", "2023"), v: v("Nhận tội", "Guilty plea") }, { k: v("Phạt", "Fine"), v: v("4,3 tỷ $", "$4.3bn") }, { k: v("2025", "2025"), v: v("Viết mã USD1", "Coded USD1"), red: true }, { k: v("10/2025", "Oct 2025"), v: v("Ân xá toàn phần", "Full pardon"), red: true }] },
        ],
        mbox: [50, 20, 330, 470],
      },
      {
        id: "libra",
        when: v("10/2025", "Oct 2025"),
        title: v("Đơn kiện: coin của phu nhân và coin Argentina chung một ê-kíp", "A lawsuit: the First Lady's coin and Argentina's shared a crew"),
        explain: v(
          "Một vụ kiện tập thể ở Mỹ cáo buộc cùng một nhóm đã tung ít nhất 15 coin theo một kịch bản: mượn tên người nổi tiếng để thổi giá rồi bán ra — trong đó có $MELANIA và $LIBRA, coin từng gây bão ở Argentina.",
          "A US class action alleges one crew launched at least 15 coins on one playbook: borrow a famous name, pump the price, sell — including $MELANIA and $LIBRA, the coin that rocked Argentina.",
        ),
        facts: [
          { k: v("15 coin", "15 coins"), v: v("Đơn kiện nêu tên Ben Chow (Meteora) và Hayden Davis (Kelsier); người nổi tiếng chỉ là \u201cđạo cụ\u201d.", "The suit names Ben Chow (Meteora) and Hayden Davis (Kelsier); celebrities were \u201cprops\u201d."), red: true },
          { k: v("30 tr $", "$30m"), v: v("Bubblemaps: ví của nhóm $MELANIA đã lặng lẽ bán khoảng 30 triệu USD coin.", "Bubblemaps: $MELANIA team wallets quietly sold about $30m of coins."), red: true },
          { k: v("Lưu ý", "Note"), v: v("Bà Melania không bị kiện. Chưa có phán quyết; một thẩm phán còn nghi ngờ khả năng thắng của bên kiện.", "Melania is not a defendant. Nothing is proven; one judge doubted the plaintiffs' chances.") },
        ],
        note: v("Hai bàn ở hai châu lục, cùng một người chia bài. Theo đơn kiện thôi nhé.", "Two tables, two continents, same dealer. Allegedly."),
        props: [
          { t: "doc", x: 40, y: 40, w: 440, r: -3, head: v("ĐƠN KIỆN TẬP THỂ · HURLOCK v. KELSIER", "CLASS ACTION · HURLOCK v. KELSIER"), lines: [v("Bị đơn: Meteora, Ben Chow", "Defendants: Meteora, Ben Chow"), v("Bị đơn: Kelsier, Hayden Davis", "Defendants: Kelsier, Hayden Davis"), v("$MELANIA · $LIBRA · $ENRON…", "$MELANIA · $LIBRA · $ENRON…")], hl: v("≥15 coin, cùng một kịch bản", "≥15 coins, one playbook"), stamp: v("CÁO BUỘC", "ALLEGED") },
          { t: "coin", x: 560, y: 50, d: 200, r: 6, img: "/melania-coin.png" },
          { t: "token", x: 800, y: 110, d: 170, r: -8, label: "LIBRA", c: "#6fb0e8" },
          { t: "arrow", x: 700, y: 70, x2: 860, y2: 105, bend: -80, label: v("cùng ê-kíp?", "same crew?"), red: true },
          { t: "receipt", x: 600, y: 320, w: 320, r: 3, head: v("VÍ NHÓM $MELANIA", "$MELANIA TEAM WALLETS"), rows: [{ k: v("Bán lặng lẽ", "Quiet sales"), v: v("~30 tr $", "~$30m"), red: true }, { k: v("Giá đỉnh", "Peak"), v: v("13,73 $", "$13.73") }, { k: v("Sau đó", "Later"), v: v("−99%", "−99%"), red: true }] },
        ],
        mbox: [540, 40, 440, 580],
      },
    ],
  },

  /* ============================ 8 · 12/2025–6/2026 ============================ */
  {
    id: "count",
    card: v("CHƯƠNG 8", "CHAPTER 8"),
    name: v("Đếm thiệt hại", "Counting the Damage"),
    period: v("12/25–6/26", "Dec 25–Jun 26"),
    rule: v("Tiền không mất, chỉ đổi túi", "Money never vanishes, it changes pockets"),
    bridge: v(
      "Cuộc vui chững lại. Từ cuối 2025, người ta bắt đầu đếm xem ai thắng, ai thua.",
      "The party slowed. From late 2025, people started counting who won and who lost.",
    ),
    screens: [
      {
        id: "abtc",
        when: v("2/12/2025", "Dec 2, 2025"),
        title: v("Cổ phiếu công ty của hai con trai mất một nửa trong 30 phút", "The sons' company stock halves in 30 minutes"),
        explain: v(
          "American Bitcoin, công ty đào Bitcoin của Eric và Don Jr. Trump, vừa hết thời hạn cấm bán cổ phiếu cho các nhà đầu tư vào sớm. Họ bán ngay — giá mất hơn nửa trong 30 phút, đóng cửa giảm 38,8%.",
          "American Bitcoin, the Bitcoin-mining firm of Eric and Don Jr. Trump, hit the end of a ban on early investors selling. They sold at once — the stock lost over half in 30 minutes and closed down 38.8%.",
        ),
        facts: [
          { k: v("3,60 → 2,19 $", "$3.60 → $2.19"), v: v("Giá cổ phiếu từ hôm trước đến lúc đóng cửa; sàn phải tạm ngừng giao dịch nhiều lần.", "Share price from the day before to the close; trading was halted repeatedly."), red: true },
          { k: v("Eric Trump", "Eric Trump"), v: v("Nói ông không bán cổ phiếu của mình.", "Said he wasn't selling his own shares.") },
        ],
        props: [
          { t: "doc", x: 40, y: 40, w: 420, r: -2, head: v("AMERICAN BITCOIN", "AMERICAN BITCOIN"), lines: [v("Đồng sáng lập: Eric & Don Jr. Trump", "Co-founders: Eric & Don Jr. Trump"), v("Đào và gom Bitcoin", "Mines and holds Bitcoin")], hl: v("2/12: hết hạn cấm bán", "Dec 2: selling ban ends"), stamp: v("HẾT KHOÁ", "UNLOCKED") },
          { t: "chart", x: 500, y: 40, w: 460, h: 280, pts: [3.6, 3.5, 2.6, 1.9, 1.75, 2.0, 2.19], from: v("3,60 $", "$3.60"), to: v("2,19 $", "$2.19"), title: v("AMERICAN BITCOIN · 2/12/2025", "AMERICAN BITCOIN · DEC 2, 2025"), red: true },
          { t: "tent", x: 560, y: 390, w: 260, big: v("30'", "30'"), sub: v("mất hơn nửa giá", "lost over half"), red: true },
          { t: "coin", x: 150, y: 430, d: 150, r: -8, img: "/btc.svg" },
        ],
        mbox: [480, 30, 500, 520],
      },
      {
        id: "crash",
        when: v("2/2026", "Feb 2026"),
        title: v("Hai coin của gia đình: mất 92% và 99%", "The family's two coins: down 92% and 99%"),
        explain: v(
          "Đến đầu 2026, $TRUMP mất khoảng 92% và $MELANIA khoảng 99% so với giá cao nhất. Gần 2 triệu ví đang lỗ, tổng cộng 4,3 tỷ USD.",
          "By early 2026, $TRUMP was down about 92% and $MELANIA about 99% from their highs. Nearly 2 million wallets were losing, $4.3bn in all.",
        ),
        facts: [
          { k: v("2 triệu", "2 million"), v: v("Số ví đang lỗ vì hai coin, theo hãng phân tích CryptoRank. Đa số là ví nhỏ.", "Wallets losing on the two coins, per analytics firm CryptoRank. Mostly small ones."), red: true },
          { k: v("75 → <1 $", "$75 → <$1"), v: v("Một coin $TRUMP mua ở đỉnh 75 USD, cuối 2026 còn chưa đầy 1 USD.", "A $TRUMP bought at the $75 peak was worth under $1 by late 2026."), red: true },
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
        when: v("2/2026 – 6/2026", "Feb – Jun 2026"),
        title: v("Cứ 1 đô nhà cái thắng, người chơi mất 20 đô", "For every dollar the house won, players lost twenty"),
        explain: v(
          "45 ví vào sớm lãi 1,2 tỷ USD. Bản kê khai tài sản của chính tổng thống (6/2026) ghi ít nhất 635 triệu USD thu được từ coin $TRUMP.",
          "45 early wallets made $1.2bn. The president's own financial disclosure (Jun 2026) shows at least $635m earned from the $TRUMP coin.",
        ),
        facts: [
          { k: v("1 : 20", "1 : 20"), v: v("Cứ 1 USD người trong cuộc kiếm được, người mua nhỏ lẻ mất khoảng 20 USD (CryptoRank).", "For every $1 insiders made, small buyers lost about $20 (CryptoRank)."), red: true },
          { k: v("2,7 tỷ $", "$2.7bn"), v: v("Coin của nhóm phát hành vẫn còn khoá đến 2028 — ván cuối chưa chia bài.", "Issuer coins stay locked until 2028 — the final hand hasn't been dealt."), red: true },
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
      {
        id: "scales",
        when: v("đến 4/2026", "through Apr 2026"),
        title: v("Một bên cộng 2,3 tỷ. Một bên trừ đúng 2,3 tỷ.", "One side gained $2.3bn. The other lost exactly $2.3bn."),
        explain: v(
          "Hãng tin Reuters cộng lại: gia đình Trump lãi ít nhất 2,3 tỷ USD từ 4 dự án crypto, gần như không bỏ vốn. Những người mua bên ngoài lỗ đúng chừng ấy.",
          "Reuters added it up: the Trump family made at least $2.3bn from four crypto ventures, with almost no money of its own in. Outside buyers lost the same amount.",
        ),
        facts: [
          { k: v("4 dự án", "4 ventures"), v: v("Memecoin, World Liberty (WLFI, USD1), công ty đào Bitcoin, và công ty truyền thông.", "Memecoins, World Liberty (WLFI, USD1), the Bitcoin miner, and the media company.") },
          { k: v("~3 tỷ $", "~$3bn"), v: v("Ước tính của Center for American Progress cho tổng thu nhiệm kỳ 2, hơn 2 tỷ từ crypto (11/2026).", "Center for American Progress estimate of second-term earnings, over $2bn from crypto (Nov 2026).") },
        ],
        note: v("Cái cân này cân bằng tuyệt đối. Tiền không biến mất — nó chỉ đổi túi.", "The scale balances perfectly. Money never vanishes — it just changes pockets."),
        props: [
          { t: "scales", x: 100, y: 30, w: 800, left: v("+2,3 tỷ $", "+$2.3bn"), right: v("−2,3 tỷ $", "−$2.3bn"), subL: v("gia đình Trump", "the Trump family"), subR: v("người mua bên ngoài", "outside buyers") },
        ],
        mbox: [80, 20, 840, 600],
      },
    ],
  },

  /* ============================ 9 · cuối 2026 ============================ */
  {
    id: "fire",
    card: v("CHƯƠNG 9", "CHAPTER 9"),
    name: v("Sòng bốc cháy", "The Casino Burns"),
    period: v("11–12/2026", "Nov–Dec 26"),
    rule: v("Xin quý khách giữ ví cẩn thận", "Please mind your wallets"),
    bridge: v(
      "Cuối 2026, cả thị trường crypto đi xuống — và các dự án của gia đình rơi nhanh nhất.",
      "By late 2026, the whole crypto market was sliding — and the family's projects fell fastest.",
    ),
    screens: [
      {
        id: "dinner2",
        when: v("22/11/2026", "Nov 22, 2026"),
        title: v("Bữa tối tiếp theo: món cũ, giá vé rẻ hơn 98%", "The next dinner: same menu, tickets 98% off"),
        explain: v(
          "Lại một bữa tối cho người giữ $TRUMP — lúc coin đã xuống dưới 1 USD. Lần này chỉ 130 ví đủ chuẩn ngồi vào bàn, so với 220 ghế năm 2025.",
          "Another dinner for $TRUMP holders — with the coin under $1. This time only 130 wallets qualified, versus 220 seats in 2025.",
        ),
        facts: [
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
      {
        id: "depeg",
        when: v("28/11/2026", "Nov 28, 2026"),
        title: v("Két kẹt cửa: đô la số của gia đình tuột khỏi mốc 1 đô", "The vault jams: the family's digital dollar slips below $1"),
        explain: v(
          "Coin WLFI sập xuống đáy. USD1 — đồng lẽ ra luôn giá 1 USD — rơi còn 0,94. Một quỹ cho vay chung 105 triệu USD chỉ còn chưa tới 10 USD cho ai muốn rút.",
          "WLFI crashed to a record low. USD1 — meant to always be worth $1 — fell to $0.94. A shared $105m lending pool had under $10 left for anyone wanting out.",
        ),
        facts: [
          { k: v("Cầm cố", "Pawned"), v: v("Công ty từng vay 75 triệu USD bằng cách đem chính coin WLFI của mình đi cầm cố.", "The company had borrowed $75m by pawning its own WLFI coins."), red: true },
          { k: v("15/12/2026", "Dec 15, 2026"), v: v("Thượng nghị sĩ chất vấn cơ quan đã cấp giấy phép ngân hàng cho World Liberty.", "Senators grilled the regulator that granted World Liberty a bank charter.") },
          { k: v("Công ty nói", "Company says"), v: v("USD1 \u201cvẫn được bảo chứng đủ 1:1\u201d.", "USD1 \u201cremains fully backed 1:1\u201d.") },
        ],
        note: v("Khi nhà cái phải đem chip của mình đi cầm cố, hãy để ý cửa thoát hiểm.", "When the house starts pawning its own chips, locate the fire exit."),
        props: [
          { t: "gauge", x: 50, y: 50, w: 440, from: "1,00", to: "0,94", label: v("USD1 · 28/11/2026", "USD1 · Nov 28, 2026") },
          { t: "receipt", x: 560, y: 40, w: 340, r: 3, head: v("QUỸ CHO VAY USD1", "USD1 LENDING POOL"), rows: [{ k: v("Tiền gửi", "Deposits"), v: v("~105 tr $", "~$105m") }, { k: v("Rút được", "Withdrawable"), v: v("< 10 $", "< $10"), red: true }] },
          { t: "clip", x: 500, y: 350, w: 450, r: -2, kicker: v("THƯỢNG VIỆN · 15/12/2026", "SENATE · DEC 15, 2026"), head: v("Nghị sĩ chất vấn giấy phép ngân hàng của World Liberty", "Senators press regulator on World Liberty bank charter") },
          { t: "coin", x: 120, y: 420, d: 150, r: -8, img: "/usd1.png" },
        ],
        mbox: [40, 40, 460, 380],
      },
      {
        id: "burn",
        when: v("12/2026", "Dec 2026"),
        title: v("Sòng cháy — nhưng tiền mặt đã ra khỏi cửa từ trước", "The casino burns — but the cash had already left"),
        explain: v(
          "Trong năm 2026, ba khoản crypto gắn với gia đình mất khoảng 4 tỷ USD giá trị (−88%). Kho coin WLFI của nhà từ gần 3 tỷ còn khoảng 145 triệu USD.",
          "In 2026, three family-linked crypto holdings lost about $4bn in value (−88%). The family's WLFI pile fell from nearly $3bn to about $145m.",
        ),
        facts: [
          { k: v("Trên giấy", "On paper"), v: v("Phần mất chủ yếu là giá trị coin còn đang giữ — tiền trên giấy.", "Most of the loss was the value of coins still held — paper money.") },
          { k: v("Tiền tươi", "In cash"), v: v("Phí giao dịch và tiền bán coin thu từ 2025 là tiền thật, đã về két.", "Fees and coin-sale money collected since 2025 are real cash, already banked."), red: true },
        ],
        note: v("Giấy ghi nợ thì cháy được. Tiền mặt rút từ 2025 thì không.", "IOUs burn. Cash withdrawn in 2025 doesn't."),
        props: [
          { t: "receipt", x: 50, y: 40, w: 380, r: -3, head: v("KÉT GIA ĐÌNH · 2026", "FAMILY VAULT · 2026"), rows: [{ k: v("Kho WLFI", "WLFI pile"), v: v("~3 tỷ → 145 tr $", "~$3bn → $145m"), red: true }, { k: v("3 khoản crypto", "3 holdings"), v: v("−4 tỷ $", "−$4bn"), red: true }], total: { k: v("Tiền đã rút", "Cash taken"), v: v("vẫn còn", "still there") } },
          { t: "tent", x: 540, y: 60, big: v("−88%", "−88%"), sub: v("giá trị trên giấy, 2026", "paper value, 2026"), red: true },
          { t: "bills", x: 520, y: 330, r: 3, label: v("TIỀN MẶT 2025 · ĐÃ VỀ KÉT", "2025 CASH · BANKED") },
          { t: "note", x: 150, y: 430, r: -4, text: v("Giấy thì cháy. Tiền mặt thì không.", "Paper burns. Cash doesn't.") },
        ],
        mbox: [40, 30, 420, 560],
      },
      {
        id: "whopays",
        when: v("Hoá đơn cuối", "The final bill"),
        title: v("Bữa tiệc nào cũng có người nhận hoá đơn", "Every party sends somebody the bill"),
        explain: v(
          "Không phải \u201cthị trường\u201d trả. Là 2 triệu ví nhỏ mua ở đỉnh, người gửi tiền kẹt trong quỹ cho vay, cổ đông các công ty vệ tinh, và những ai tin rằng coin mang tên tổng thống thì không thể sập.",
          "\u201cThe market\u201d didn't pay. Two million small wallets that bought the top did, plus savers stuck in the lending pool, shareholders of the satellite firms, and everyone who believed a president's coin couldn't fall.",
        ),
        facts: [
          { k: v("20 : 1", "20 : 1"), v: v("Tỷ lệ tiền người chơi mất trên mỗi đô người trong cuộc kiếm được ở bàn memecoin.", "Dollars lost by players per dollar made by insiders at the memecoin table."), red: true },
        ],
        props: [
          { t: "receipt", x: 300, y: 10, w: 400, head: v("HOÁ ĐƠN · TIỆC 2025–2026", "BILL · PARTY 2025–2026"), rows: [{ k: v("Ví nhỏ mua đỉnh", "Wallets that bought the top"), v: v("~2 triệu", "~2 million"), red: true }, { k: v("Người gửi quỹ USD1", "USD1 pool savers"), v: v("kẹt", "stuck"), red: true }, { k: v("Cổ đông ALT5, ABTC", "ALT5, ABTC holders"), v: v("lỗ", "losses"), red: true }, { k: v("Tin coin tổng thống", "Believed the president's coin"), v: v("—", "—") }], total: { k: v("NGƯỜI TRẢ", "PAID BY"), v: v("BẠN", "YOU") } },
          { t: "stamp", x: 590, y: 450, r: -10, size: 46, text: v("NHÀ CÁI THẮNG", "THE HOUSE WINS") },
          { t: "chips", x: 40, y: 380, stacks: [{ n: 1, c: "#c23b2e" }, { n: 2, c: "#c23b2e" }], label: v("chip của bạn", "your chips"), red: true },
        ],
        box: [20, 0, 900, 640],
        mbox: [280, 0, 440, 640],
      },
    ],
  },

  /* ============================ 10 · Tổng kết ============================ */
  {
    id: "cashout",
    card: v("CHƯƠNG 10", "CHAPTER 10"),
    name: v("Tàn cuộc", "Cashing Out"),
    period: v("Tổng kết", "Takeaways"),
    rule: v("Xin quý khách giữ chip của mình", "Please keep hold of your chips"),
    bridge: v(
      "Hết ca. Trước khi đứng dậy, hãy xem cái bàn này để lại gì cho bạn.",
      "Shift's over. Before you stand up, see what this table leaves you.",
    ),
    screens: [
      {
        id: "fair",
        when: v("Mặt tốt", "The good"),
        title: v("Công bằng: có những thứ ở lại sau bữa tiệc", "To be fair: some things outlast the party"),
        explain: v(
          "Luật chơi rõ ràng hơn là có thật. Luật cho đô la số, kho dự trữ Bitcoin, và việc ngân hàng, quỹ lớn bước vào crypto — những thứ này nhiều khả năng sống lâu hơn một nhiệm kỳ.",
          "The clearer rules are real. The digital-dollar law, the Bitcoin reserve, and big banks and funds entering crypto — these will likely outlive one term.",
        ),
        facts: [
          { k: v("Di sản", "Legacy"), v: v("Ngay cả người chỉ trích gay gắt nhất cũng thừa nhận: crypto ở Mỹ được hợp pháp hoá trong giai đoạn này.", "Even the harshest critics concede: US crypto got legitimized in this era.") },
        ],
        props: [
          { t: "card", x: 60, y: 60, w: 270, r: -7, idx: "✓", head: v("Luật GENIUS", "GENIUS Act"), body: v("đô la số có luật, có kiểm toán", "digital dollars have law and audits") },
          { t: "card", x: 365, y: 40, w: 270, r: 0, idx: "✓", head: v("Kho Bitcoin", "Bitcoin reserve"), body: v("Bitcoin có ghế trong tài sản quốc gia", "Bitcoin sits among national assets"), red: true },
          { t: "card", x: 670, y: 60, w: 270, r: 7, idx: "✓", head: v("Vốn lớn", "Big money"), body: v("ngân hàng, quỹ đã bước hẳn vào", "banks and funds are in for good") },
        ],
        mbox: [40, 20, 920, 560],
      },
      {
        id: "but",
        when: v("Mặt xấu", "The bad"),
        title: v("Nhưng luật dựa vào thiện chí thì đổi theo người cầm quyền", "But rules built on goodwill change with whoever holds power"),
        explain: v(
          "Quy định dễ thở nhờ một chính quyền thì có thể đổi cùng chính quyền. Và khi dự án của người làm luật cạnh tranh với dự án của bạn — bàn chơi không bao giờ cân.",
          "Rules made friendly by one administration can flip with the next. And when the lawmaker's own project competes with yours, the table is never level.",
        ),
        facts: [
          { k: v("Niềm tin", "Trust"), v: v("Mỗi cú úp bô gắn mác chính trị lại bào mòn niềm tin chung của cả thị trường.", "Every politically branded rug wears down trust in the whole market."), red: true },
          { k: v("Lợi thế", "The edge"), v: v("Dự án có quan hệ chính trị gọi vốn dễ hơn, được \u201ctrọng tài\u201d nương tay hơn.", "Connected projects raise money easier and get gentler refereeing."), red: true },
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
        when: v("Mang về", "Take home"),
        title: v("Ba câu hỏi trước khi đặt tiền vào coin người nổi tiếng", "Three questions before betting on a celebrity coin"),
        explain: v(
          "Sòng không xấu hổ khi thắng tiền của bạn — đó là nghề của sòng. Việc của bạn là nhận ra mình đang ngồi ở bàn nào.",
          "The house isn't ashamed to win your money — that's its job. Your job is to notice which table you're sitting at.",
        ),
        facts: [
          { k: v("Câu chốt", "Bottom line"), v: v("Nhìn quanh bàn mà không biết ai là gà — thì gà chính là bạn.", "If you look around the table and can't spot the sucker — it's you."), red: true },
        ],
        note: v("Hồ lì xin hết ca. Chúc quý khách giữ được chip của mình.", "Dealer's shift is over. May you leave with your own chips."),
        props: [
          { t: "card", x: 50, y: 50, w: 280, r: -7, idx: "A♥", head: v("Ai giữ coin?", "Who holds it?"), body: v("Nhà phát hành giữ bao nhiêu, được bán khi nào? ($TRUMP: 80%.)", "How much do the issuers hold, and when can they sell? ($TRUMP: 80%.)"), red: true },
          { t: "card", x: 360, y: 30, w: 280, r: 0, idx: "K♠", head: v("Ai thu phí?", "Who takes the fee?"), body: v("Nhà cái thu phí thì bạn thắng hay thua họ cũng có lời.", "If the house takes a fee, it profits whether you win or lose.") },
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
    timeline: "Dòng thời gian",
    next: "Tiếp theo",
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
    timeline: "Timeline",
    next: "Next",
    backToTop: "Back to top",
    closing: "Your chips. Their vault.",
    accessed: "accessed",
  },
};
