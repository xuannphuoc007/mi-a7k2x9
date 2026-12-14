/**
 * Mt. Gox — "Két thủng" (The Leaking Vault).
 * One metaphor all the way through: an exchange is a vault that keeps money for you. It always has two numbers:
 * the BOOK (what it says it owes its customers) and the VAULT (what is really inside). Mt. Gox's book stayed full
 * while the vault leaked for almost three years. The last chapters borrow a tear-off deadline calendar.
 * Character: anh Khang (an illustrative customer who deposited 10 BTC in 2013).
 */
export type SceneKey =
  | "biggest" | "magic" | "custody"
  | "deposit" | "twonums" | "withdraw"
  | "cent" | "leak" | "signs"
  | "lock" | "blank" | "bankrupt"
  | "found" | "trustee" | "flip"
  | "verdict" | "hackers" | "nocheck"
  | "repay" | "calendar" | "khang"
  | "again" | "price" | "sum";

export type Tone = "paper" | "ledger" | "steel" | "alarm" | "note";
export type Count = { to: number; dec?: number; pre?: string; suf?: string };

export type Text = {
  big: string;
  count?: Count;
  head: string;
  line: string;
  pts: [string, string, string];
  tag?: string;
  note?: string;
  room: string; // label on the vault plate above the picture
};

/**
 * The two counters on the top strip. Thousands of BTC on a 850k scale.
 * book: what the exchange owed customers. vault: what was really there. "?" = nobody was checking.
 */
export type Hud = { when: { vi: string; en: string }; book: number | "full"; vault: number | "?"; vaultPct?: number };
export type Screen = { scene: SceneKey; tone: Tone; hud: Hud; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; screens: Screen[] };

export const cover = {
  vi: {
    kicker: "Sự kiện lớn · Sàn Mt. Gox · 2010 – nay",
    title: "Vụ sụp đổ Mt.\u00a0Gox",
    head: "Sổ ghi vẫn đầy. Két đã trống.",
    line: "Mt. Gox từng là nơi mua bán Bitcoin lớn nhất thế giới. Năm 2014 sàn đóng cửa và báo mất khoảng 850.000 BTC của khách và của chính sàn. Cuộn xuống để đọc, khoảng 9 phút.",
    why: "Vì sao nên quan tâm: sàn nào cũng giữ tiền hộ bạn giống Mt. Gox. Hiểu vụ này là hiểu con số trong tài khoản sàn thật ra là gì.",
    cta: "Cuộn xuống",
    book: "Sổ ghi",
    vault: "Kho thật",
    plate: "Két của sàn",
  },
  en: {
    kicker: "Big events · The Mt. Gox exchange · 2010 – today",
    title: "The Mt.\u00a0Gox Collapse",
    head: "The book still said full. The vault was empty.",
    line: "Mt. Gox was once the biggest place in the world to buy and sell Bitcoin. In 2014 it shut down and said about 850,000 BTC, its customers' and its own, were gone. Scroll down, about 9 minutes.",
    why: "Why it matters: every exchange keeps your money for you, just like Mt. Gox did. This story shows what the balance on an exchange really is.",
    cta: "Scroll down",
    book: "The book",
    vault: "The vault",
    plate: "The exchange's vault",
  },
};

const P = "paper" as const;
const L = "ledger" as const;
const S = "steel" as const;
const A = "alarm" as const;
const N = "note" as const;

const MATCH = (vi: string, en: string): Hud => ({ when: { vi, en }, book: "full", vault: "?", vaultPct: 100 });
const LEAK = (vi: string, en: string, pct: number): Hud => ({ when: { vi, en }, book: "full", vault: "?", vaultPct: pct });
const AFTER = (vi: string, en: string, v: number): Hud => ({ when: { vi, en }, book: 744, vault: v });

export const chapters: Chapter[] = [
  /* 1 ─────────────────────────────── */
  {
    vi: "Mt. Gox là gì",
    en: "What Mt. Gox was",
    screens: [
      {
        scene: "biggest",
        tone: P,
        hud: MATCH("2010–2011", "2010–2011"),
        vi: {
          room: "Mt. Gox · Tokyo",
          big: "70%",
          count: { to: 70, suf: "%" },
          head: "Từng là chợ Bitcoin lớn nhất thế giới.",
          line: "Mt. Gox là một sàn: nơi người ta gửi tiền vào để mua bán Bitcoin. Công ty đặt trụ sở ở Tokyo, Nhật Bản.",
          pts: [
            "Đầu năm 2013, cứ 10 lượt mua bán bitcoin trên thế giới thì hơn 7 lượt diễn ra ở đây.",
            "Hồi đó, nói \"giá Bitcoin\" là gần như nói giá trên Mt. Gox.",
            "Tháng 2/2014 sàn đóng cửa. Đến 12/2026 vẫn chưa trả xong tiền cho khách.",
          ],
          note: "Nguồn: The Block, Finance Magnates",
        },
        en: {
          room: "Mt. Gox · Tokyo",
          big: "70%",
          count: { to: 70, suf: "%" },
          head: "Once the biggest Bitcoin market in the world.",
          line: "Mt. Gox was an exchange: a place where people put money in to buy and sell Bitcoin. The company was based in Tokyo, Japan.",
          pts: [
            "In early 2013, more than 7 of every 10 bitcoin trades in the world happened here.",
            "Back then, \"the Bitcoin price\" mostly meant the price on Mt. Gox.",
            "It shut down in February 2014. As of December 2026, customers still haven't all been paid.",
          ],
          note: "Sources: The Block, Finance Magnates",
        },
      },
      {
        scene: "magic",
        tone: N,
        hud: MATCH("2010–2011", "2010–2011"),
        vi: {
          room: "Hồ sơ công ty",
          big: "Magic",
          head: "Cái tên bắt nguồn từ một trò chơi bài.",
          line: "Mt. Gox là viết tắt của \"Magic: The Gathering Online eXchange\", chợ đổi thẻ bài Magic. Sau đó nó được dùng làm chỗ mua bán bitcoin.",
          pts: [
            "Năm 2010, lập trình viên người Mỹ Jed McCaleb mở chỗ mua bán bitcoin trên trang này.",
            "Tháng 3/2011 ông bán sàn cho Mark Karpelès, lập trình viên người Pháp sống ở Tokyo.",
            "McCaleb sau đó đồng sáng lập Ripple rồi Stellar. Karpelès điều hành Mt. Gox đến ngày sụp đổ.",
          ],
          note: "Nguồn: The Block, Cointelegraph",
        },
        en: {
          room: "Company file",
          big: "Magic",
          head: "The name came from a card game.",
          line: "Mt. Gox stood for \"Magic: The Gathering Online eXchange\", a market for trading Magic cards. Later it became a place to buy and sell bitcoin.",
          pts: [
            "In 2010, American programmer Jed McCaleb opened bitcoin trading on the site.",
            "In March 2011 he sold it to Mark Karpelès, a French programmer living in Tokyo.",
            "McCaleb went on to co-found Ripple, then Stellar. Karpelès ran Mt. Gox until it collapsed.",
          ],
          note: "Sources: The Block, Cointelegraph",
        },
      },
      {
        scene: "custody",
        tone: L,
        hud: MATCH("2010–2011", "2010–2011"),
        vi: {
          room: "Két của sàn",
          big: "Giữ hộ",
          head: "Gửi tiền lên sàn là nhờ sàn giữ hộ.",
          line: "Bitcoin bạn nạp vào nằm chung trong két của sàn. Tài khoản của bạn chỉ là một dòng trong sổ ghi của sàn.",
          pts: [
            "Sàn cầm chìa khoá mở két, không phải bạn.",
            "Con số trong tài khoản là lời hứa: \"khi bạn rút, chúng tôi sẽ trả\".",
            "Lời hứa chỉ đúng khi tiền thật trong két khớp với sổ ghi.",
          ],
          tag: "Trên ví, chìa khoá này tên là: khoá riêng (private key)",
        },
        en: {
          room: "The exchange's vault",
          big: "Held for you",
          head: "Putting money on an exchange means it holds it for you.",
          line: "The bitcoin you deposit sits mixed together in the exchange's vault. Your account is just one line in the exchange's book.",
          pts: [
            "The exchange holds the key to the vault, not you.",
            "The number in your account is a promise: \"when you withdraw, we'll pay\".",
            "That promise only holds if the real money in the vault matches the book.",
          ],
          tag: "In a wallet, this key is called: private key",
        },
      },
    ],
  },

  /* 2 ─────────────────────────────── */
  {
    vi: "Anh Khang gửi tiền",
    en: "Khang makes a deposit",
    screens: [
      {
        scene: "deposit",
        tone: P,
        hud: LEAK("2013", "2013", 45),
        vi: {
          room: "Tài khoản của anh Khang",
          big: "10 BTC",
          head: "Năm 2013, anh Khang nạp 10 BTC vào Mt. Gox.",
          line: "Anh định để đó, chờ giá lên thì bấm bán. Màn hình tài khoản ghi rõ: 10 BTC.",
          pts: [
            "Anh có thể bấm Mua, Bán, Rút bất cứ lúc nào. Nhìn rất yên tâm.",
            "Nhưng 10 BTC đó không nằm riêng một chỗ: chúng trộn chung trong két của sàn.",
            "Anh Khang là nhân vật minh hoạ. Hàng chục nghìn người thật đã làm đúng như vậy.",
          ],
        },
        en: {
          room: "Khang's account",
          big: "10 BTC",
          head: "In 2013, Khang deposits 10 BTC at Mt. Gox.",
          line: "He plans to leave it there and sell when the price rises. His account screen clearly says: 10 BTC.",
          pts: [
            "He can press Buy, Sell or Withdraw any time. It all looks safe.",
            "But those 10 BTC don't sit apart anywhere: they're mixed into the exchange's vault.",
            "Khang is an example. Tens of thousands of real people did exactly this.",
          ],
        },
      },
      {
        scene: "twonums",
        tone: L,
        hud: LEAK("2013", "2013", 40),
        vi: {
          room: "Hai con số",
          big: "Sổ & Két",
          head: "Sàn nào cũng có hai con số.",
          line: "Sổ ghi: tổng số tiền sàn đang nợ khách. Kho thật: số tiền đang thật sự nằm trong két. Hai con số đó nằm trên dải phía trên trang này.",
          pts: [
            "Sổ bằng két: sàn khoẻ, ai rút cũng có tiền trả.",
            "Sổ lớn hơn két: sàn thiếu tiền, nhưng nhìn từ ngoài không ai biết.",
            "Chỗ thiếu chỉ lộ ra khi nhiều người cùng rút một lúc.",
          ],
        },
        en: {
          room: "Two numbers",
          big: "Book & Vault",
          head: "Every exchange has two numbers.",
          line: "The book: everything the exchange owes its customers. The vault: the money really inside. Both numbers are on the strip at the top of this page.",
          pts: [
            "Book equals vault: the exchange is healthy, everyone who withdraws gets paid.",
            "Book bigger than vault: money is missing, but nobody outside can tell.",
            "The gap only shows when many people withdraw at once.",
          ],
        },
      },
      {
        scene: "withdraw",
        tone: N,
        hud: LEAK("2013", "2013", 35),
        vi: {
          room: "Ví riêng của anh Khang",
          big: "Rút về",
          head: "Rút về ví riêng mới chắc tiền là của mình.",
          line: "Khi rút về ví riêng, anh Khang tự cầm chìa khoá. Sàn có sập, số tiền đó vẫn còn.",
          pts: [
            "Ví riêng: một ứng dụng ví trên điện thoại, hoặc một thiết bị ví cứng nhỏ như chiếc USB.",
            "Cái giá phải trả: mất chìa khoá là mất tiền, không ai lấy lại giúp.",
            "Sàn tiện để mua bán. Sàn không phải nơi cất tiền lâu dài.",
          ],
          tag: "Câu quen thuộc: Not your keys, not your coins",
        },
        en: {
          room: "Khang's own wallet",
          big: "Withdraw",
          head: "Money in your own wallet is surely yours.",
          line: "Once Khang withdraws to his own wallet, he holds the key himself. If the exchange collapses, that money is still there.",
          pts: [
            "Your own wallet: a wallet app on your phone, or a small hardware wallet the size of a USB stick.",
            "The price: lose the key and you lose the money, and nobody can get it back for you.",
            "An exchange is handy for buying and selling. It isn't a place to keep money for years.",
          ],
          tag: "The well-known line: Not your keys, not your coins",
        },
      },
    ],
  },

  /* 3 ─────────────────────────────── */
  {
    vi: "Két bắt đầu thủng",
    en: "The vault starts leaking",
    screens: [
      {
        scene: "cent",
        tone: A,
        hud: LEAK("6/2011", "Jun 2011", 95),
        vi: {
          room: "Bảng giá Mt. Gox · 19/6/2011",
          big: "0,01 USD",
          head: "Tháng 6/2011, giá Bitcoin trên Mt. Gox rơi còn 1 xu.",
          line: "Kẻ gian vào được một tài khoản quản trị của sàn rồi bán tháo thật nhiều bitcoin, kéo giá xuống đáy để rút tiền ra.",
          pts: [
            "Giá đang khoảng 17 USD, chỉ trong ít phút rơi còn 0,01 USD.",
            "Sàn huỷ các lệnh mua bán lỗi và dừng giao dịch vài ngày.",
            "Đó là lỗ thủng ai cũng nhìn thấy. Lỗ thủng lớn hơn thì không ai thấy.",
          ],
          note: "Nguồn: BitMEX Research, eWeek",
        },
        en: {
          room: "Mt. Gox price board · 19 Jun 2011",
          big: "$0.01",
          head: "In June 2011, Bitcoin's price on Mt. Gox fell to one cent.",
          line: "Someone got into an admin account at the exchange and dumped a huge amount of bitcoin, pushing the price to the floor to get money out.",
          pts: [
            "The price was about $17. Within minutes it hit $0.01.",
            "The exchange cancelled the bad trades and stopped trading for days.",
            "That was the leak everyone could see. A far bigger one went unseen.",
          ],
          note: "Sources: BitMEX Research, eWeek",
        },
      },
      {
        scene: "leak",
        tone: S,
        hud: LEAK("2011–2014", "2011–2014", 40),
        vi: {
          room: "Mặt sau của két",
          big: "647.000",
          count: { to: 647000 },
          head: "Lỗ thủng thật thì không ai nhìn thấy.",
          line: "Theo Bộ Tư pháp Mỹ, từ khoảng tháng 9/2011 kẻ gian đã vào được máy chủ cất két bitcoin của sàn và rút dần suốt gần 3 năm.",
          pts: [
            "Ít nhất khoảng 647.000 BTC bị lấy, phần lớn là tiền của khách.",
            "Sổ ghi trong tài khoản khách vẫn hiện đủ. Không ai thấy gì lạ.",
            "Hơn 300.000 BTC trong số đó bị \"rửa\" qua một sàn khác và một người môi giới ở New York.",
          ],
          note: "Nguồn: Bộ Tư pháp Mỹ, 6/2023 (cáo buộc, chưa xét xử)",
        },
        en: {
          room: "The back of the vault",
          big: "647,000",
          count: { to: 647000 },
          head: "The real leak was invisible.",
          line: "According to the US Justice Department, from around September 2011 thieves had access to the server holding the exchange's bitcoin and drained it for nearly three years.",
          pts: [
            "At least about 647,000 BTC were taken, mostly customers' money.",
            "Customers' accounts still showed the full amount. Nobody noticed a thing.",
            "More than 300,000 of those BTC were \"laundered\" through another exchange and a New York broker.",
          ],
          note: "Source: US Justice Department, Jun 2023 (charges, not a verdict)",
        },
      },
      {
        scene: "signs",
        tone: N,
        hud: LEAK("2013", "2013", 22),
        vi: {
          room: "Hộp thư khiếu nại",
          big: "Chậm",
          head: "Năm 2013, những dấu hiệu lạ bắt đầu lộ ra.",
          line: "Rút đô la khỏi Mt. Gox ngày càng lâu. Rồi rút bitcoin cũng bắt đầu trục trặc.",
          pts: [
            "Tháng 5/2013, cơ quan Mỹ buộc công ty thanh toán Dwolla ngừng chuyển tiền cho sàn.",
            "Ngày 20/6/2013, sàn tạm dừng cho rút đô la Mỹ.",
            "Đầu 2014, một chủ đề than phiền rút tiền chậm trên diễn đàn Bitcoin đã có hơn 3.300 bài.",
          ],
          note: "Nguồn: CoinDesk, Wikipedia, Nasdaq",
        },
        en: {
          room: "Complaints inbox",
          big: "Slow",
          head: "In 2013, strange signs began to show.",
          line: "Getting dollars out of Mt. Gox took longer and longer. Then bitcoin withdrawals started having problems too.",
          pts: [
            "In May 2013, US authorities made payment firm Dwolla stop moving money for the exchange.",
            "On 20 June 2013, the exchange paused US-dollar withdrawals.",
            "By early 2014, one forum thread complaining about slow withdrawals had over 3,300 posts.",
          ],
          note: "Sources: CoinDesk, Wikipedia, Nasdaq",
        },
      },
    ],
  },

  /* 4 ─────────────────────────────── */
  {
    vi: "Ba tuần tháng 2/2014",
    en: "Three weeks in February 2014",
    screens: [
      {
        scene: "lock",
        tone: A,
        hud: LEAK("7/2/2014", "7 Feb 2014", 10),
        vi: {
          room: "Nút Rút tiền",
          big: "7/2",
          head: "Ngày 7/2/2014, sàn khoá nút Rút.",
          line: "Mt. Gox ngừng cho rút bitcoin. Sàn đổ lỗi cho một điểm yếu trong phần mềm Bitcoin giúp kẻ gian làm giả lệnh rút.",
          pts: [
            "Điểm yếu đó có thật, nhưng các sàn khác vẫn cho rút bình thường.",
            "Không ai rút được, nên giá bitcoin trên Mt. Gox tụt thấp hơn hẳn các sàn khác.",
            "Khách bắt đầu cầm biển đứng trước trụ sở ở Tokyo, hỏi tiền của họ đâu.",
          ],
          tag: "Tên điểm yếu: transaction malleability",
          note: "Nguồn: Cointelegraph, Bitcoin Wiki, The Verge",
        },
        en: {
          room: "The Withdraw button",
          big: "7 Feb",
          head: "On 7 February 2014, the Withdraw button was locked.",
          line: "Mt. Gox stopped bitcoin withdrawals. It blamed a weakness in the Bitcoin software that let thieves fake withdrawal requests.",
          pts: [
            "The weakness was real, but other exchanges kept paying out as usual.",
            "With nobody able to withdraw, bitcoin on Mt. Gox fell well below other exchanges' price.",
            "Customers began standing outside the Tokyo office with signs asking where their money was.",
          ],
          tag: "Name of the weakness: transaction malleability",
          note: "Sources: Cointelegraph, Bitcoin Wiki, The Verge",
        },
      },
      {
        scene: "blank",
        tone: S,
        hud: LEAK("24/2/2014", "24 Feb 2014", 4),
        vi: {
          room: "mtgox.com",
          big: "24/2",
          head: "Ngày 24/2, trang web trắng trơn.",
          line: "Mọi giao dịch dừng lại và trang mtgox.com tắt hẳn. Một tài liệu nội bộ bị lộ ra nói sàn đã không còn đủ tiền trả.",
          pts: [
            "Anh Khang không đăng nhập được nữa. Anh không còn thấy cả con số 10 BTC.",
            "Hôm trước đó, Karpelès rời ban lãnh đạo Quỹ Bitcoin.",
            "Không có thông báo nào về chuyện tiền của khách sẽ ra sao.",
          ],
          note: "Nguồn: Cointelegraph, Reuters",
        },
        en: {
          room: "mtgox.com",
          big: "24 Feb",
          head: "On 24 February, the website went blank.",
          line: "All trading stopped and mtgox.com went dark. A leaked internal document said the exchange could no longer pay what it owed.",
          pts: [
            "Khang can't log in any more. He can't even see his 10 BTC.",
            "The day before, Karpelès left the board of the Bitcoin Foundation.",
            "There was no word on what would happen to customers' money.",
          ],
          note: "Sources: Cointelegraph, Reuters",
        },
      },
      {
        scene: "bankrupt",
        tone: A,
        hud: { when: { vi: "28/2/2014", en: "28 Feb 2014" }, book: 744, vault: 0 },
        vi: {
          room: "Đơn phá sản · Toà án Tokyo",
          big: "850.000",
          count: { to: 850000 },
          head: "Ngày 28/2, Mt. Gox nộp đơn phá sản.",
          line: "Sàn báo mất khoảng 850.000 BTC: 744.408 BTC của khách và 100.000 BTC của chính sàn. Cửa két mở ra, bên trong gần như trống.",
          pts: [
            "Theo giá lúc đó, số bitcoin này đáng khoảng 450–500 triệu USD.",
            "Mỗi bitcoin khi ấy giá khoảng 600 USD.",
            "Đó là vụ mất tiền lớn nhất trong lịch sử crypto cho tới thời điểm đó.",
          ],
          note: "Nguồn: PBS, Reuters, NBC News, Finance Magnates",
        },
        en: {
          room: "Bankruptcy filing · Tokyo court",
          big: "850,000",
          count: { to: 850000 },
          head: "On 28 February, Mt. Gox filed for bankruptcy.",
          line: "It said about 850,000 BTC were gone: 744,408 BTC of customers' and 100,000 BTC of its own. The vault door opened, and it was nearly empty.",
          pts: [
            "At the time, those bitcoin were worth about $450–500 million.",
            "One bitcoin cost roughly $600 then.",
            "It was the biggest loss in crypto history up to that point.",
          ],
          note: "Sources: PBS, Reuters, NBC News, Finance Magnates",
        },
      },
    ],
  },

  /* 5 ─────────────────────────────── */
  {
    vi: "Tìm lại được gì",
    en: "What was found",
    screens: [
      {
        scene: "found",
        tone: L,
        hud: AFTER("3/2014", "Mar 2014", 200),
        vi: {
          room: "Ví cũ, dùng trước 6/2011",
          big: "200.000",
          count: { to: 200000 },
          head: "Một tuần sau, sàn tìm thấy 200.000 BTC trong ví cũ.",
          line: "Ngày 7/3/2014, sàn kiểm tra lại một ví kiểu cũ dùng trước tháng 6/2011, tưởng đã rỗng, và thấy còn khoảng 200.000 BTC.",
          pts: [
            "Số bitcoin mất tích giảm còn khoảng 650.000.",
            "Số vừa tìm thấy được chuyển sang nơi cất không nối mạng.",
            "Nhiều người nghi ngờ: sao một sàn có thể \"quên\" 200.000 BTC?",
          ],
          note: "Nguồn: Reuters, PBS, Rolling Stone",
        },
        en: {
          room: "Old wallet, used before Jun 2011",
          big: "200,000",
          count: { to: 200000 },
          head: "A week later, 200,000 BTC turned up in an old wallet.",
          line: "On 7 March 2014, the exchange checked an old-style wallet used before June 2011, thought to be empty, and found about 200,000 BTC in it.",
          pts: [
            "The missing bitcoin dropped to about 650,000.",
            "The found coins were moved to storage that isn't connected to the internet.",
            "Many people were suspicious: how does an exchange \"forget\" 200,000 BTC?",
          ],
          note: "Sources: Reuters, PBS, Rolling Stone",
        },
      },
      {
        scene: "trustee",
        tone: P,
        hud: AFTER("2014–2018", "2014–2018", 200),
        vi: {
          room: "Người giữ két mới",
          big: "Toà án",
          head: "Toà án Tokyo cử luật sư giữ két thay sàn.",
          line: "Từ tháng 4/2014 sàn bị thanh lý. Luật sư Nobuaki Kobayashi được toà cử làm người quản lý, giữ phần tài sản còn lại để chia cho khách.",
          pts: [
            "Khách phải nộp hồ sơ đòi nợ, chứng minh mình có bao nhiêu trên sàn.",
            "Có 20.658 người đòi lại bitcoin.",
            "Karpelès bị bắt và bị giam gần một năm trước khi được tại ngoại chờ xét xử.",
          ],
          note: "Nguồn: CoinDesk, Blockworks, The Next Web",
        },
        en: {
          room: "The vault's new keeper",
          big: "The court",
          head: "A Tokyo court put a lawyer in charge of the vault.",
          line: "From April 2014 the exchange was being wound up. The court appointed lawyer Nobuaki Kobayashi as trustee to hold what was left and share it among customers.",
          pts: [
            "Customers had to file claims proving how much they had on the exchange.",
            "20,658 people claimed bitcoin.",
            "Karpelès was arrested and held for about a year before release on bail ahead of trial.",
          ],
          note: "Sources: CoinDesk, Blockworks, The Next Web",
        },
      },
      {
        scene: "flip",
        tone: N,
        hud: AFTER("6/2018", "Jun 2018", 170),
        vi: {
          room: "Bản tính của toà",
          big: "2018",
          head: "Giá Bitcoin tăng làm mọi thứ đảo ngược.",
          line: "Luật phá sản tính nợ theo giá bitcoin năm 2014. Khi giá tăng, số bitcoin còn lại đáng nhiều hơn cả tổng số nợ khách. Phần dư sẽ thuộc về cổ đông của sàn.",
          pts: [
            "Khách và người quản lý xin toà đổi sang \"tái thiết\" thay vì phá sản.",
            "Ngày 22/6/2018 toà đồng ý: khách có thể được trả bằng chính bitcoin, không đổi ra tiền theo giá cũ.",
            "Đây là lần đầu một công ty đã phá sản ở Nhật được đưa vào thủ tục tái thiết.",
          ],
          tag: "Tên thủ tục: civil rehabilitation",
          note: "Nguồn: WizSec, Fortune, Bloomberg, Kraken",
        },
        en: {
          room: "The court's sums",
          big: "2018",
          head: "Bitcoin's rising price turned everything around.",
          line: "Bankruptcy law valued the debts at 2014 bitcoin prices. As prices rose, the remaining bitcoin became worth more than everything owed. The surplus would go to the exchange's shareholders.",
          pts: [
            "Customers and the trustee asked the court to switch to \"rehabilitation\" instead of bankruptcy.",
            "On 22 June 2018 the court agreed: customers could be repaid in bitcoin itself, not cash at old prices.",
            "It was the first time a bankrupt company in Japan had been put into rehabilitation.",
          ],
          tag: "Name of the process: civil rehabilitation",
          note: "Sources: WizSec, Fortune, Bloomberg, Kraken",
        },
      },
    ],
  },

  /* 6 ─────────────────────────────── */
  {
    vi: "Ai lấy tiền",
    en: "Who took the money",
    screens: [
      {
        scene: "verdict",
        tone: P,
        hud: AFTER("3/2019", "Mar 2019", 142),
        vi: {
          room: "Toà án quận Tokyo · 15/3/2019",
          big: "Án treo",
          head: "Karpelès không bị kết tội lấy tiền của khách.",
          line: "Toà Tokyo tuyên ông có tội làm sai lệch dữ liệu trong sổ sách của sàn, nhưng vô tội với cáo buộc biển thủ.",
          pts: [
            "Mức án: 2 năm 6 tháng tù, cho hưởng án treo 4 năm, nên không phải ngồi tù.",
            "Toà nói ông đã làm sai lệch dữ liệu, gây hại cho khách và phản bội lòng tin của họ.",
            "Công tố đề nghị 10 năm tù. Ở Nhật, hơn 99% vụ bị truy tố bị kết tội.",
          ],
          note: "Nguồn: AP, CNN, The Japan Times · Hình minh hoạ do người biên soạn cung cấp",
        },
        en: {
          room: "Tokyo District Court · 15 Mar 2019",
          big: "Suspended",
          head: "Karpelès was not found guilty of taking customers' money.",
          line: "The Tokyo court found him guilty of falsifying data in the exchange's records, but not guilty of embezzlement.",
          pts: [
            "Sentence: 2 years 6 months, suspended for 4 years, so no time in prison.",
            "The court said he manipulated data, harmed customers and betrayed their trust.",
            "Prosecutors had asked for 10 years. In Japan, over 99% of people charged are convicted.",
          ],
          note: "Sources: AP, CNN, The Japan Times · Illustration supplied by the editor",
        },
      },
      {
        scene: "hackers",
        tone: S,
        hud: AFTER("6/2023", "Jun 2023", 142),
        vi: {
          room: "Cáo trạng · Bộ Tư pháp Mỹ",
          big: "2 người",
          head: "Năm 2023, Mỹ truy tố hai người Nga.",
          line: "Alexey Bilyuchenko và Aleksandr Verner bị cáo buộc đột nhập máy chủ của Mt. Gox từ năm 2011 và rửa khoảng 647.000 BTC.",
          pts: [
            "Bilyuchenko còn bị cáo buộc cùng Alexander Vinnik điều hành sàn BTC-e, nơi rửa tiền cho tội phạm mạng.",
            "Vinnik bị bắt ở Hy Lạp năm 2017.",
            "Khi đó Bilyuchenko phá máy tính, ném xuống biển rồi bay về Moscow (theo BBC).",
          ],
          note: "Nguồn: Bộ Tư pháp Mỹ, Reuters · Cáo buộc, chưa xét xử",
        },
        en: {
          room: "Indictment · US Justice Department",
          big: "2 men",
          head: "In 2023, the US charged two Russians.",
          line: "Alexey Bilyuchenko and Aleksandr Verner are accused of breaking into Mt. Gox's server from 2011 and laundering about 647,000 BTC.",
          pts: [
            "Bilyuchenko is also accused of running BTC-e with Alexander Vinnik, an exchange that laundered money for cybercriminals.",
            "Vinnik was arrested in Greece in 2017.",
            "Bilyuchenko then smashed his computer, threw it in the sea and flew to Moscow (per the BBC).",
          ],
          note: "Sources: US Justice Department, Reuters · Charges, not a verdict",
        },
      },
      {
        scene: "nocheck",
        tone: L,
        hud: AFTER("Bài học", "Lesson", 142),
        vi: {
          room: "Đối chiếu sổ với két",
          big: "3 năm",
          head: "Lỗi lớn nhất: không ai đối chiếu sổ với két.",
          line: "Kẻ gian lấy tiền, nhưng sàn để két rỉ suốt gần 3 năm mà không hề biết. Một lần đếm két đúng cách là đủ thấy.",
          pts: [
            "Chỉ một người được duyệt thay đổi phần mềm của sàn: chính Karpelès (theo Wired).",
            "Không có bên kiểm tra độc lập nào định kỳ so tiền thật trong két với sổ ghi.",
            "Ngày nay nhiều sàn công bố \"bằng chứng dự trữ\". Đó là câu nên hỏi trước khi gửi tiền.",
          ],
          tag: "Tên gọi trên sàn: Proof of Reserves",
          note: "Nguồn: PYMNTS dẫn Wired",
        },
        en: {
          room: "Checking the book against the vault",
          big: "3 years",
          head: "The biggest failure: nobody checked the book against the vault.",
          line: "Thieves took the money, but the exchange let the vault leak for nearly three years without knowing. One proper count would have shown it.",
          pts: [
            "Only one person could approve changes to the exchange's software: Karpelès himself (per Wired).",
            "No independent checker regularly compared the real money with the book.",
            "Many exchanges now publish \"proof of reserves\". It's the question to ask before depositing.",
          ],
          tag: "Name on exchanges: Proof of Reserves",
          note: "Source: PYMNTS citing Wired",
        },
      },
    ],
  },

  /* 7 ─────────────────────────────── */
  {
    vi: "Chờ được trả tiền",
    en: "Waiting to be repaid",
    screens: [
      {
        scene: "repay",
        tone: L,
        hud: AFTER("7/2024", "Jul 2024", 142),
        vi: {
          room: "Két mở lại · 7/2024",
          big: "2024",
          head: "Tháng 7/2024, khách bắt đầu nhận lại bitcoin.",
          line: "Hơn 10 năm sau ngày sập, người quản lý gửi bitcoin và Bitcoin Cash về tài khoản của khách trên các sàn như Kraken và Bitstamp.",
          pts: [
            "Lúc bắt đầu trả, két có khoảng 141.686 BTC, 142.846 BCH và gần 70 tỷ yên.",
            "Ai chọn nhận sớm thì chịu bớt khoảng 10% số được trả.",
            "Đến tháng 3/2025, khoảng 19.500 người đã được trả.",
          ],
          note: "Nguồn: Finance Magnates, CNBC, Bloomberg, The Block",
        },
        en: {
          room: "The vault reopens · Jul 2024",
          big: "2024",
          head: "In July 2024, customers started getting bitcoin back.",
          line: "More than 10 years after the collapse, the trustee sent bitcoin and Bitcoin Cash to customers' accounts on exchanges such as Kraken and Bitstamp.",
          pts: [
            "When repayments began, the vault held about 141,686 BTC, 142,846 BCH and nearly ¥70 billion.",
            "Those who chose to be paid early took about a 10% cut.",
            "By March 2025, about 19,500 people had been paid.",
          ],
          note: "Sources: Finance Magnates, CNBC, Bloomberg, The Block",
        },
      },
      {
        scene: "calendar",
        tone: N,
        hud: AFTER("10/2026", "Oct 2026", 34.4),
        vi: {
          room: "Lịch hạn chót",
          big: "31/10/2027",
          head: "Hạn chót bị dời bốn năm liền.",
          line: "Hạn ban đầu là 31/10/2023. Năm nào người quản lý cũng xin toà dời thêm một năm, vì nhiều khách chưa làm xong thủ tục hoặc gặp lỗi khi nhận tiền.",
          pts: [
            "Hạn đã đi từ 2023 sang 2024, 2025, 2026, rồi 2027.",
            "Lần dời mới nhất được công bố ngày 16/10/2026.",
            "Ví của sàn còn khoảng 34.400 BTC, khoảng 2,8 tỷ USD (Arkham, 10/2026).",
          ],
          note: "Nguồn: Decrypt, CryptoSlate, Cointelegraph",
        },
        en: {
          room: "The deadline calendar",
          big: "31 Oct 2027",
          head: "The deadline has moved four years in a row.",
          line: "The first deadline was 31 October 2023. Every year the trustee has asked the court for one more year, because many customers haven't finished the paperwork or hit problems receiving funds.",
          pts: [
            "It has gone from 2023 to 2024, 2025, 2026, and now 2027.",
            "The latest delay was announced on 16 October 2026.",
            "The exchange's wallets still hold about 34,400 BTC, roughly $2.8 billion (Arkham, Oct 2026).",
          ],
          note: "Sources: Decrypt, CryptoSlate, Cointelegraph",
        },
      },
      {
        scene: "khang",
        tone: P,
        hud: AFTER("Anh Khang", "Khang", 34.4),
        vi: {
          room: "Bản tính của anh Khang",
          big: "≈ 1,5 BTC",
          head: "Nhận lại ít bitcoin hơn, nhưng nhiều đô la hơn.",
          line: "Nếu anh Khang nhận lại khoảng 15% số bitcoin đã mất, phép tính trông như sau. Mức nhận của mỗi người khác nhau.",
          pts: [
            "Lúc mất (2/2014, khoảng 600 USD/BTC): 10 BTC đáng khoảng 6.000 USD.",
            "Nhận lại khoảng 15%: chừng 1,5 BTC.",
            "Tháng 7/2024 (khoảng 55.000–65.000 USD/BTC), 1,5 BTC đáng khoảng 90.000 USD. Lời là nhờ giá tăng, không phải nhờ sàn.",
          ],
          note: "Ví dụ minh hoạ. Tỉ lệ 15%: Tom's Hardware; giá: NBC News, Decrypt",
        },
        en: {
          room: "Khang's sums",
          big: "≈ 1.5 BTC",
          head: "Fewer bitcoin back, but more dollars.",
          line: "If Khang got back about 15% of the bitcoin he lost, the maths looks like this. Each person's amount is different.",
          pts: [
            "When lost (Feb 2014, about $600 per BTC): 10 BTC were worth about $6,000.",
            "About 15% back: roughly 1.5 BTC.",
            "In July 2024 (about $55,000–65,000 per BTC), 1.5 BTC was worth about $90,000. The gain came from the price, not the exchange.",
          ],
          note: "Illustrative example. 15% share: Tom's Hardware; prices: NBC News, Decrypt",
        },
      },
    ],
  },

  /* 8 ─────────────────────────────── */
  {
    vi: "Bài học và tóm lại",
    en: "Lessons and summary",
    screens: [
      {
        scene: "again",
        tone: A,
        hud: AFTER("Hôm nay", "Today", 34.4),
        vi: {
          room: "Lịch sử lặp lại",
          big: "Lặp lại",
          head: "Chuyện \"sổ đầy, két thiếu\" vẫn xảy ra.",
          line: "Năm 2022, sàn FTX sụp đổ theo cùng một kiểu: tài khoản khách vẫn hiện đủ số dư, nhưng tiền thật trong két đã thiếu.",
          pts: [
            "Sàn lớn, nổi tiếng chưa chắc là sàn an toàn.",
            "Dấu hiệu sớm: rút tiền chậm, lý do mơ hồ, giá trên sàn lệch hẳn so với sàn khác.",
            "Chỉ để trên sàn số tiền đang cần mua bán. Phần còn lại cất ở ví riêng.",
          ],
        },
        en: {
          room: "History repeats",
          big: "Again",
          head: "\"Full book, short vault\" still happens.",
          line: "In 2022, the FTX exchange collapsed the same way: customer accounts still showed full balances, but the real money in the vault was short.",
          pts: [
            "A big, famous exchange isn't necessarily a safe one.",
            "Early signs: slow withdrawals, vague excuses, a price on the exchange well off other exchanges.",
            "Keep on an exchange only what you're trading. Keep the rest in your own wallet.",
          ],
        },
      },
      {
        scene: "price",
        tone: S,
        hud: AFTER("Hôm nay", "Today", 34.4),
        vi: {
          room: "Ví của Mt. Gox",
          big: "−6,5%",
          head: "Két cũ của Mt. Gox vẫn làm thị trường giật mình.",
          line: "Mỗi khi ví của sàn chuyển tiền, người ta sợ khách nhận về rồi bán ra một lúc, đẩy giá xuống.",
          pts: [
            "6/2024, khi sàn báo sắp trả tiền, giá bitcoin rơi 6,5% trong một ngày, xuống 61.060 USD.",
            "Các lần dời hạn chót thì làm giá nhích lên, vì nỗi lo bán tháo được hoãn lại.",
            "34.400 BTC còn lại chưa tới 0,2% tổng số bitcoin đang lưu hành (khoảng 20,09 triệu).",
          ],
          note: "Nguồn: Decrypt, Coinbase · Không phải dự báo giá",
        },
        en: {
          room: "Mt. Gox's wallets",
          big: "−6.5%",
          head: "Mt. Gox's old vault still makes the market jumpy.",
          line: "Whenever its wallets move coins, people fear customers will receive them and all sell at once, pushing the price down.",
          pts: [
            "In June 2024, when repayments were announced, bitcoin fell 6.5% in a day to $61,060.",
            "Deadline delays nudged the price up, as the feared selling was pushed back.",
            "The 34,400 BTC left are under 0.2% of all bitcoin in circulation (about 20.09 million).",
          ],
          note: "Sources: Decrypt, Coinbase · Not a price forecast",
        },
      },
      {
        scene: "sum",
        tone: P,
        hud: AFTER("Tóm lại", "In short", 34.4),
        vi: {
          room: "Tóm lại",
          big: "Sổ ≠ Két",
          head: "Số dư trên sàn là lời hứa, không phải tiền trong tay.",
          line: "Mt. Gox sập vì két bị rút trộm suốt gần 3 năm mà không ai đếm lại. Phần còn lại mất hơn 12 năm vẫn chưa chia xong.",
          pts: [
            "Mặt sáng: toà và người quản lý giữ được phần còn lại, khách được trả bằng chính bitcoin.",
            "Mặt tối: khoảng 650.000 BTC mất hẳn, hàng nghìn người vẫn đang chờ.",
            "Việc nên làm: sàn để mua bán; tiền để lâu thì giữ ở ví riêng và cất kỹ chìa khoá.",
          ],
        },
        en: {
          room: "In short",
          big: "Book ≠ Vault",
          head: "A balance on an exchange is a promise, not money in hand.",
          line: "Mt. Gox fell because its vault was drained for nearly three years and nobody recounted it. Sharing out what was left has taken over 12 years and isn't done.",
          pts: [
            "The good: the court and trustee kept what was left, and customers are repaid in bitcoin itself.",
            "The bad: about 650,000 BTC are gone for good, and thousands are still waiting.",
            "What to do: use exchanges to trade; keep long-term money in your own wallet and guard the key.",
          ],
        },
      },
    ],
  },
];

export const ui = {
  vi: {
    chapter: "Chương",
    menu: "Mục lục",
    close: "Đóng",
    cover: "Trang bìa",
    route: "Các chương",
    book: "Sổ ghi",
    vault: "Kho thật",
    full: "đủ",
    unknown: "chưa ai đếm",
    kbtc: "nghìn BTC",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote: "Mỗi con số trên trang đều có nguồn bên dưới. Giá bitcoin thay đổi hằng ngày nên luôn kèm mốc thời gian.",
    accessed: "truy cập",
    disclaimerTitle: "Nội dung giáo dục",
    disclaimer: "Đây là nội dung giáo dục, không phải lời khuyên đầu tư hay pháp lý. Anh Khang là nhân vật minh hoạ. Các cáo buộc của Bộ Tư pháp Mỹ chưa được toà xét xử.",
    reduced: "Bạn đang bật giảm chuyển động, nên các hiệu ứng đã được tắt.",
    credits: "Logo Mt. Gox và hình minh hoạ Mark Karpelès do người biên soạn cung cấp. Hình vẽ khác trên trang tự vẽ.",
    backToTop: "Về đầu trang",
  },
  en: {
    chapter: "Chapter",
    menu: "Contents",
    close: "Close",
    cover: "Cover",
    route: "Chapters",
    book: "The book",
    vault: "The vault",
    full: "full",
    unknown: "nobody counted",
    kbtc: "thousand BTC",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Every number on this page has a source below. Bitcoin's price changes daily, so each comes with a date.",
    accessed: "accessed",
    disclaimerTitle: "Educational content",
    disclaimer: "This is educational content, not investment or legal advice. Khang is an illustrative character. The US Justice Department's charges have not been tried in court.",
    reduced: "You have reduced motion on, so animations are switched off.",
    credits: "Mt. Gox logo and Mark Karpelès illustration supplied by the editor. All other drawings are original.",
    backToTop: "Back to top",
  },
};
