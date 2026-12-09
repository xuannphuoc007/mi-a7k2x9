/**
 * Hyperliquid — "The Rope & the Cliff".
 * Metaphor kept throughout: the price is a mountain trail; a trade is a climber on a rope;
 * borrowing more (leverage) shortens the rope and brings the cliff edge closer; the shared
 * fund HLP is the safety net under the cliff. A split-flap scoreboard shows the big numbers.
 */
export type SceneKey =
  | "twofloors" | "rope" | "ledger" | "board" | "oil" | "whale" | "custody" | "scale" | "crisis"
  | "team" | "validators" | "net" | "origin" | "airdrop" | "crash" | "cliff" | "jelly" | "hazards"
  | "token" | "burn" | "price" | "plus" | "minus" | "summit";

export type Tone = "paper" | "mint" | "sand" | "risk";
export type Count = { to: number; dec?: number; pre?: string; suf?: string };

export type Text = {
  big: string;
  count?: Count;
  head: string;
  line: string;
  pts: [string, string, string];
  tag?: string; // "Name on the exchange: …"
  note?: string; // date / source line
};
export type Screen = { scene: SceneKey; tone: Tone; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; screens: Screen[] };

export const cover = {
  vi: {
    kicker: "Hyperliquid · HYPE · cho người mới",
    head: "Sàn cược giá lên hay xuống bằng tiền vay, chạy trên mạng máy tính của riêng nó.",
    line: "Mỗi tháng hàng trăm tỷ USD đi qua đây. Đây cũng là nơi tiền mất nhanh nhất khi đoán sai. Cuộn xuống, khoảng 8 phút.",
    cta: "Cuộn xuống",
  },
  en: {
    kicker: "Hyperliquid · HYPE · for beginners",
    head: "An exchange for betting on prices going up or down with borrowed money, running on its own computer network.",
    line: "Hundreds of billions of dollars pass through it every month. It is also where money disappears fastest when you guess wrong. Scroll down, about 8 minutes.",
    cta: "Scroll down",
  },
};

/** rows on the cover scoreboard */
export const coverBoard = {
  vi: [
    ["LỆNH 11/2026", "$314 TỶ"],
    ["VAY TỐI ĐA (BTC)", "40 LẦN"],
    ["NGƯỜI XÂY", "11"],
    ["TIỀN GỌI VỐN", "$0"],
    ["PHÍ ĐEM MUA HYPE", "97-99%"],
  ],
  en: [
    ["TRADES, NOV 2026", "$314B"],
    ["MAX BORROW (BTC)", "40X"],
    ["BUILDERS", "11"],
    ["VC MONEY RAISED", "$0"],
    ["FEES SPENT ON HYPE", "97-99%"],
  ],
};

const P = "paper" as const;
const M = "mint" as const;
const S = "sand" as const;
const R = "risk" as const;

export const chapters: Chapter[] = [
  {
    vi: "Là gì",
    en: "What it is",
    screens: [
      {
        scene: "twofloors",
        tone: P,
        vi: {
          big: "0,2 giây",
          count: { to: 0.2, dec: 1, suf: " giây" },
          head: "Hyperliquid là một mạng máy tính sinh ra chỉ để làm sàn.",
          line: "Thay vì chạy nhờ trên mạng khác như Ethereum, nó tự xây mạng riêng để khớp lệnh nhanh như các sàn lớn.",
          pts: [
            "Tầng dưới là sàn: mọi lệnh mua bán khớp ngay trên cuốn sổ chung.",
            "Tầng trên (từ 2/2025): ứng dụng khác chạy chung một mạng, trả phí bằng HYPE.",
            "Theo tài liệu dự án: lệnh được chốt trong khoảng 0,2 giây, chịu được 200.000 lệnh mỗi giây.",
          ],
          tag: "Tên gọi: HyperCore (sàn) và HyperEVM (ứng dụng)",
        },
        en: {
          big: "0.2 seconds",
          count: { to: 0.2, dec: 1, suf: " seconds" },
          head: "Hyperliquid is a computer network built for one job: an exchange.",
          line: "Instead of renting space on another network like Ethereum, it built its own so trades match as fast as on big exchanges.",
          pts: [
            "Ground floor: the exchange, where every trade is matched in the shared ledger.",
            "Upper floor (since Feb 2025): other apps run on the same network and pay fees in HYPE.",
            "Per the project's docs: a trade is final in about 0.2 seconds, up to 200,000 orders a second.",
          ],
          tag: "Names: HyperCore (exchange) and HyperEVM (apps)",
        },
      },
      {
        scene: "rope",
        tone: M,
        vi: {
          big: "40x",
          count: { to: 40, suf: "x" },
          head: "Món chính: cược giá lên hay xuống bằng tiền vay.",
          line: "Bạn không mua coin, chỉ đặt cọc rồi cược giá đi hướng nào. Sàn cho vay thêm tới 40 lần: vay càng nhiều, vực càng gần.",
          pts: [
            "Cược lên gọi là Long, cược xuống là Short; lệnh không có ngày hết hạn.",
            "Vay 10 lần: giá đi ngược khoảng 9% là mất sạch tiền cọc.",
            "Vay 40 lần, mức cao nhất với Bitcoin: chỉ cần chừng 1,3%.",
          ],
          tag: "Tên gọi: Perps (vĩnh cửu) · Leverage (đòn bẩy)",
          note: "Ước tính, chưa tính phí · 12/2026",
        },
        en: {
          big: "40x",
          count: { to: 40, suf: "x" },
          head: "The main dish: betting on prices with borrowed money.",
          line: "You don't buy the coin: you put down a deposit and bet on the direction, borrowing up to 40x. More debt, closer cliff.",
          pts: [
            "Betting up is Long, betting down is Short; bets have no end date.",
            "Borrow 10 times: a move of about 9% against you wipes out your deposit.",
            "Borrow 40 times (Bitcoin's maximum): about 1.3% is enough.",
          ],
          tag: "Names: Perps · Leverage",
          note: "Estimate, before fees · Dec 2026",
        },
      },
      {
        scene: "ledger",
        tone: P,
        vi: {
          big: "Sổ chung",
          head: "Không ai giữ tiền hộ bạn ở đây.",
          line: "Mọi khoản tiền, mọi lệnh đều ghi vào một cuốn sổ chung ai cũng xem được. Tiền nằm trong ví của chính bạn.",
          pts: [
            "Không cần giấy tờ tuỳ thân: nối ví điện tử là dùng được.",
            "Tiền đặt cọc là USDC (đô la số, khoảng 1 USD), nạp qua mạng Arbitrum; gửi dưới 5 USDC là mất.",
            "Bạn tự giữ chìa khoá ví. Mất chìa khoá hay ký nhầm thì không ai lấy lại giúp.",
          ],
          tag: "Tên gọi: sàn phi tập trung (DEX)",
        },
        en: {
          big: "Shared ledger",
          head: "Nobody holds your money for you here.",
          line: "Every deposit and every bet is written in a shared ledger anyone can read. The money stays in your own wallet.",
          pts: [
            "No ID papers: connect a digital wallet and you're in.",
            "Deposits are in USDC (a digital dollar, about $1), sent over Arbitrum; under 5 USDC is lost.",
            "You hold your own wallet key. Lose it or sign the wrong thing and nobody can undo it.",
          ],
          tag: "Name for it: decentralised exchange (DEX)",
        },
      },
    ],
  },
  {
    vi: "Vì sao đông người",
    en: "Why it's busy",
    screens: [
      {
        scene: "board",
        tone: S,
        vi: {
          big: "314 tỷ USD",
          count: { to: 314, suf: " tỷ USD" },
          head: "Chỉ một tháng, từng ấy tiền được cược ở đây.",
          line: "Tháng 11/2026, lệnh khớp trên Hyperliquid đạt khoảng 314 tỷ USD. Nó đã lớn ngang các sàn lớn có công ty đứng sau.",
          pts: [
            "Năm 2025: khoảng 2.600 tỷ USD lệnh, gần gấp đôi sàn Coinbase của Mỹ.",
            "Quý 3/2026: số tiền đang đặt cược vượt cả Bybit, Kraken và OKX.",
            "Lý do người ta thích: phí thấp, khớp lệnh nhanh, không phải gửi giấy tờ.",
          ],
          note: "The Block (11/2026), Artemis (2/2026)",
        },
        en: {
          big: "$314 billion",
          count: { to: 314, pre: "$", suf: " billion" },
          head: "In a single month, that much was bet here.",
          line: "In November 2026, trades on Hyperliquid came to about $314 billion. It now rivals big exchanges run by companies.",
          pts: [
            "In 2025: about $2.6 trillion of trades, nearly double the US exchange Coinbase.",
            "Q3 2026: the money in open bets passed Bybit, Kraken and OKX.",
            "Why people like it: low fees, fast matching, no ID papers.",
          ],
          note: "The Block (Nov 2026), Artemis (Feb 2026)",
        },
      },
      {
        scene: "oil",
        tone: P,
        vi: {
          big: "24/7",
          head: "Cuối tuần sàn dầu đóng cửa, ở đây vẫn chạy.",
          line: "Sàn dầu truyền thống nghỉ 49 tiếng mỗi cuối tuần. Trên Hyperliquid, giá dầu, vàng, cổ phiếu vẫn được cược suốt ngày đêm.",
          pts: [
            "Từ tháng 10/2025, các nhóm bên ngoài được tự mở chợ mới trên sàn, nếu khoá 500.000 HYPE.",
            "Tháng 5/2026, các chợ mới này khớp hơn 62 tỷ USD.",
            "Tháng 3/2026, Bloomberg dùng giá dầu trên Hyperliquid để theo dõi cuối tuần.",
          ],
          tag: "Tên gọi: HIP-3",
        },
        en: {
          big: "24/7",
          head: "When oil markets close for the weekend, this one keeps going.",
          line: "Traditional oil futures pause for 49 hours every weekend. On Hyperliquid, oil, gold and shares can be bet on day and night.",
          pts: [
            "Since Oct 2025, outside teams can open markets here by locking 500,000 HYPE.",
            "In May 2026, these new markets matched more than $62 billion.",
            "In March 2026, Bloomberg tracked weekend oil using Hyperliquid's price.",
          ],
          tag: "Name for it: HIP-3",
        },
      },
      {
        scene: "whale",
        tone: M,
        vi: {
          big: "1,1 tỷ USD",
          count: { to: 1.1, dec: 1, suf: " tỷ USD" },
          head: "Ai cũng thấy ván cược của bạn.",
          line: "Vì mọi thứ nằm trong sổ chung, cả thế giới xem được người khác đang cược gì, bao nhiêu, và giá nào thì họ cháy.",
          pts: [
            "5/2025, trader James Wynn cược Bitcoin lên 1,1 tỷ USD với mức vay 40 lần.",
            "Cả thế giới xem trực tiếp. Rồi có tuần ông lỗ khoảng 47 triệu USD.",
            "Mặt trái: khi ai cũng biết giá bạn cháy, kẻ khác có thể cố đẩy giá tới đúng chỗ đó.",
          ],
          note: "Forklog, The Defiant (2025)",
        },
        en: {
          big: "$1.1 billion",
          count: { to: 1.1, dec: 1, pre: "$", suf: " billion" },
          head: "Everyone can see your bet.",
          line: "Because everything sits in the shared ledger, the world can see what others are betting, how much, and at what price they get wiped out.",
          pts: [
            "In May 2025, trader James Wynn bet $1.1 billion on Bitcoin rising, borrowing 40 times.",
            "The world watched live. Then one week he lost about $47 million.",
            "The flip side: when everyone knows your wipe-out price, others may try to push the price right there.",
          ],
          note: "Forklog, The Defiant (2025)",
        },
      },
    ],
  },
  {
    vi: "So với Binance",
    en: "Versus Binance",
    screens: [
      {
        scene: "custody",
        tone: S,
        vi: {
          big: "Ai giữ tiền?",
          head: "Binance giữ tiền hộ bạn. Hyperliquid thì không.",
          line: "Trên Binance, tiền nằm trong ví của sàn và bạn phải nộp giấy tờ. Trên Hyperliquid, tiền nằm trong ví của chính bạn.",
          pts: [
            "Binance: quên mật khẩu thì sàn giúp lấy lại; nhưng sàn có thể khoá tài khoản hay giới hạn rút tiền.",
            "Hyperliquid: không ai khoá được ví của bạn; đổi lại, mất chìa khoá là mất hẳn.",
            "Sàn giữ tiền hộ mà sập thì khách mất tiền, như FTX năm 2022: lý do Hyperliquid ra đời.",
          ],
          tag: "Tên gọi: sàn tập trung (CEX) và phi tập trung (DEX)",
        },
        en: {
          big: "Who holds it?",
          head: "Binance holds your money. Hyperliquid doesn't.",
          line: "On Binance, your money sits in its wallets and you must show ID. On Hyperliquid, it stays in your own wallet.",
          pts: [
            "Binance: helps if you forget your password, but can freeze accounts or limit withdrawals.",
            "Hyperliquid: nobody can freeze your wallet; lose the key, though, and it's gone.",
            "Exchanges that hold your money can collapse, like FTX in 2022: why Hyperliquid exists.",
          ],
          tag: "Names: CEX vs DEX",
        },
      },
      {
        scene: "scale",
        tone: P,
        vi: {
          big: "323 triệu",
          count: { to: 323, suf: " triệu" },
          head: "Binance vẫn lớn hơn Hyperliquid nhiều lần.",
          line: "Binance có khoảng 323 triệu tài khoản và chiếm khoảng một phần ba thị trường cược giá bằng tiền vay. Hyperliquid mới chiếm vài phần trăm.",
          pts: [
            "Quý 1/2026: Binance khớp khoảng 4.900 tỷ USD loại lệnh này, Hyperliquid khoảng 633 tỷ USD.",
            "Cùng quý đó, Hyperliquid lần đầu lọt top 10 sàn lớn nhất loại này.",
            "Phí gần như ngang nhau: Binance 0,05%, Hyperliquid 0,045% mỗi lệnh khớp ngay (mức cơ bản).",
          ],
          note: "Binance (7/2026), CoinGlass, CoinGecko (2026)",
        },
        en: {
          big: "323 million",
          count: { to: 323, suf: " million" },
          head: "Binance is still many times bigger.",
          line: "Binance has about 323 million accounts and roughly a third of the borrowed-money betting market. Hyperliquid has a few percent.",
          pts: [
            "Q1 2026: Binance matched about $4.9 trillion of these bets, Hyperliquid about $633 billion.",
            "That same quarter, Hyperliquid entered the top 10 such exchanges for the first time.",
            "Fees are nearly the same: Binance 0.05%, Hyperliquid 0.045% per instant trade (base rate).",
          ],
          note: "Binance (Jul 2026), CoinGlass, CoinGecko (2026)",
        },
      },
      {
        scene: "crisis",
        tone: R,
        vi: {
          big: "283 triệu USD",
          count: { to: 283, suf: " triệu USD" },
          head: "Đêm 10/10/2025: Binance đền tiền, Hyperliquid cắt lệnh.",
          line: "Cùng một cú sập, hai cách xử lý: một công ty tự bỏ tiền đền khách, một mạng máy tính chạy đúng luật đã viết sẵn.",
          pts: [
            "Binance: vài đồng trên sàn tụt giá bất thường (USDe còn 0,66 USD); sàn đền khoảng 283 triệu USD trong 24 giờ.",
            "Hyperliquid: không ngừng giây nào, nhưng tự cắt bớt lệnh của một số người đang thắng; không ai đền.",
            "Binance là công ty chịu trách nhiệm trước pháp luật, từng nộp phạt 4,3 tỷ USD ở Mỹ (2023).",
          ],
          note: "The Block, Decrypt (2025), Bloomberg (2023)",
        },
        en: {
          big: "$283 million",
          count: { to: 283, pre: "$", suf: " million" },
          head: "10 Oct 2025: Binance paid people back, Hyperliquid cut bets.",
          line: "Same crash, two responses: a company paying customers from its own pocket, and a network following rules written in advance.",
          pts: [
            "Binance: some coins were mispriced there (USDe hit $0.66); it repaid about $283M within 24 hours.",
            "Hyperliquid: never stopped, but cut part of some winners' bets; nobody was repaid.",
            "Binance is a company answerable in court; it paid a $4.3 billion US penalty in 2023.",
          ],
          note: "The Block, Decrypt (2025), Bloomberg (2023)",
        },
      },
    ],
  },
  {
    vi: "Ai vận hành",
    en: "Who runs it",
    screens: [
      {
        scene: "team",
        tone: P,
        vi: {
          big: "11 người",
          count: { to: 11, suf: " người" },
          head: "Một nhóm 11 người, không lấy tiền quỹ đầu tư.",
          line: "Hyperliquid được xây bằng tiền lãi từ công ty giao dịch cũ của nhà sáng lập, không gọi vốn bên ngoài.",
          pts: [
            "Nhà sáng lập Jeff Yan học Harvard, từng làm ở công ty giao dịch Hudson River Trading.",
            "Năm 2020 ông lập Chameleon Trading; vụ sàn FTX sụp đổ khiến ông chuyển sang làm sàn riêng.",
            "Đầu 2024, nhóm từ chối một lời mời góp vốn định giá 1 tỷ USD.",
          ],
        },
        en: {
          big: "11 people",
          count: { to: 11, suf: " people" },
          head: "A team of 11, with no venture-capital money.",
          line: "Hyperliquid was built with profits from the founder's earlier trading firm, without outside investors.",
          pts: [
            "Founder Jeff Yan studied at Harvard and worked at the trading firm Hudson River Trading.",
            "In 2020 he started Chameleon Trading; the FTX collapse pushed him to build his own exchange.",
            "In early 2024 the team turned down an investment offer that valued it at $1 billion.",
          ],
        },
      },
      {
        scene: "validators",
        tone: M,
        vi: {
          big: "27 máy",
          count: { to: 27, suf: " máy" },
          head: "27 máy ghi sổ quyết định mọi thứ.",
          line: "Một nhóm máy tính chép lệnh vào sổ và bỏ phiếu cho các thay đổi. Máy nào được giao nhiều HYPE thì phiếu càng nặng.",
          pts: [
            "Cuối 2024 mạng chỉ có 4 máy ghi sổ; đầu 2025 tăng lên 16.",
            "Đầu 2025, 5 máy của Hyper Foundation nắm hơn 81% phiếu.",
            "Giữa 2026: 27 máy, phía Foundation còn khoảng 49% phiếu.",
          ],
          tag: "Tên gọi: Validator (máy xác nhận)",
        },
        en: {
          big: "27 machines",
          count: { to: 27, suf: " machines" },
          head: "27 record-keeping machines decide everything.",
          line: "A group of computers writes bets into the ledger and votes on changes. The more HYPE behind a machine, the heavier its vote.",
          pts: [
            "In late 2024 the network had only 4 of them; in early 2025 it grew to 16.",
            "In early 2025, five Hyper Foundation machines held more than 81% of the vote.",
            "By mid-2026: 27 machines, with the Foundation's share down to about 49%.",
          ],
          tag: "Name for it: Validators",
        },
      },
      {
        scene: "net",
        tone: S,
        vi: {
          big: "Tấm lưới",
          head: "Một quỹ chung đứng ra đỡ khi người chơi rơi.",
          line: "Quỹ HLP nhận tiền gửi của bất kỳ ai, dùng để báo giá mua bán và tiếp nhận những lệnh bị đóng giữa chừng.",
          pts: [
            "Ai cũng gửi USDC vào được, chia lãi lỗ theo phần mình góp; rút ra phải chờ 4 ngày.",
            "Từ 5/2023 tới nay, quỹ lãi cộng dồn khoảng 137 triệu USD.",
            "Nhưng lưới cũng có thể rách: khi thị trường điên loạn, quỹ có thể lỗ.",
          ],
          tag: "Tên gọi: HLP (Hyperliquidity Provider)",
          note: "CoinGecko (2026)",
        },
        en: {
          big: "The net",
          head: "A shared fund catches traders when they fall.",
          line: "The HLP fund takes deposits from anyone and uses them to quote prices and to take over bets that get closed early.",
          pts: [
            "Anyone can deposit USDC and share in gains and losses; withdrawals wait 4 days.",
            "Since May 2023 the fund has made about $137 million in total profit.",
            "But the net can tear: in wild markets the fund can lose money.",
          ],
          tag: "Name for it: HLP (Hyperliquidity Provider)",
          note: "CoinGecko (2026)",
        },
      },
    ],
  },
  {
    vi: "Lịch sử",
    en: "The story so far",
    screens: [
      {
        scene: "origin",
        tone: P,
        vi: {
          big: "2023",
          head: "Sinh ra sau cú sụp đổ của FTX.",
          line: "FTX, một sàn lớn giữ tiền hộ khách, sập cuối 2022. Nhóm Jeff Yan quyết định làm sàn mà không ai phải giao tiền cho ai.",
          pts: [
            "2/2023: mở thử cho một nhóm nhỏ; 5 tháng đầu có khoảng 4.000 người dùng.",
            "8/2023: mở cửa cho tất cả mọi người.",
            "2/2025: thêm khu cho các ứng dụng khác chạy chung trên mạng (HyperEVM).",
          ],
        },
        en: {
          big: "2023",
          head: "Born after the FTX collapse.",
          line: "FTX, a big exchange that held customers' money, collapsed in late 2022. Jeff Yan's team set out to build one where nobody hands money over.",
          pts: [
            "Feb 2023: a closed trial; about 4,000 users in the first five months.",
            "Aug 2023: opened to everyone.",
            "Feb 2025: added space for other apps to run on the same network (HyperEVM).",
          ],
        },
      },
      {
        scene: "airdrop",
        tone: M,
        vi: {
          big: "94.000 người",
          count: { to: 94000, suf: " người" },
          head: "Gần một phần ba số HYPE được tặng cho người dùng.",
          line: "Ngày 29/11/2024, khoảng 31% tổng số HYPE được phát miễn phí cho người dùng sớm, nhận về là bán hay giữ tuỳ ý.",
          pts: [
            "Khoảng 94.000 ví nhận được; ngày đầu, tổng giá trị đã hơn 1 tỷ USD.",
            "Không có phần nào dành cho quỹ đầu tư hay người mua sớm.",
            "Đội ngũ nhận phần của mình nhưng phải chờ mở khoá dần theo tháng.",
          ],
          tag: "Tên gọi: Airdrop",
        },
        en: {
          big: "94,000 people",
          count: { to: 94000, suf: " people" },
          head: "Nearly a third of all HYPE was given to users.",
          line: "On 29 Nov 2024, about 31% of all HYPE was handed out free to early users, theirs to sell or keep right away.",
          pts: [
            "About 94,000 wallets received it; on day one the total was worth over $1 billion.",
            "None of it went to investment funds or early buyers.",
            "The team got its share too, but it unlocks gradually, month by month.",
          ],
          tag: "Name for it: Airdrop",
        },
      },
      {
        scene: "crash",
        tone: R,
        vi: {
          big: "10/10/2025",
          head: "Đêm hơn 10 tỷ USD lệnh bị đóng trên sàn.",
          line: "Một tin chính trị làm thị trường lao dốc. Toàn thị trường khoảng 19 tỷ USD lệnh bị đóng, hơn một nửa là trên Hyperliquid.",
          pts: [
            "Hơn 6.300 ví trên Hyperliquid bị đóng lệnh trong một ngày.",
            "Lưới HLP không đỡ kịp; lần đầu sau hơn 2 năm sàn phải cắt bớt lệnh của cả người đang thắng.",
            "Sàn vẫn chạy suốt đêm, không ngừng giây nào; nhiều sàn lớn khác bị nghẽn.",
          ],
          note: "CoinGlass, Crypto Briefing (10/2025)",
        },
        en: {
          big: "10 Oct 2025",
          head: "The night more than $10 billion of bets were closed here.",
          line: "A political headline sent markets tumbling. About $19 billion of bets were closed market-wide, more than half on Hyperliquid.",
          pts: [
            "More than 6,300 Hyperliquid wallets had bets closed in one day.",
            "The HLP net couldn't catch everything; for the first time in 2+ years, winners' bets were cut too.",
            "The exchange kept running all night without stopping; several big exchanges jammed.",
          ],
          note: "CoinGlass, Crypto Briefing (Oct 2025)",
        },
      },
    ],
  },
  {
    vi: "Rủi ro",
    en: "Risks",
    screens: [
      {
        scene: "cliff",
        tone: R,
        vi: {
          big: "Đứt dây",
          head: "Khi tiền cọc gần hết, sàn tự đóng lệnh.",
          line: "Sàn không hỏi, không chờ giá quay lại. Lệnh bị đóng ngay và bạn mất số tiền cọc cho lệnh đó.",
          pts: [
            "Ngưỡng đóng lệnh: khi tiền cọc còn dưới mức tối thiểu sàn yêu cầu.",
            "Giá chỉ cần chạm ngưỡng trong vài giây; quay lại sau đó cũng đã muộn.",
            "Cách tự bảo vệ: đặt sẵn lệnh cắt lỗ, tự đóng khi lỗ tới mức bạn chịu được.",
          ],
          tag: "Tên gọi: Liquidation (thanh lý)",
        },
        en: {
          big: "Rope snaps",
          head: "When the deposit is nearly gone, the exchange closes the bet.",
          line: "It doesn't ask and doesn't wait for the price to come back. The bet closes and you lose the deposit behind it.",
          pts: [
            "The trigger: your deposit falls below the minimum the exchange requires.",
            "The price only has to touch that level for a few seconds; a rebound later is too late.",
            "To protect yourself: set a stop-loss order that closes the bet at a loss you can accept.",
          ],
          tag: "Name for it: Liquidation",
        },
      },
      {
        scene: "jelly",
        tone: R,
        vi: {
          big: "12 triệu USD",
          count: { to: 12, suf: " triệu USD" },
          head: "Có lúc, các máy ghi sổ tự sửa giá.",
          line: "3/2025, một người cố tình đẩy lệnh thua của mình sang quỹ HLP bằng đồng JELLY. Quỹ lỗ tạm khoảng 12 triệu USD.",
          pts: [
            "Các máy ghi sổ bỏ phiếu đặt lại giá JELLY và gỡ đồng này khỏi sàn trong vài phút.",
            "Quỹ được cứu, nhưng giới crypto hỏi: vậy sàn có thật sự không ai điều khiển?",
            "Lúc đó, hơn một nửa phiếu nằm trong tay 5 máy của Hyper Foundation.",
          ],
          note: "The Block, Blockworks (3/2025)",
        },
        en: {
          big: "$12 million",
          count: { to: 12, pre: "$", suf: " million" },
          head: "Once, the record-keepers changed a price themselves.",
          line: "In March 2025, a trader used the JELLY coin to dump his losing bet onto the HLP fund. The fund was down about $12 million.",
          pts: [
            "The machines voted to reset JELLY's price and removed it from the exchange within minutes.",
            "The fund was saved, but people asked: is nobody really in control here?",
            "At the time, five Hyper Foundation machines held more than half the vote.",
          ],
          note: "The Block, Blockworks (Mar 2025)",
        },
      },
      {
        scene: "hazards",
        tone: R,
        vi: {
          big: "Không bảo hiểm",
          head: "Mất ở đây là mất, không ai đền.",
          line: "Không ngân hàng hay cơ quan nào bảo hiểm tiền gửi. Ngoài thua cược còn tin tặc, cây cầu nạp tiền và trang giả.",
          pts: [
            "12/2024, các ví bị cho là của tin tặc Triều Tiên giao dịch trên sàn khi mạng chỉ có 4 máy ghi sổ.",
            "Tiền nạp đi qua một cây cầu sang Arbitrum: cầu giữ nhiều tiền nên là mục tiêu tấn công.",
            "Trang giả và tin nhắn \"hỗ trợ\" giả nhắm vào người mới: chỉ dùng app.hyperliquid.xyz.",
          ],
          note: "Decrypt (12/2024)",
        },
        en: {
          big: "No insurance",
          head: "Lose it here and nobody pays you back.",
          line: "No bank or agency insures deposits. Besides losing bets, there are hackers, the deposit bridge and fake sites.",
          pts: [
            "In Dec 2024, wallets linked to North Korean hackers traded here while the network had only 4 record-keepers.",
            "Deposits cross a bridge from Arbitrum; a bridge holding lots of money is a target.",
            "Fake sites and fake \"support\" messages target newcomers: only use app.hyperliquid.xyz.",
          ],
          note: "Decrypt (Dec 2024)",
        },
      },
    ],
  },
  {
    vi: "Đồng HYPE",
    en: "The HYPE coin",
    screens: [
      {
        scene: "token",
        tone: M,
        vi: {
          big: "HYPE",
          head: "HYPE là đồng coin của chính mạng này.",
          line: "Tối đa 1 tỷ đồng. Người ta giữ HYPE để giảm phí, để khoá lại nhận thưởng, và để được mở chợ riêng.",
          pts: [
            "Khoá HYPE theo một máy ghi sổ: nhận thưởng, và phiếu bầu của máy đó nặng thêm.",
            "Khoá càng nhiều, phí giao dịch càng giảm, tối đa 40%.",
            "Muốn mở một chợ mới trên sàn phải khoá 500.000 HYPE.",
          ],
          tag: "Tên gọi: Staking (khoá để nhận thưởng)",
        },
        en: {
          big: "HYPE",
          head: "HYPE is this network's own coin.",
          line: "There will never be more than 1 billion. People hold HYPE to cut fees, to lock it up for rewards, and to open their own markets.",
          pts: [
            "Lock HYPE behind a record-keeper: you earn rewards and its vote gets heavier.",
            "The more you lock, the lower your trading fee, up to 40% off.",
            "Opening a new market on the exchange requires locking 500,000 HYPE.",
          ],
          tag: "Name for it: Staking",
        },
      },
      {
        scene: "burn",
        tone: S,
        vi: {
          big: "97–99%",
          head: "Gần như toàn bộ phí được dùng để mua HYPE rồi huỷ.",
          line: "Phí người chơi trả chảy vào một quỹ tự động. Quỹ đem đi mua HYPE trên thị trường, mỗi ngày, không cần ai bấm nút.",
          pts: [
            "Không ai có chìa khoá để lấy số HYPE này ra.",
            "12/2025, 85% phiếu đồng ý coi số HYPE trong quỹ là đã huỷ vĩnh viễn.",
            "Sàn càng đông, quỹ mua càng nhiều; sàn vắng thì lực mua giảm theo.",
          ],
          tag: "Tên gọi: Assistance Fund (quỹ mua lại)",
        },
        en: {
          big: "97–99%",
          head: "Almost all fees are used to buy HYPE and destroy it.",
          line: "Traders' fees flow into an automatic fund that buys HYPE on the market every day, with no one pressing a button.",
          pts: [
            "Nobody has a key to take this HYPE back out.",
            "In Dec 2025, 85% of the vote agreed to treat the fund's HYPE as destroyed forever.",
            "The busier the exchange, the more the fund buys; when it's quiet, buying slows.",
          ],
          tag: "Name for it: Assistance Fund",
        },
      },
      {
        scene: "price",
        tone: P,
        vi: {
          big: "61,6 USD",
          count: { to: 61.58, dec: 1, suf: " USD" },
          head: "Giá HYPE lên xuống rất mạnh.",
          line: "Ngày 4/12/2026, một HYPE giá khoảng 61,6 USD; tổng giá trị toàn bộ HYPE đang lưu hành khoảng 14,6 tỷ USD.",
          pts: [
            "Từ 5/2026, ở Mỹ đã có quỹ ETF mua HYPE, như BHYP của Bitwise.",
            "Ngày 4/12/2026, Fidelity nộp hồ sơ lên cơ quan quản lý Mỹ để mở một quỹ tương tự.",
            "Theo lịch, mỗi tháng khoảng 1% tổng số HYPE của đội ngũ được mở khoá và có thể bị bán.",
          ],
          note: "CoinGecko (4/12/2026) · không phải dự đoán giá",
        },
        en: {
          big: "$61.6",
          count: { to: 61.58, dec: 1, pre: "$" },
          head: "HYPE's price swings hard.",
          line: "On 4 Dec 2026, one HYPE cost about $61.6; all HYPE in circulation was worth about $14.6 billion.",
          pts: [
            "Since May 2026, US funds that buy HYPE exist, such as Bitwise's BHYP.",
            "On 4 Dec 2026, Fidelity filed with the US regulator to launch a similar fund.",
            "On schedule, about 1% of all HYPE, held by the team, unlocks each month and may be sold.",
          ],
          note: "CoinGecko (4 Dec 2026) · not a price forecast",
        },
      },
    ],
  },
  {
    vi: "Tóm lại",
    en: "In one line",
    screens: [
      {
        scene: "plus",
        tone: M,
        vi: {
          big: "Mặt mạnh",
          head: "Nhanh, rẻ, minh bạch, và thuộc về người dùng.",
          line: "Hyperliquid làm được điều nhiều người nghĩ sàn không giữ tiền hộ khách không làm nổi: nhanh và đông như sàn lớn.",
          pts: [
            "Phí thấp, khớp nhanh, chạy 24/7; không quỹ đầu tư, phần lớn phí quay về mua HYPE.",
            "Ai cũng kiểm tra được mọi lệnh, mọi khoản tiền.",
            "So với Binance: bạn tự giữ tiền, không cần giấy tờ, phí ngang ngửa.",
          ],
        },
        en: {
          big: "Strengths",
          head: "Fast, cheap, transparent, and owned by its users.",
          line: "Hyperliquid did what many thought an exchange without custody couldn't: be as fast and busy as the big ones.",
          pts: [
            "Low fees, fast, open 24/7; no venture funds, most fees go back into HYPE.",
            "Anyone can check every bet and every dollar.",
            "Versus Binance: you keep your money, no ID papers, similar fees.",
          ],
        },
      },
      {
        scene: "minus",
        tone: R,
        vi: {
          big: "Mặt yếu",
          head: "Dễ mất tiền, và quyền lực còn tập trung.",
          line: "Sản phẩm chính là cược bằng tiền vay. Người mới thường mất tiền nhanh hơn họ nghĩ.",
          pts: [
            "Vay càng nhiều, giá chỉ cần đi ngược một chút là hết tiền cọc.",
            "Chỉ 27 máy ghi sổ, phía Foundation giữ khoảng một nửa phiếu, và họ từng sửa giá.",
            "Nhỏ hơn Binance nhiều, và khi sập thì không có công ty nào đứng ra đền.",
          ],
        },
        en: {
          big: "Weaknesses",
          head: "Easy to lose money, and power is still concentrated.",
          line: "The main product is betting with borrowed money. Newcomers usually lose faster than they expect.",
          pts: [
            "The more you borrow, the smaller the move that wipes out your deposit.",
            "Only 27 record-keepers, the Foundation holds about half the vote, and they once reset a price.",
            "Much smaller than Binance, and in a crash no company steps in to pay.",
          ],
        },
      },
      {
        scene: "summit",
        tone: P,
        vi: {
          big: "Một câu",
          head: "Sàn cược bằng tiền vay lớn nhất không cần ai giữ tiền hộ.",
          line: "Nhanh và minh bạch hiếm có. Nhưng nhớ: sợi dây càng ngắn, vực càng gần.",
          pts: [
            "Nó là gì: nơi cược giá lên xuống, có vay thêm, ghi trên sổ chung.",
            "Dùng đúng: vay ít, đặt lệnh cắt lỗ, chỉ vào đúng địa chỉ trang.",
            "Cẩn thận: giá đi ngược, trang giả, và quyền lực còn nằm ở vài máy lớn.",
          ],
        },
        en: {
          big: "One line",
          head: "The biggest borrowed-money betting exchange where nobody holds your money.",
          line: "Unusually fast and transparent. But remember: the shorter the rope, the closer the cliff.",
          pts: [
            "What it is: a place to bet on prices with borrowed money, recorded in a shared ledger.",
            "Use it right: borrow little, set a stop-loss, use only the real address.",
            "Watch out: moves against you, fake sites, and power held by a few large machines.",
          ],
        },
      },
    ],
  },
];

export const ui = {
  vi: {
    menu: "Mục lục",
    close: "Đóng",
    cover: "Bìa",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote: "Số liệu tra cứu ngày 9/12/2026. Số thay đổi hằng ngày (giá, khối lượng) luôn kèm mốc thời gian.",
    accessed: "truy cập",
    disclaimerTitle: "Lưu ý",
    disclaimer:
      "Nội dung giáo dục, không phải lời khuyên đầu tư. Giao dịch có đòn bẩy có thể làm bạn mất toàn bộ tiền cọc rất nhanh. Hãy tìm hiểu kỹ và chỉ dùng số tiền bạn chấp nhận mất.",
    credits: "Biểu tượng Hyperliquid vẽ lại theo nhận diện thương hiệu của Hyperliquid, chỉ dùng để minh hoạ. Hình minh hoạ vẽ riêng cho trang này.",
    backToTop: "Về đầu trang",
    reduced: "Đã tắt chuyển động theo cài đặt của bạn.",
    trail: "Hành trình",
    rope: { lev: "Vay", gap: "Vực cách", gone: "Mất hết" },
  },
  en: {
    menu: "Contents",
    close: "Close",
    cover: "Cover",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Figures checked on 9 Dec 2026. Numbers that change daily (price, volume) always carry a date.",
    accessed: "accessed",
    disclaimerTitle: "Note",
    disclaimer:
      "Educational content, not investment advice. Trading with leverage can wipe out your whole deposit very quickly. Do your own research and only use money you can afford to lose.",
    credits: "Hyperliquid mark redrawn from Hyperliquid's brand identity, for illustration only. Illustrations drawn for this page.",
    backToTop: "Back to top",
    reduced: "Motion is off, following your settings.",
    trail: "Journey",
    rope: { lev: "Borrow", gap: "Cliff at", gone: "Wiped out" },
  },
};
