/**
 * SUI — "Giọt nước" (The Water Network).
 * Metaphor kept throughout: Sui (水) means water. Every amount of money is a drop with its owner's name on it.
 * Old networks push every drop through one pipe; Sui lets drops that belong to different people flow in
 * their own streams at the same time. Things many people share (an exchange counter) are a common pool
 * where drops still queue. A network stall is water that stops flowing; the Cetus case is a pool that was frozen.
 */
export type SceneKey =
  | "name" | "origin" | "uses"
  | "pipe" | "streams" | "pool"
  | "withdraw" | "login" | "arrive"
  | "fee" | "sponsor" | "mistakes"
  | "keepers" | "reservoir" | "freeze"
  | "spring" | "peak" | "dollar"
  | "stall" | "level" | "dam"
  | "tank" | "jobs" | "price"
  | "plus" | "minus" | "sea";

export type Tone = "mist" | "sky" | "ice" | "risk" | "safe";
export type Count = { to: number; dec?: number; pre?: string; suf?: string };

export type Text = {
  big: string;
  count?: Count;
  head: string;
  line: string;
  pts: [string, string, string];
  tag?: string; // "Name on the wallet: …"
  note?: string; // date / source line
};
export type Screen = { scene: SceneKey; tone: Tone; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; screens: Screen[] };

export const cover = {
  vi: {
    kicker: "SUI · 水 · cho người mới",
    head: "Mạng chuyển tiền mà mỗi khoản tiền chảy theo dòng riêng của nó.",
    line: "Do những người rời dự án tiền của Facebook dựng nên. Nhanh, rẻ, dễ dùng, nhưng từng ngừng chảy và từng đóng băng tiền. Cuộn xuống, khoảng 8 phút.",
    cta: "Cuộn xuống",
    why: "Vì sao nên quan tâm: SUI có mặt trên hầu hết các sàn lớn và đã có quỹ ETF ở Mỹ.",
  },
  en: {
    kicker: "SUI · 水 · for beginners",
    head: "A money network where every amount flows in its own stream.",
    line: "Built by people who left Facebook's money project. Fast, cheap and easy to use, but it has stopped flowing before and has frozen money. Scroll down, about 8 minutes.",
    cta: "Scroll down",
    why: "Why it matters: SUI is listed on most big exchanges and has ETFs in the US.",
  },
};

const MI = "mist" as const;
const SK = "sky" as const;
const IC = "ice" as const;
const RK = "risk" as const;
const SF = "safe" as const;

export const chapters: Chapter[] = [
  /* 1 ─────────────────────────────── */
  {
    vi: "Sui là gì",
    en: "What Sui is",
    screens: [
      {
        scene: "name",
        tone: MI,
        vi: {
          big: "水 = nước",
          head: "Sui là một mạng máy tính để giữ và chuyển tiền.",
          line: "Chữ \"sui\" (水) trong tiếng Nhật nghĩa là nước, nên logo là một giọt nước. Đồng tiền của mạng cũng tên là SUI.",
          pts: [
            "Mạng Sui: hơn 100 máy tính khắp thế giới cùng giữ một cuốn sổ ghi ai có bao nhiêu tiền.",
            "Đồng SUI: dùng để trả phí, khoá lại để giữ mạng an toàn, và bỏ phiếu.",
            "Chạy chính thức từ ngày 3/5/2023.",
          ],
          tag: "Trên sàn và ví, tên là: SUI · mạng Sui",
        },
        en: {
          big: "水 = water",
          head: "Sui is a computer network for holding and sending money.",
          line: "\"Sui\" (水) means water in Japanese, so its logo is a drop of water. The network's own coin is also called SUI.",
          pts: [
            "The Sui network: more than 100 computers around the world keep one shared ledger of who owns what.",
            "The SUI coin: pays fees, is locked up to keep the network safe, and is used to vote.",
            "Live since 3 May 2023.",
          ],
          tag: "On exchanges and wallets: SUI · Sui network",
        },
      },
      {
        scene: "origin",
        tone: SK,
        vi: {
          big: "5 người",
          count: { to: 5, suf: " người" },
          head: "Do năm người rời dự án tiền của Facebook lập ra.",
          line: "Năm 2019 Facebook định ra đồng tiền riêng tên Libra, sau đổi thành Diem. Bị giới quản lý phản đối, dự án dừng đầu năm 2022.",
          pts: [
            "Năm nhà sáng lập công ty Mysten Labs đều từng làm Diem và ví Novi của Facebook.",
            "Họ mang theo ngôn ngữ lập trình Move, vốn viết riêng cho việc giữ tiền an toàn.",
            "Tháng 9/2022 họ gọi được 300 triệu USD; quỹ của sàn FTX và a16z dẫn đầu.",
          ],
          tag: "Công ty viết mã: Mysten Labs",
        },
        en: {
          big: "5 people",
          count: { to: 5, suf: " people" },
          head: "Started by five people who left Facebook's money project.",
          line: "In 2019 Facebook planned its own currency, Libra, later renamed Diem. Regulators pushed back and it shut down in early 2022.",
          pts: [
            "All five founders of the company Mysten Labs worked on Diem and Facebook's Novi wallet.",
            "They brought the Move programming language, written specifically to keep money safe.",
            "In Sep 2022 they raised $300 million, led by the FTX exchange's fund and a16z.",
          ],
          tag: "Company that wrote the code: Mysten Labs",
        },
      },
      {
        scene: "uses",
        tone: MI,
        vi: {
          big: "$111 tỷ",
          count: { to: 111, pre: "$", suf: " tỷ" },
          head: "Người ta dùng Sui để gửi đô la số, đổi coin và chơi game.",
          line: "Phần lớn tiền chảy trên Sui là đô la số: các đồng coin luôn giữ giá khoảng 1 USD.",
          pts: [
            "Riêng tháng 1/2026, hơn 111 tỷ USD đô la số được chuyển trên Sui.",
            "Đô la số trên Sui: khoảng 639 triệu USD (2/12/2026), phần lớn là USDC.",
            "Ngoài ra: đổi coin, cho vay, vé sự kiện, vật phẩm trong game.",
          ],
          note: "Nguồn: crypto.news, DefiLlama · 12/2026",
        },
        en: {
          big: "$111B",
          count: { to: 111, pre: "$", suf: "B" },
          head: "People use Sui to send digital dollars, swap coins and play games.",
          line: "Most of the money flowing on Sui is digital dollars: coins that stay at about $1.",
          pts: [
            "In January 2026 alone, more than $111 billion in digital dollars moved on Sui.",
            "Digital dollars sitting on Sui: about $639 million (2 Dec 2026), mostly USDC.",
            "Also: swapping coins, lending, event tickets and in-game items.",
          ],
          note: "Sources: crypto.news, DefiLlama · Dec 2026",
        },
      },
    ],
  },

  /* 2 ─────────────────────────────── */
  {
    vi: "Vì sao nhanh",
    en: "Why it's fast",
    screens: [
      {
        scene: "pipe",
        tone: MI,
        vi: {
          big: "1 ống",
          head: "Ở nhiều mạng cũ, mọi giao dịch xếp chung một hàng.",
          line: "Giao dịch nào cũng phải chờ tới lượt trong một cuốn sổ chung, kể cả khi chúng chẳng liên quan gì tới nhau.",
          pts: [
            "Vy gửi tiền cho Phong, Lan mua vé xem nhạc: hai việc khác hẳn nhau vẫn phải chờ nhau.",
            "Càng đông người, hàng càng dài.",
            "Ai trả phí cao hơn thì được đi trước, nên lúc đông phí tăng vọt.",
          ],
        },
        en: {
          big: "1 pipe",
          head: "On many older networks, every transaction joins one queue.",
          line: "Each one waits its turn in a single shared ledger, even when they have nothing to do with each other.",
          pts: [
            "Vy pays Phong, Lan buys a concert ticket: two unrelated things still wait for each other.",
            "The more people, the longer the queue.",
            "Whoever pays a higher fee goes first, so fees jump when it's busy.",
          ],
        },
      },
      {
        scene: "streams",
        tone: SK,
        vi: {
          big: "0,4 giây",
          count: { to: 0.4, dec: 1, suf: " giây" },
          head: "Sui ghi mỗi khoản tiền thành một món đồ có chủ riêng.",
          line: "Món đồ của riêng bạn thì chỉ bạn đụng tới, nên mạng xử lý ngay, không phải chờ ai.",
          pts: [
            "Mỗi món đồ có mã số riêng và ghi rõ ai là chủ.",
            "Tiền của Vy và vé của Lan là hai món khác nhau, nên chảy song song cùng lúc.",
            "Nhờ vậy một giao dịch thường chốt hẳn trong khoảng 0,4 giây.",
          ],
          tag: "Tên gọi: object (món đồ)",
        },
        en: {
          big: "0.4 seconds",
          count: { to: 0.4, dec: 1, suf: " seconds" },
          head: "Sui records each amount of money as an item with its own owner.",
          line: "Only you can touch an item that is yours alone, so the network handles it straight away without waiting for anyone.",
          pts: [
            "Every item has its own ID number and says clearly who owns it.",
            "Vy's money and Lan's ticket are different items, so they flow side by side at once.",
            "That is why a transaction is usually final in about 0.4 seconds.",
          ],
          tag: "Name: object",
        },
      },
      {
        scene: "pool",
        tone: MI,
        vi: {
          big: "Hồ chung",
          head: "Thứ nhiều người cùng dùng thì vẫn phải xếp hàng.",
          line: "Một quầy đổi coin là hồ nước chung. Các giao dịch chạm vào nó phải xếp thứ tự, các dòng khác vẫn chảy bình thường.",
          pts: [
            "Đồ riêng: tiền trong ví, vé, vật phẩm game. Chảy song song.",
            "Đồ chung: quầy đổi coin, quỹ cho vay. Phải xếp hàng.",
            "Một hồ chung bị đông thì chỉ giao dịch vào hồ đó phải chờ.",
          ],
          tag: "Tên gọi: shared object (đồ dùng chung)",
        },
        en: {
          big: "Shared pool",
          head: "Things many people use together still need a queue.",
          line: "A coin-swap counter is a shared pool. Transactions that touch it line up; every other stream keeps flowing.",
          pts: [
            "Your own things: money in a wallet, tickets, game items. They flow in parallel.",
            "Shared things: swap counters, lending funds. They queue.",
            "If one shared pool gets crowded, only transactions into that pool wait.",
          ],
          tag: "Name: shared object",
        },
      },
    ],
  },

  /* 3 ─────────────────────────────── */
  {
    vi: "Dùng thử một lần",
    en: "Try it once",
    screens: [
      {
        scene: "withdraw",
        tone: SK,
        vi: {
          big: "0x…",
          head: "Vy rút SUI từ sàn về ví của mình.",
          line: "Đây là bước dễ sai nhất: chọn đúng mạng và dán đúng địa chỉ ví.",
          pts: [
            "Trên sàn, chọn rút SUI và chọn mạng tên \"Sui\".",
            "Địa chỉ ví Sui bắt đầu bằng 0x, dài 66 ký tự.",
            "Dò lại 4 ký tự đầu và 4 ký tự cuối trước khi bấm gửi.",
          ],
          tag: "Trên sàn, tên mạng là: Sui (SUI)",
        },
        en: {
          big: "0x…",
          head: "Vy withdraws SUI from an exchange to her own wallet.",
          line: "This is the easiest step to get wrong: pick the right network and paste the right address.",
          pts: [
            "On the exchange, choose to withdraw SUI and pick the network called \"Sui\".",
            "A Sui wallet address starts with 0x and is 66 characters long.",
            "Check the first 4 and last 4 characters before you press send.",
          ],
          tag: "Network name on exchanges: Sui (SUI)",
        },
      },
      {
        scene: "login",
        tone: MI,
        vi: {
          big: "Email",
          head: "Có ví chỉ bằng tài khoản email quen thuộc.",
          line: "Nhiều ứng dụng trên Sui cho đăng nhập bằng Google, Apple, Twitch… và tự tạo ví cho bạn.",
          pts: [
            "Không phải chép 12 hay 24 từ khoá bí mật ngay từ đầu.",
            "Ví vẫn là của bạn: công ty email không giữ tiền và không thấy ví của bạn.",
            "Mất tài khoản email là mất đường vào ví, nên hãy bật xác thực 2 lớp cho email.",
          ],
          tag: "Tên gọi: zkLogin",
        },
        en: {
          big: "Email",
          head: "Get a wallet with just the email account you already have.",
          line: "Many Sui apps let you sign in with Google, Apple, Twitch and others, then create a wallet for you.",
          pts: [
            "No need to copy down 12 or 24 secret words on day one.",
            "The wallet is still yours: the email company doesn't hold your money or see your wallet.",
            "Lose the email account and you lose the way into the wallet, so turn on two-step login.",
          ],
          tag: "Name: zkLogin",
        },
      },
      {
        scene: "arrive",
        tone: SK,
        vi: {
          big: "Đã tới",
          head: "Phong nhận tiền gần như ngay lập tức.",
          line: "Giao dịch đã chốt là không đảo ngược được. Gửi nhầm địa chỉ thì không ai lấy lại giúp.",
          pts: [
            "Tra lại giao dịch trên trang xem sổ công khai, như SuiVision hay Suiscan.",
            "Không ai, kể cả Mysten Labs, có thể \"huỷ\" giao dịch giúp bạn.",
            "Kẻ lừa hay giả làm \"bộ phận hỗ trợ\" để xin từ khoá bí mật: đừng bao giờ đưa.",
          ],
        },
        en: {
          big: "Arrived",
          head: "Phong gets the money almost instantly.",
          line: "Once a transaction is final it can't be reversed. Send to the wrong address and nobody can get it back.",
          pts: [
            "Look the transaction up on a public ledger viewer such as SuiVision or Suiscan.",
            "Nobody, not even Mysten Labs, can \"cancel\" it for you.",
            "Scammers pose as \"support\" to ask for your secret words: never give them.",
          ],
        },
      },
    ],
  },

  /* 4 ─────────────────────────────── */
  {
    vi: "Phí và lỗi hay gặp",
    en: "Fees and common mistakes",
    screens: [
      {
        scene: "fee",
        tone: MI,
        vi: {
          big: "< 1 xu",
          head: "Một lần gửi thường tốn chưa tới 1 xu Mỹ.",
          line: "Phí trả bằng SUI. Tháng 4/2026, mạng hạ mức phí cơ bản xuống khoảng 5 lần.",
          pts: [
            "Phí gồm hai phần: tiền để máy chạy và tiền để cất dữ liệu.",
            "Xoá dữ liệu không còn dùng thì được trả lại phần lớn tiền cất.",
            "Các máy ghi sổ chốt một mức giá chung cho cả ngày, nên phí ít nhảy lung tung.",
          ],
          tag: "Trên ví, tên là: Gas fee",
          note: "1 xu = 0,01 USD · 2026",
        },
        en: {
          big: "< 1¢",
          head: "One transfer usually costs less than one US cent.",
          line: "Fees are paid in SUI. In April 2026 the network cut its base fee about fivefold.",
          pts: [
            "A fee has two parts: paying the machines to run and paying to store data.",
            "Delete data you no longer need and most of the storage part comes back.",
            "The ledger machines agree one price for the whole day, so fees don't jump around much.",
          ],
          tag: "In the wallet: Gas fee",
          note: "1¢ = $0.01 · 2026",
        },
      },
      {
        scene: "sponsor",
        tone: SK,
        vi: {
          big: "0đ",
          head: "Ứng dụng có thể trả phí hộ bạn.",
          line: "Người mới không cần mua SUI trước mới dùng được app. Từ tháng 5/2026, gửi một số đồng đô la số còn được miễn phí.",
          pts: [
            "Ứng dụng tự đứng ra trả phí, bạn chỉ việc bấm.",
            "Từ 20/5/2026 (bản Sui v1.72): chuyển các đồng đô la số được hỗ trợ không mất phí.",
            "Việc khác, như đổi coin, vẫn cần một ít SUI.",
          ],
          tag: "Tên gọi: Sponsored transaction",
        },
        en: {
          big: "$0",
          head: "Apps can pay the fee for you.",
          line: "Newcomers don't have to buy SUI before using an app. Since May 2026, sending some digital dollars is free too.",
          pts: [
            "The app pays the fee itself; you just tap.",
            "Since 20 May 2026 (Sui v1.72): transfers of supported digital dollars cost nothing.",
            "Other things, like swapping coins, still need a little SUI.",
          ],
          tag: "Name: Sponsored transaction",
        },
      },
      {
        scene: "mistakes",
        tone: RK,
        vi: {
          big: "3 lỗi",
          count: { to: 3, suf: " lỗi" },
          head: "Ba lỗi người mới hay gặp với SUI.",
          line: "Tiền đã đi là không đòi lại được, nên dừng một nhịp trước khi bấm.",
          pts: [
            "Chọn nhầm mạng khi rút: gửi SUI qua mạng khác thì ví Sui không nhận được.",
            "Nhầm Sui với Aptos: hai mạng cùng gốc Facebook nhưng là hai mạng khác nhau.",
            "Bấm \"ký\" trên trang lạ: kẻ gian có thể rút sạch ví.",
          ],
        },
        en: {
          big: "3 mistakes",
          count: { to: 3, suf: " mistakes" },
          head: "Three mistakes newcomers often make with SUI.",
          line: "Money that has gone can't be recalled, so pause for a moment before you tap.",
          pts: [
            "Picking the wrong network when withdrawing: SUI sent on another network won't reach a Sui wallet.",
            "Mixing up Sui and Aptos: both come from Facebook's project, but they are separate networks.",
            "Tapping \"sign\" on an unknown site: scammers can drain the whole wallet.",
          ],
        },
      },
    ],
  },

  /* 5 ─────────────────────────────── */
  {
    vi: "Ai giữ mạng, ai quyết",
    en: "Who runs it, who decides",
    screens: [
      {
        scene: "keepers",
        tone: MI,
        vi: {
          big: "129 máy",
          count: { to: 129, suf: " máy" },
          head: "Khoảng 129 máy ghi sổ cùng giữ mạng Sui.",
          line: "Người giữ SUI khoá đồng của mình vào một máy để ủng hộ nó. Máy được khoá càng nhiều SUI, tiếng nói càng lớn.",
          pts: [
            "Khoảng 7,2 tỷ SUI đang được khoá vào các máy này, kể cả SUI chưa lưu hành của Quỹ Sui.",
            "Người khoá SUI nhận thưởng khoảng 1,4% mỗi năm.",
            "Cứ khoảng 24 giờ, danh sách máy và mức phí được chốt lại một lần.",
          ],
          tag: "Tên gọi: validator · staking",
          note: "Số liệu 6/2026",
        },
        en: {
          big: "129 machines",
          count: { to: 129, suf: " machines" },
          head: "About 129 ledger machines keep the Sui network running.",
          line: "SUI holders lock their coins to a machine to back it. The more SUI locked to a machine, the louder its voice.",
          pts: [
            "About 7.2 billion SUI is locked to these machines, including the Sui Foundation's uncirculated SUI.",
            "People who lock SUI earn about 1.4% a year.",
            "Roughly every 24 hours, the list of machines and the fee level are set again.",
          ],
          tag: "Name: validator · staking",
          note: "Figures from Jun 2026",
        },
      },
      {
        scene: "reservoir",
        tone: SK,
        vi: {
          big: "50%",
          count: { to: 50, suf: "%" },
          head: "Một nửa số SUI nằm trong hồ chứa của Quỹ Sui.",
          line: "Mysten Labs viết phần lớn mã. Quỹ Sui (Sui Foundation) quản lý khoản SUI lớn nhất để nuôi các dự án trên mạng.",
          pts: [
            "50% tổng số SUI dành cho \"quỹ cộng đồng\", do Quỹ Sui quản lý.",
            "Người đóng góp sớm 20%, nhà đầu tư 14%, Mysten Labs 10%, bán cho cộng đồng 6%.",
            "Quyền lực tập trung ở vài tổ chức: đây là điểm Sui hay bị phê bình.",
          ],
        },
        en: {
          big: "50%",
          count: { to: 50, suf: "%" },
          head: "Half of all SUI sits in the Sui Foundation's reservoir.",
          line: "Mysten Labs writes most of the code. The Sui Foundation manages the biggest pile of SUI to fund projects on the network.",
          pts: [
            "50% of all SUI is a \"community reserve\" run by the Sui Foundation.",
            "Early contributors 20%, investors 14%, Mysten Labs 10%, community sale 6%.",
            "Power is concentrated in a few organisations: a common criticism of Sui.",
          ],
        },
      },
      {
        scene: "freeze",
        tone: IC,
        vi: {
          big: "$162 triệu",
          count: { to: 162, pre: "$", suf: " triệu" },
          head: "Năm 2025, các máy ghi sổ đã đóng băng tiền của kẻ trộm.",
          line: "Sàn đổi coin Cetus trên Sui bị trộm khoảng 223 triệu USD. Đa số máy ghi sổ đồng ý chặn ví kẻ trộm, giữ lại 162 triệu.",
          pts: [
            "22/5/2025: kẻ gian lợi dụng một lỗi trong mã của sàn Cetus.",
            "Cộng đồng bỏ phiếu, 90% đồng ý chuyển số tiền bị chặn về để đền cho người bị hại.",
            "Tranh cãi: nếu chặn được tiền kẻ trộm, liệu có chặn được tiền của người khác?",
          ],
          note: "Nguồn: The Block, Cointelegraph · 5/2025",
        },
        en: {
          big: "$162M",
          count: { to: 162, pre: "$", suf: "M" },
          head: "In 2025 the ledger machines froze a thief's money.",
          line: "Cetus, a coin-swap exchange on Sui, lost about $223 million. Most ledger machines agreed to block the thief's wallets and held back $162 million.",
          pts: [
            "22 May 2025: an attacker exploited a bug in Cetus's code.",
            "The community voted, and 90% approved moving the blocked money to repay the victims.",
            "The debate: if they can block a thief's money, could they block anyone's?",
          ],
          note: "Sources: The Block, Cointelegraph · May 2025",
        },
      },
    ],
  },

  /* 6 ─────────────────────────────── */
  {
    vi: "Lịch sử chính",
    en: "Key history",
    screens: [
      {
        scene: "spring",
        tone: MI,
        vi: {
          big: "2019 → 2023",
          head: "Từ đồng Libra của Facebook đến mạng Sui.",
          line: "Ý tưởng bắt nguồn từ Facebook, nhưng Sui là dự án độc lập: Facebook không sở hữu, không điều hành.",
          pts: [
            "2019: Facebook công bố Libra, sau đổi tên thành Diem.",
            "2021–2022: nhóm kỹ sư lập Mysten Labs; Diem dừng hẳn đầu năm 2022.",
            "3/5/2023: Sui chạy chính thức, lúc đầu chỉ khoảng 5% số SUI được lưu hành.",
          ],
        },
        en: {
          big: "2019 → 2023",
          head: "From Facebook's Libra to the Sui network.",
          line: "The idea came out of Facebook, but Sui is independent: Facebook doesn't own or run it.",
          pts: [
            "2019: Facebook announces Libra, later renamed Diem.",
            "2021–2022: the engineers start Mysten Labs; Diem shuts down in early 2022.",
            "3 May 2023: Sui goes live, with only about 5% of SUI in circulation at first.",
          ],
        },
      },
      {
        scene: "peak",
        tone: SK,
        vi: {
          big: "$5,35",
          count: { to: 5.35, dec: 2, pre: "$" },
          head: "Đầu năm 2025, giá SUI lập đỉnh.",
          line: "Ngày 6/1/2025, SUI chạm 5,35 USD. Tiền gửi vào các ứng dụng trên Sui khi đó vượt 2 tỷ USD.",
          pts: [
            "Tổng giá trị SUI lúc đỉnh khoảng 15 tỷ USD, đứng thứ 12 trong các đồng coin.",
            "Tháng 3/2025: quỹ Canary nộp hồ sơ xin mở quỹ ETF theo giá SUI ở Mỹ.",
            "Tháng 10/2025: tiền gửi trong ứng dụng lập kỷ lục khoảng 2,6 tỷ USD.",
          ],
          note: "Biểu đồ chỉ nối các mốc giá có nguồn",
        },
        en: {
          big: "$5.35",
          count: { to: 5.35, dec: 2, pre: "$" },
          head: "In early 2025 the SUI price hit its record.",
          line: "On 6 Jan 2025 SUI touched $5.35. Money deposited in Sui apps had passed $2 billion.",
          pts: [
            "At the peak SUI was worth about $15 billion in total, 12th among all coins.",
            "Mar 2025: Canary filed to open a US ETF that tracks the SUI price.",
            "Oct 2025: money deposited in apps hit a record of about $2.6 billion.",
          ],
          note: "Chart only joins sourced price points",
        },
      },
      {
        scene: "dollar",
        tone: MI,
        vi: {
          big: "2026",
          head: "Năm 2026: đô la số riêng và quỹ ETF ở Mỹ.",
          line: "Sui tập trung vào chuyển đô la số: ra đồng của riêng mình, rồi bỏ phí khi chuyển.",
          pts: [
            "18/2/2026: hai quỹ ETF SUI giao ngay đầu tiên lên sàn Mỹ (Canary, Grayscale).",
            "4/3/2026: ra mắt USDsui, đô la số riêng của Sui do Bridge (công ty con của Stripe) phát hành.",
            "5/2026: miễn phí chuyển các đồng đô la số được hỗ trợ.",
          ],
        },
        en: {
          big: "2026",
          head: "2026: its own digital dollar and US ETFs.",
          line: "Sui is focusing on moving digital dollars: launching its own, then dropping the fee to send them.",
          pts: [
            "18 Feb 2026: the first two spot SUI ETFs list in the US (Canary, Grayscale).",
            "4 Mar 2026: USDsui launches, Sui's own digital dollar issued by Bridge, a Stripe company.",
            "May 2026: sending supported digital dollars becomes free.",
          ],
        },
      },
    ],
  },

  /* 7 ─────────────────────────────── */
  {
    vi: "Rủi ro",
    en: "Risks",
    screens: [
      {
        scene: "stall",
        tone: IC,
        vi: {
          big: "2 lần",
          count: { to: 2, suf: " lần" },
          head: "Dòng nước từng ngừng chảy hai lần.",
          line: "Khi mạng ngừng, tiền không mất nhưng không ai gửi hay rút được, kể cả lúc giá đang chạy.",
          pts: [
            "21/11/2024: ngừng khoảng 2 giờ vì lỗi ở phần sắp xếp giao dịch.",
            "14/1/2026: ngừng khoảng 6 giờ; các máy không thống nhất được kết quả nên tự dừng cho an toàn.",
            "Trong lần ngừng thứ hai, giá SUI giảm hơn 6%.",
          ],
        },
        en: {
          big: "Twice",
          head: "The water has stopped flowing twice.",
          line: "When the network stops, money isn't lost, but nobody can send or withdraw, even while prices move.",
          pts: [
            "21 Nov 2024: about 2 hours down, caused by a bug in how transactions were scheduled.",
            "14 Jan 2026: about 6 hours down; the machines couldn't agree on a result, so it halted for safety.",
            "During the second stop, the SUI price fell more than 6%.",
          ],
        },
      },
      {
        scene: "level",
        tone: RK,
        vi: {
          big: "−87%",
          count: { to: -87, suf: "%" },
          head: "Mực nước đã rút rất sâu so với đỉnh.",
          line: "Giá SUI từ 5,35 USD (1/2025) xuống còn khoảng 0,66 USD (2/12/2026).",
          pts: [
            "Tiền gửi trong ứng dụng từ đỉnh 2,6 tỷ còn khoảng 408 triệu USD (12/2026).",
            "SUI vẫn được mở khoá dần ra thị trường hằng tháng, kéo dài tới khoảng năm 2030.",
            "Một số ứng dụng đã rời đi, như ví Suiet đóng cửa (11/2026).",
          ],
          note: "Nguồn: CoinGecko, DefiLlama · chỉ nối các mốc có nguồn",
        },
        en: {
          big: "−87%",
          count: { to: -87, suf: "%" },
          head: "The water level has fallen far below its peak.",
          line: "SUI went from $5.35 (Jan 2025) to about $0.66 (2 Dec 2026).",
          pts: [
            "Money deposited in apps fell from a $2.6 billion peak to about $408 million (Dec 2026).",
            "SUI keeps being unlocked into the market every month, until around 2030.",
            "Some apps have left, such as the Suiet wallet shutting down (Nov 2026).",
          ],
          note: "Sources: CoinGecko, DefiLlama · sourced points only",
        },
      },
      {
        scene: "dam",
        tone: IC,
        vi: {
          big: "~59%",
          count: { to: 59, pre: "~", suf: "%" },
          head: "Phần lớn SUI vẫn nằm sau con đập.",
          line: "Khoảng 59% số SUI chưa lưu hành, phần lớn do Quỹ Sui và Mysten Labs quản lý. Mỗi lần mở đập là thêm SUI ra thị trường.",
          pts: [
            "Khoảng 4,14 tỷ trên tối đa 10 tỷ SUI đang lưu hành (11/2026).",
            "Ứng dụng trên Sui có thể có lỗi mã như vụ Cetus, dù mạng vẫn chạy tốt.",
            "Đăng nhập bằng email tiện nhưng gắn chặt với tài khoản email của bạn.",
          ],
        },
        en: {
          big: "~59%",
          count: { to: 59, pre: "~", suf: "%" },
          head: "Most SUI is still behind the dam.",
          line: "About 59% of SUI is not yet circulating, much of it managed by the Sui Foundation and Mysten Labs. Each opening releases more SUI.",
          pts: [
            "About 4.14 billion of a maximum 10 billion SUI is circulating (Nov 2026).",
            "Apps on Sui can have code bugs, like Cetus, even when the network itself is fine.",
            "Email sign-in is convenient but tied closely to your email account.",
          ],
        },
      },
    ],
  },

  /* 8 ─────────────────────────────── */
  {
    vi: "Đồng SUI",
    en: "The SUI coin",
    screens: [
      {
        scene: "tank",
        tone: MI,
        vi: {
          big: "10 tỷ",
          count: { to: 10, suf: " tỷ" },
          head: "Chỉ có tối đa 10 tỷ đồng SUI.",
          line: "Không ai in thêm được. Khoảng 4,14 tỷ đang lưu hành, phần còn lại được mở khoá dần.",
          pts: [
            "Lúc ra mắt (5/2023) chỉ khoảng 5% số SUI lưu hành.",
            "Tới 11/2026: khoảng 41%.",
            "Theo KuCoin, phần lớn SUI của nhóm sáng lập và quỹ đầu tư đã mở khoá xong từ 5/2026.",
          ],
          note: "Nguồn: sui.io, DefiLlama · 11/2026",
        },
        en: {
          big: "10 billion",
          count: { to: 10, suf: " billion" },
          head: "There will only ever be 10 billion SUI.",
          line: "Nobody can print more. About 4.14 billion is circulating; the rest is released over time.",
          pts: [
            "At launch (May 2023) only about 5% of SUI circulated.",
            "By Nov 2026: about 41%.",
            "According to KuCoin, most founder and investor SUI had finished unlocking by May 2026.",
          ],
          note: "Sources: sui.io, DefiLlama · Nov 2026",
        },
      },
      {
        scene: "jobs",
        tone: SK,
        vi: {
          big: "3 việc",
          count: { to: 3, suf: " việc" },
          head: "Đồng SUI làm ba việc trên mạng.",
          line: "Giá trị của SUI gắn với việc mạng có được nhiều người dùng hay không.",
          pts: [
            "Trả phí giao dịch.",
            "Khoá vào máy ghi sổ để giữ mạng an toàn và nhận thưởng.",
            "Bỏ phiếu cho các thay đổi lớn, như vụ trả lại tiền Cetus.",
          ],
        },
        en: {
          big: "3 jobs",
          count: { to: 3, suf: " jobs" },
          head: "The SUI coin does three jobs on the network.",
          line: "SUI's value is tied to whether many people actually use the network.",
          pts: [
            "Paying transaction fees.",
            "Being locked to ledger machines to keep the network safe and earn rewards.",
            "Voting on big changes, like returning the Cetus money.",
          ],
        },
      },
      {
        scene: "price",
        tone: MI,
        vi: {
          big: "$0,66",
          count: { to: 0.66, dec: 2, pre: "$" },
          head: "Giá SUI và những quỹ đầu tư theo nó.",
          line: "Ngày 2/12/2026, SUI khoảng 0,66 USD; tổng giá trị số SUI đang lưu hành khoảng 2,8 tỷ USD.",
          pts: [
            "Đỉnh 5,35 USD (6/1/2025); đáy 0,36 USD (10/2023).",
            "Mỹ có quỹ ETF theo giá SUI từ 2/2026: Canary SUIS, Grayscale GSUI, 21Shares TSUI.",
            "Quỹ Sui đã mua lại hơn 1,1 triệu SUI bằng tiền lãi từ đô la số (11/2026), nhưng không đốt bỏ.",
          ],
          note: "Không phải lời khuyên mua bán · 12/2026",
        },
        en: {
          big: "$0.66",
          count: { to: 0.66, dec: 2, pre: "$" },
          head: "The SUI price and the funds that track it.",
          line: "On 2 Dec 2026 SUI was about $0.66; all circulating SUI was worth about $2.8 billion.",
          pts: [
            "High $5.35 (6 Jan 2025); low $0.36 (Oct 2023).",
            "The US has had SUI ETFs since Feb 2026: Canary SUIS, Grayscale GSUI, 21Shares TSUI.",
            "The Sui Foundation has bought back over 1.1 million SUI with digital-dollar interest (Nov 2026), but doesn't destroy it.",
          ],
          note: "Not a buy or sell recommendation · Dec 2026",
        },
      },
    ],
  },

  /* 9 ─────────────────────────────── */
  {
    vi: "Tóm lại",
    en: "In short",
    screens: [
      {
        scene: "plus",
        tone: SF,
        vi: {
          big: "Mặt mạnh",
          head: "Nhanh, rẻ và dễ cho người mới.",
          line: "Sui được thiết kế để chuyển tiền giống như dùng một ứng dụng bình thường.",
          pts: [
            "Tiền của mỗi người chảy dòng riêng, giao dịch chốt trong chưa tới 1 giây.",
            "Đăng nhập bằng email, app trả phí hộ, chuyển đô la số được miễn phí.",
            "Đội ngũ từng làm tiền số ở Facebook; có quỹ ETF và đối tác như Stripe.",
          ],
        },
        en: {
          big: "Strengths",
          head: "Fast, cheap and easy for newcomers.",
          line: "Sui is built so that moving money feels like using an ordinary app.",
          pts: [
            "Each person's money flows in its own stream; transactions finish in under a second.",
            "Email sign-in, apps paying fees, free digital-dollar transfers.",
            "A team that built digital money at Facebook; ETFs and partners like Stripe.",
          ],
        },
      },
      {
        scene: "minus",
        tone: RK,
        vi: {
          big: "Mặt yếu",
          head: "Từng ngừng, từng đóng băng tiền, giá giảm sâu.",
          line: "Những điểm này không có nghĩa Sui sẽ thất bại, nhưng người mới cần biết trước.",
          pts: [
            "Hai lần mạng ngừng: khoảng 2 giờ (2024) và 6 giờ (2026).",
            "Vụ Cetus cho thấy các máy ghi sổ có thể cùng nhau chặn tiền.",
            "Giá giảm khoảng 87% từ đỉnh; vẫn còn nhiều SUI chờ mở khoá.",
          ],
        },
        en: {
          big: "Weaknesses",
          head: "It has stopped, it has frozen money, its price fell hard.",
          line: "None of this means Sui will fail, but a newcomer should know it up front.",
          pts: [
            "Two outages: about 2 hours (2024) and 6 hours (2026).",
            "The Cetus case showed the ledger machines can block money together.",
            "The price is about 87% below its peak; lots of SUI is still waiting to unlock.",
          ],
        },
      },
      {
        scene: "sea",
        tone: SK,
        vi: {
          big: "Một câu",
          head: "Sui là mạng tiền chảy nhanh như nước, nhưng nước có lúc đóng băng.",
          line: "Nhớ ba điều dưới đây là đủ để bắt đầu.",
          pts: [
            "Nó là gì: mạng máy tính ghi mỗi khoản tiền thành một món đồ có chủ riêng.",
            "Dùng đúng: chọn mạng Sui, dò địa chỉ 0x, giữ kỹ email và từ khoá bí mật.",
            "Cẩn thận: mạng có thể ngừng, ứng dụng có thể lỗi, giá lên xuống rất mạnh.",
          ],
        },
        en: {
          big: "One line",
          head: "Sui is a money network that flows like water, but water sometimes freezes.",
          line: "Remember these three things and you're ready to start.",
          pts: [
            "What it is: a computer network that records each amount of money as an item with its own owner.",
            "Use it right: pick the Sui network, check the 0x address, guard your email and secret words.",
            "Watch out: the network can stop, apps can have bugs, the price swings hard.",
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
    sourcesNote: "Số liệu tra cứu ngày 9/12/2026. Số thay đổi hằng ngày (giá, tiền gửi) luôn kèm mốc thời gian.",
    accessed: "truy cập",
    disclaimerTitle: "Lưu ý",
    disclaimer:
      "Nội dung giáo dục, không phải lời khuyên đầu tư. Giá SUI có thể lên xuống rất mạnh. Hãy tự tìm hiểu kỹ và chỉ dùng số tiền bạn chấp nhận mất.",
    credits:
      "Biểu tượng giọt nước của Sui vẽ lại theo nhận diện thương hiệu của Sui, chỉ dùng để minh hoạ. Hình minh hoạ vẽ riêng cho trang này. Sui không liên quan và không tài trợ trang này.",
    backToTop: "Về đầu trang",
    reduced: "Đã tắt chuyển động theo cài đặt của bạn.",
    gauge: "Mực nước",
  },
  en: {
    menu: "Contents",
    close: "Close",
    cover: "Cover",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Figures checked on 9 Dec 2026. Numbers that change daily (price, deposits) always carry a date.",
    accessed: "accessed",
    disclaimerTitle: "Note",
    disclaimer:
      "Educational content, not investment advice. The SUI price can swing hard. Do your own research and only use money you can afford to lose.",
    credits:
      "The Sui droplet mark is redrawn from Sui's brand identity, for illustration only. Illustrations drawn for this page. Sui is not affiliated with and does not sponsor this page.",
    backToTop: "Back to top",
    reduced: "Motion is off, following your settings.",
    gauge: "Water level",
  },
};
