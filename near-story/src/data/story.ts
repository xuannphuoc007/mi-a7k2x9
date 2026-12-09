/**
 * NEAR — "Phong bì lương" (The Pay Envelope).
 * Metaphor kept throughout: money is a letter in an envelope. In 2018 the envelope got stuck at bank after bank,
 * so the founders built their own post office: NEAR. Wallet names are addresses written on the envelope (vy.near),
 * the shared ledger is the post office's logbook, every new page is a postmark, NEAR Intents is the counter that
 * forwards letters to 35 other postal networks, and AI assistants are couriers that can pay the postage themselves.
 */
export type SceneKey =
  | "office" | "names" | "three"
  | "payroll" | "peak" | "comeback"
  | "send" | "clock" | "exchange"
  | "fee" | "storage" | "mistakes"
  | "counter" | "growth" | "buyback"
  | "paper" | "agentpay" | "sealed"
  | "keepers" | "vote" | "house"
  | "hack" | "drop" | "lean"
  | "coin" | "plus" | "minus";

export type Tone = "paper" | "kraft" | "mint" | "note" | "risk";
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
    kicker: "NEAR Protocol · cho người mới",
    head: "Đồng coin sinh ra vì không trả được lương.",
    line: "Năm 2018, một nhóm làm AI ở Mỹ không gửi nổi tiền công cho sinh viên ở nước ngoài, nên tự dựng một bưu điện chuyển tiền riêng. Cuộn xuống, khoảng 9 phút.",
    why: "Vì sao nên quan tâm: bưu điện ấy giờ chuyển tiền qua lại giữa 35 mạng, cho cả người lẫn trợ lý AI.",
    cta: "Cuộn xuống",
    stamps: ["TỪ CHỐI · KHÔNG CÓ TÀI KHOẢN", "PHÍ QUÁ CAO"],
    to: "Gửi: sinh viên lập trình",
    toLine: "Ukraine · Trung Quốc · Ba Lan · Nga",
    stuck: "kẹt lại",
    arrived: "tới nơi · qua NEAR",
  },
  en: {
    kicker: "NEAR Protocol · for beginners",
    head: "The coin that was born because payday didn't work.",
    line: "In 2018 a small AI team in the US couldn't get wages to students abroad, so they built their own post office for money. Scroll down, about 9 minutes.",
    why: "Why it matters: that post office now moves money between 35 networks, for people and for AI assistants.",
    cta: "Scroll down",
    stamps: ["REFUSED · NO BANK ACCOUNT", "FEE TOO HIGH"],
    to: "To: student programmers",
    toLine: "Ukraine · China · Poland · Russia",
    stuck: "stuck",
    arrived: "delivered · via NEAR",
  },
};

const PA = "paper" as const;
const KR = "kraft" as const;
const MT = "mint" as const;
const NT = "note" as const;
const RK = "risk" as const;

export const chapters: Chapter[] = [
  /* 1 ─────────────────────────────── */
  {
    vi: "NEAR là gì",
    en: "What NEAR is",
    screens: [
      {
        scene: "office",
        tone: PA,
        vi: {
          big: "NEAR",
          head: "NEAR là một bưu điện chung để giữ và gửi tiền.",
          line: "Không công ty nào giữ riêng. Hàng trăm máy tính trên thế giới cùng giữ một cuốn sổ ghi ai có bao nhiêu tiền.",
          pts: [
            "Mạng NEAR: khoảng 400 máy ghi sổ đang chạy (2026).",
            "Đồng NEAR: dùng trả phí gửi, khoá lại để giữ mạng an toàn, và bỏ phiếu.",
            "Người dùng chuyển được NEAR cho nhau từ ngày 13/10/2020.",
          ],
          tag: "Trên sàn và ví, tên là: NEAR · mạng NEAR Protocol",
        },
        en: {
          big: "NEAR",
          head: "NEAR is a shared post office for holding and sending money.",
          line: "No company owns it. Hundreds of computers around the world keep one logbook of who holds how much.",
          pts: [
            "The NEAR network: about 400 record-keeping computers running (2026).",
            "The NEAR coin: pays the postage, gets locked to keep the network safe, and is used to vote.",
            "NEAR transfers have been open since 13 Oct 2020.",
          ],
          tag: "On exchanges and wallets: NEAR · NEAR Protocol network",
        },
      },
      {
        scene: "names",
        tone: PA,
        vi: {
          big: "vy.near",
          head: "Địa chỉ nhận tiền là một cái tên, không phải dãy mã.",
          line: "Ở nhiều mạng khác, địa chỉ ví là chuỗi ký tự dài rất dễ chép sai. Trên NEAR, Vy có thể đặt tên ví là vy.near.",
          pts: [
            "Ví mới chưa đặt tên có địa chỉ dài 64 ký tự, vẫn nhận tiền bình thường.",
            "Tên chia nhánh được: luong.vy.near là một ví con của Vy.",
            "Khác một chữ là người khác: vy.near và vi.near là hai ví khác nhau.",
          ],
          tag: "Tên gọi: tài khoản .near",
        },
        en: {
          big: "vy.near",
          head: "Your address is a name, not a string of code.",
          line: "On many networks a wallet address is a long string that's easy to copy wrong. On NEAR, Vy can name her wallet vy.near.",
          pts: [
            "A new wallet without a name gets a 64-character address and still receives money.",
            "Names can branch: pay.vy.near is a sub-wallet of Vy's.",
            "One letter off is someone else: vy.near and vi.near are two different wallets.",
          ],
          tag: "Name: .near account",
        },
      },
      {
        scene: "three",
        tone: KR,
        vi: {
          big: "3 thứ",
          head: "Nghe chữ NEAR, có thể là một trong ba thứ.",
          line: "Người mới hay lẫn lộn. Cả ba chung một nhà nhưng làm ba việc khác nhau.",
          pts: [
            "Mạng NEAR: bưu điện, nơi giữ cuốn sổ chung và gửi tiền.",
            "NEAR Intents: quầy chuyển tiền qua lại giữa khoảng 35 mạng khác.",
            "NEAR AI: trợ lý AI chạy kín đáo, có thể tự trả tiền qua quầy trên.",
          ],
        },
        en: {
          big: "3 things",
          head: "When people say NEAR, they may mean one of three things.",
          line: "Beginners mix them up. All three live under one roof but do different jobs.",
          pts: [
            "The NEAR network: the post office that keeps the logbook and sends money.",
            "NEAR Intents: a counter that moves money between about 35 other networks.",
            "NEAR AI: AI assistants that run privately and can pay through that counter.",
          ],
        },
      },
    ],
  },

  /* 2 ─────────────────────────────── */
  {
    vi: "Hành trình của phong bì",
    en: "The envelope's journey",
    screens: [
      {
        scene: "payroll",
        tone: KR,
        vi: {
          big: "2018",
          head: "Một công ty AI không trả nổi tiền công.",
          line: "Nhóm NEAR.ai ở Mỹ thuê sinh viên ở Trung Quốc, Nga, Ukraine, Ba Lan viết mã để dạy máy. Gửi tiền công cho họ lại quá khó.",
          pts: [
            "Nhiều bạn không có tài khoản ngân hàng nhận được tiền từ nước ngoài.",
            "Gửi bằng crypto năm 2018 thì phí quá đắt so với khoản tiền công nhỏ.",
            "Thế là họ rẽ hướng: tự làm một mạng chuyển tiền nhanh và rẻ.",
          ],
          note: "Nguồn: near.org, phỏng vấn Illia Polosukhin",
        },
        en: {
          big: "2018",
          head: "An AI company that couldn't pay its workers.",
          line: "The NEAR.ai team in the US hired students in China, Russia, Ukraine and Poland to write code that taught machines. Paying them was the hard part.",
          pts: [
            "Many of them had no bank account that could receive money from abroad.",
            "Sending crypto in 2018 cost too much compared with small wages.",
            "So they changed course: build a money network that is fast and cheap.",
          ],
          note: "Source: near.org, Illia Polosukhin interviews",
        },
      },
      {
        scene: "peak",
        tone: PA,
        vi: {
          big: "20,44 USD",
          count: { to: 20.44, dec: 2, suf: " USD" },
          head: "Mạng mở cửa năm 2020, giá lên đỉnh năm 2022.",
          line: "Ngày 13/10/2020 người dùng bắt đầu chuyển được NEAR. Cơn sốt crypto sau đó đẩy giá lên mức cao nhất từ trước tới nay.",
          pts: [
            "16/1/2022: đỉnh giá 20,44 USD một đồng.",
            "Cùng năm 2022, dự án gọi thêm 500 triệu USD vốn.",
            "Sau đó giá rơi theo cả thị trường, đáy khoảng 0,86 USD vào 2/2026.",
          ],
        },
        en: {
          big: "$20.44",
          count: { to: 20.44, dec: 2, pre: "$" },
          head: "The network opened in 2020; the price peaked in 2022.",
          line: "On 13 Oct 2020 people could start sending NEAR. The crypto boom that followed pushed the price to its all-time high.",
          pts: [
            "16 Jan 2022: a peak of $20.44 per coin.",
            "Also in 2022, the project raised another $500 million.",
            "Then the price fell with the whole market, bottoming near $0.86 in Feb 2026.",
          ],
        },
      },
      {
        scene: "comeback",
        tone: MT,
        vi: {
          big: "2026",
          head: "2026: bưu điện tìm được việc chính.",
          line: "Quầy chuyển tiền giữa các mạng lớn rất nhanh, và nhóm quay lại với AI, đúng nơi câu chuyện bắt đầu.",
          pts: [
            "Tiền qua quầy: dưới 1 tỷ USD (9/2025) lên hơn 32 tỷ USD (9/2026).",
            "29/9/2026: quỹ ETF NEAR đầu tiên ở Mỹ lên sàn NYSE Arca.",
            "Giá tăng gần 7 lần từ đáy tháng 2, rồi giảm mạnh lại vào cuối năm.",
          ],
        },
        en: {
          big: "2026",
          head: "2026: the post office finds its main job.",
          line: "Its counter for moving money between networks grew very fast, and the team returned to AI, where the story began.",
          pts: [
            "Money through the counter: under $1B (Sep 2025) to over $32B (Sep 2026).",
            "29 Sep 2026: the first US NEAR ETF started trading on NYSE Arca.",
            "The price rose almost 7× from its February low, then fell hard late in the year.",
          ],
        },
      },
    ],
  },

  /* 3 ─────────────────────────────── */
  {
    vi: "Vy gửi tiền cho Phong",
    en: "Vy sends money to Phong",
    screens: [
      {
        scene: "send",
        tone: PA,
        vi: {
          big: "phong.near",
          head: "Vy chỉ cần gõ tên người nhận.",
          line: "Vy mở ví, chọn gửi NEAR, gõ phong.near, nhập số tiền rồi bấm gửi. Không phải chép dãy mã dài.",
          pts: [
            "Bước 1: kiểm lại tên người nhận, từng chữ một.",
            "Bước 2: nhập số tiền và xem phí trước khi gửi.",
            "Bước 3: bấm gửi, chờ khoảng một giây.",
          ],
        },
        en: {
          big: "phong.near",
          head: "Vy only has to type the receiver's name.",
          line: "Vy opens her wallet, picks Send NEAR, types phong.near, enters the amount and taps send. No long code to copy.",
          pts: [
            "Step 1: check the receiver's name, letter by letter.",
            "Step 2: enter the amount and look at the fee before sending.",
            "Step 3: tap send and wait about a second.",
          ],
        },
      },
      {
        scene: "clock",
        tone: MT,
        vi: {
          big: "1,2 giây",
          count: { to: 1.2, dec: 1, suf: " giây" },
          head: "Khoảng một giây sau, tiền đã nằm yên trong ví Phong.",
          line: "Cứ 0,6 giây cuốn sổ chung có thêm một trang. Sau khoảng 1,2 giây, khoản gửi được chốt hẳn, không đảo ngược được.",
          pts: [
            "Tốc độ này có từ tháng 5/2025, nhờ một bản nâng cấp mạng.",
            "Nhóm phát triển đang làm bản mới để rút còn 0,2 giây mỗi trang.",
            "Đã chốt thì gửi nhầm cũng không tự lấy lại được.",
          ],
          tag: "Tên gọi: block time · finality",
        },
        en: {
          big: "1.2 sec",
          count: { to: 1.2, dec: 1, suf: " sec" },
          head: "About a second later, the money is settled in Phong's wallet.",
          line: "Every 0.6 seconds the shared logbook gets a new page. After about 1.2 seconds a payment is final and can't be reversed.",
          pts: [
            "This speed arrived in May 2025 with a network upgrade.",
            "The developers are working on a version with 0.2-second pages.",
            "Once final, a mistaken payment can't be pulled back.",
          ],
          tag: "Name: block time · finality",
        },
      },
      {
        scene: "exchange",
        tone: NT,
        vi: {
          big: "Chọn mạng",
          head: "Rút NEAR từ sàn: chọn đúng mạng NEAR.",
          line: "Đồng NEAR còn có bản sao chạy trên BNB Smart Chain và Ethereum. Rút nhầm mạng, ví NEAR của Phong sẽ không thấy tiền.",
          pts: [
            "Trên sàn, chọn mạng có tên NEAR Protocol (thường ghi là NEAR).",
            "Địa chỉ nhận là phong.near hoặc chuỗi 64 ký tự của Phong.",
            "Gửi thử một khoản nhỏ trước khi gửi khoản lớn.",
          ],
        },
        en: {
          big: "Pick network",
          head: "Withdrawing NEAR from an exchange: pick the NEAR network.",
          line: "NEAR also has copies that run on BNB Smart Chain and Ethereum. Pick the wrong one and Phong's NEAR wallet won't see the money.",
          pts: [
            "On the exchange, choose the network called NEAR Protocol (often just NEAR).",
            "The address is phong.near or Phong's 64-character address.",
            "Send a small test amount before the big one.",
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
        tone: PA,
        vi: {
          big: "0,000045",
          head: "Phí gửi tiền rẻ tới mức gần như bằng không.",
          line: "Một lần chuyển NEAR tốn khoảng 0,000045 NEAR. Với giá khoảng 2,6 USD (12/2026), chưa tới một phần trăm của 1 xu Mỹ.",
          pts: [
            "Phí tính theo lượng việc: gửi 1 hay 1.000 NEAR thì phí như nhau.",
            "Trả thêm phí không làm tiền đi nhanh hơn; phần dư được trả lại.",
            "Giá phí do mạng đặt sẵn, không phải đấu giá như ở một số mạng khác.",
          ],
          tag: "Đơn vị: NEAR (phí chuyển NEAR)",
        },
        en: {
          big: "0.000045",
          head: "The postage is so cheap it's almost nothing.",
          line: "Sending NEAR costs about 0.000045 NEAR. At about $2.60 (Dec 2026), that's less than a hundredth of a US cent.",
          pts: [
            "The fee depends on the work done: sending 1 or 1,000 NEAR costs the same.",
            "Paying extra doesn't make it faster; the unused part is refunded.",
            "The network sets the price, so there's no bidding war like on some networks.",
          ],
          tag: "Unit: NEAR (fee to send NEAR)",
        },
      },
      {
        scene: "storage",
        tone: NT,
        vi: {
          big: "1 NEAR",
          head: "Cứ 100 KB dữ liệu thì phải khoá 1 NEAR làm tiền cọc.",
          line: "Mỗi thứ lưu trên mạng đều chiếm chỗ trong sổ. Ví hoặc ứng dụng khoá NEAR theo chỗ đã dùng, xoá dữ liệu thì nhận lại.",
          pts: [
            "Ví thường phải giữ lại một ít NEAR cho phí và tiền cọc chỗ chứa.",
            "Nhận một loại tiền khác (như USDT) lần đầu có thể tốn một khoản cọc nhỏ.",
            "Đừng rút sạch về 0: có thể không còn đủ để gửi tiếp.",
          ],
          tag: "Tên gọi: storage staking",
        },
        en: {
          big: "1 NEAR",
          head: "Every 100 KB of data needs 1 NEAR locked as a deposit.",
          line: "Everything stored on the network takes space in the logbook. Wallets and apps lock NEAR for the space they use and get it back when the data is deleted.",
          pts: [
            "A wallet usually needs to keep a little NEAR for fees and storage.",
            "Receiving another coin (like USDT) for the first time can cost a small deposit.",
            "Don't empty a wallet to zero: you may not have enough left to send again.",
          ],
          tag: "Name: storage staking",
        },
      },
      {
        scene: "mistakes",
        tone: RK,
        vi: {
          big: "3 lỗi",
          head: "Ba lỗi người mới hay mắc với NEAR.",
          line: "Phần lớn tiền mất là do thao tác của người dùng, không phải do mạng hỏng.",
          pts: [
            "Gõ sai một chữ trong tên người nhận: tiền tới ví của người khác.",
            "Rút nhầm sang bản NEAR trên mạng khác (BNB Smart Chain, Ethereum).",
            "Bấm vào trang lạ đòi \"cấp quyền\" cho ví: có thể bị rút sạch tiền.",
          ],
        },
        en: {
          big: "3 mistakes",
          head: "Three mistakes beginners make with NEAR.",
          line: "Most lost money comes from what users do, not from the network breaking.",
          pts: [
            "One wrong letter in the receiver's name: the money goes to someone else.",
            "Withdrawing the NEAR copy on another network (BNB Smart Chain, Ethereum).",
            "Clicking a strange site that asks to \"connect\" or \"approve\" your wallet: it can drain it.",
          ],
        },
      },
    ],
  },

  /* 5 ─────────────────────────────── */
  {
    vi: "Quầy chuyển liên mạng",
    en: "The cross-network counter",
    screens: [
      {
        scene: "counter",
        tone: MT,
        vi: {
          big: "35 mạng",
          count: { to: 35, suf: " mạng" },
          head: "Chỉ cần nói kết quả, quầy lo đường đi.",
          line: "Vy có USDT trên mạng TRON nhưng cần SOL trên Solana. Cô ghi yêu cầu, các bên chuyển tiền chuyên nghiệp ra giá, bên tốt nhất nhận việc.",
          pts: [
            "Vy không phải tự tìm cầu nối hay mua phí riêng ở từng mạng.",
            "Các bên nhận việc cạnh tranh nhau để đưa ra giá tốt hơn.",
            "Quầy nối khoảng 35 mạng, có Bitcoin, Ethereum, Solana, TRON.",
          ],
          tag: "Tên gọi: NEAR Intents",
        },
        en: {
          big: "35 networks",
          count: { to: 35, suf: " networks" },
          head: "Say what you want; the counter works out the route.",
          line: "Vy has USDT on TRON but needs SOL on Solana. She writes the request, professional movers quote prices, and the best one takes the job.",
          pts: [
            "Vy doesn't have to find a bridge or buy fees on each network herself.",
            "The movers compete with each other to offer a better price.",
            "The counter links about 35 networks, including Bitcoin, Ethereum, Solana and TRON.",
          ],
          tag: "Name: NEAR Intents",
        },
      },
      {
        scene: "growth",
        tone: PA,
        vi: {
          big: "40 tỷ USD",
          count: { to: 40, suf: " tỷ USD" },
          head: "Tiền qua quầy tăng gấp đôi chỉ sau vài tháng.",
          line: "Tổng số tiền đã đi qua quầy vượt 40 tỷ USD trong tháng 11/2026. Mốc đầu tiên, 5 tỷ USD, đạt được mới một năm trước đó.",
          pts: [
            "5 tỷ USD (11/2025) → 10 tỷ (1/2026) → 20 tỷ (6/2026).",
            "Riêng quý 3/2026: khoảng 10,4 tỷ USD.",
            "Kỷ lục một ngày: 448 triệu USD (3/12/2026).",
          ],
          note: "Nguồn: NEAR Intents Explorer, CryptoBriefing, Crypto Economy",
        },
        en: {
          big: "$40B",
          count: { to: 40, pre: "$", suf: "B" },
          head: "Money through the counter doubled every few months.",
          line: "Total money moved through the counter passed $40 billion in November 2026. The first $5 billion milestone came only a year earlier.",
          pts: [
            "$5B (Nov 2025) → $10B (Jan 2026) → $20B (Jun 2026).",
            "Q3 2026 alone: about $10.4B.",
            "Record day: $448 million (3 Dec 2026).",
          ],
          note: "Source: NEAR Intents Explorer, CryptoBriefing, Crypto Economy",
        },
      },
      {
        scene: "buyback",
        tone: MT,
        vi: {
          big: "52 triệu USD",
          count: { to: 52, suf: " triệu USD" },
          head: "Phí quầy thu được dùng để mua lại đồng NEAR.",
          line: "Từ tháng 2/2026, quầy giữ lại một phần phí và dùng khoản đó mua NEAR trên thị trường.",
          pts: [
            "Phí quầy thu được từ trước tới nay vượt 52 triệu USD (hết quý 3/2026).",
            "Hơn 8 triệu USD trong số đó đã dành để mua lại NEAR.",
            "Mua lại tạo thêm người mua, nhưng không bảo đảm giá sẽ tăng.",
          ],
        },
        en: {
          big: "$52M",
          count: { to: 52, pre: "$", suf: "M" },
          head: "The counter's fees are used to buy back NEAR.",
          line: "Since February 2026 the counter keeps part of its fees and uses it to buy NEAR on the market.",
          pts: [
            "Lifetime fees from the counter passed $52 million (end of Q3 2026).",
            "More than $8 million of that went to buying back NEAR.",
            "Buybacks add a buyer, but they don't guarantee the price goes up.",
          ],
        },
      },
    ],
  },

  /* 6 ─────────────────────────────── */
  {
    vi: "Bưu tá AI",
    en: "The AI courier",
    screens: [
      {
        scene: "paper",
        tone: PA,
        vi: {
          big: "2017",
          head: "Người sáng lập NEAR góp tay tạo ra AI hiện đại.",
          line: "Illia Polosukhin là một trong tám tác giả bài báo năm 2017 ở Google, nền móng của ChatGPT, Gemini và Claude.",
          pts: [
            "Người đồng sáng lập còn lại, Alex Skidanov, từng làm cơ sở dữ liệu lớn ở MemSQL.",
            "NEAR khởi đầu là công ty AI, rồi rẽ sang làm mạng chuyển tiền.",
            "Nay họ quay lại AI với khẩu hiệu \"AI do người dùng làm chủ\".",
          ],
          tag: "Tên bài báo: Attention Is All You Need",
        },
        en: {
          big: "2017",
          head: "A NEAR founder helped create modern AI.",
          line: "Illia Polosukhin is one of the eight authors of a 2017 Google paper that ChatGPT, Gemini and Claude are built on.",
          pts: [
            "His co-founder, Alex Skidanov, built large databases at MemSQL.",
            "NEAR started as an AI company, then turned to building a money network.",
            "Now they're back in AI, with the slogan \"user-owned AI\".",
          ],
          tag: "The paper: Attention Is All You Need",
        },
      },
      {
        scene: "agentpay",
        tone: MT,
        vi: {
          big: "2/12/2026",
          head: "Trợ lý AI giờ có thể tự trả tiền khi đang làm việc.",
          line: "OpenBot cho trợ lý AI của mình trả phí bằng crypto qua quầy NEAR Intents, không cần người bấm duyệt từng lần.",
          pts: [
            "Ví dụ: giữa chừng trợ lý cần mua một dữ liệu tính phí, nó tự trả.",
            "Người dùng nên đặt hạn mức để trợ lý không tiêu quá tay.",
            "Đây mới là bước đầu, chưa rõ bao nhiêu người thật sự dùng.",
          ],
        },
        en: {
          big: "2 Dec 2026",
          head: "AI assistants can now pay for things while they work.",
          line: "OpenBot lets its AI assistants pay in crypto through the NEAR Intents counter, without a person approving each payment.",
          pts: [
            "Example: halfway through a task the assistant needs paid data, and pays for it.",
            "Users should set a spending limit so the assistant can't overspend.",
            "It's an early step; it's not yet clear how many people really use it.",
          ],
        },
      },
      {
        scene: "sealed",
        tone: KR,
        vi: {
          big: "160 triệu USD",
          count: { to: 160, suf: " triệu USD" },
          head: "Thư niêm phong: người vận hành cũng không đọc được.",
          line: "NEAR AI chạy mô hình AI trong phần cứng có khoá riêng, để câu hỏi của bạn không bị máy chủ đọc. Quầy chuyển tiền cũng có chế độ kín.",
          pts: [
            "Ra mắt giao dịch kín và trợ lý AI khoá bằng phần cứng (2/2026).",
            "Tiền gửi trong quầy chuyển kín khoảng 160 triệu USD (cuối 9/2026).",
            "Kín không có nghĩa là không có lỗi: vẫn phải tin vào nhà làm phần cứng.",
          ],
        },
        en: {
          big: "$160M",
          count: { to: 160, pre: "$", suf: "M" },
          head: "A sealed letter: even the operator can't read it.",
          line: "NEAR AI runs AI models inside locked hardware so your questions can't be read by the server. The money counter has a private mode too.",
          pts: [
            "Private transactions and hardware-locked AI assistants launched (Feb 2026).",
            "About $160M was held in the private counter (end of Sep 2026).",
            "Private doesn't mean bug-free: you still trust the hardware maker.",
          ],
        },
      },
    ],
  },

  /* 7 ─────────────────────────────── */
  {
    vi: "Ai quyết định",
    en: "Who decides",
    screens: [
      {
        scene: "keepers",
        tone: PA,
        vi: {
          big: "~400",
          head: "Khoảng 400 máy ghi sổ giữ cho mạng chạy.",
          line: "Họ khoá NEAR làm tiền bảo đảm. Người giữ NEAR có thể gửi phần của mình cho họ khoá hộ để nhận thưởng.",
          pts: [
            "Khoảng 44% số NEAR đang được khoá (9/2026).",
            "Mạng có tối đa 500 chỗ cho máy ghi sổ.",
            "Chưa tới 11 máy lớn nhất đã nắm hơn 1/3 số tiền khoá.",
          ],
          tag: "Tên gọi: validator · staking",
        },
        en: {
          big: "~400",
          head: "About 400 record-keepers keep the network running.",
          line: "They lock NEAR as a guarantee. NEAR holders can hand their coins to one of them to lock and earn a reward.",
          pts: [
            "About 44% of all NEAR is locked (Sep 2026).",
            "The network has at most 500 record-keeper seats.",
            "Fewer than 11 of the largest hold over a third of the locked coins.",
          ],
          tag: "Name: validator · staking",
        },
      },
      {
        scene: "vote",
        tone: RK,
        vi: {
          big: "5% → 2,5%",
          head: "Cắt một nửa tiền in thêm, dù cuộc bỏ phiếu chưa đạt.",
          line: "Mỗi năm mạng in thêm NEAR để thưởng cho người khoá tiền. Ngày 30/10/2025, mức tối đa giảm từ 5% xuống 2,5%.",
          pts: [
            "Cuộc bỏ phiếu (6–8/2025) cần 66,67% đồng ý nhưng chỉ được khoảng 45%.",
            "Đội phát triển vẫn đưa thay đổi vào bản cập nhật, và các máy ghi sổ cài đặt.",
            "Người phản đối cho rằng làm vậy giống như đội lõi tự quyết thay cộng đồng.",
          ],
        },
        en: {
          big: "5% → 2.5%",
          head: "New coin printing was cut in half, though the vote fell short.",
          line: "Every year the network prints new NEAR to reward those who lock coins. On 30 Oct 2025 the maximum fell from 5% to 2.5%.",
          pts: [
            "The vote (Jun–Aug 2025) needed 66.67% yes but got about 45%.",
            "The developers shipped the change in an update anyway, and record-keepers installed it.",
            "Critics said it looked like the core team deciding for the community.",
          ],
        },
      },
      {
        scene: "house",
        tone: MT,
        vi: {
          big: "1,6%",
          count: { to: 1.6, dec: 1, suf: "%" },
          head: "Lần giảm tiếp theo được bỏ phiếu đàng hoàng.",
          line: "House of Stake là nơi người khoá NEAR bỏ phiếu. Ngày 2/11/2026 họ duyệt giảm mức in thêm tối đa xuống 1,6%, và đề xuất được phê chuẩn ngày 16/11.",
          pts: [
            "Mức giảm dần trong 24 tháng, từ 2,5% xuống 1,6% mỗi năm.",
            "Vì thế thưởng cho người khoá tiền ước giảm từ khoảng 5,3% còn 3,4% mỗi năm.",
            "Tháng 6/2026, một đề xuất khác chuyển toàn bộ phí sang đốt bỏ (từ 8/2026).",
          ],
          tag: "Tên gọi: House of Stake · HSP-029",
        },
        en: {
          big: "1.6%",
          count: { to: 1.6, dec: 1, suf: "%" },
          head: "The next cut went through a proper vote.",
          line: "House of Stake is where people who lock NEAR vote. On 2 Nov 2026 they approved lowering maximum printing to 1.6%, ratified on 16 Nov.",
          pts: [
            "It falls gradually over 24 months, from 2.5% to 1.6% a year.",
            "So the reward for locking is expected to drop from about 5.3% to 3.4% a year.",
            "In June 2026 another proposal sent all fees to be burned (from Aug 2026).",
          ],
          tag: "Name: House of Stake · HSP-029",
        },
      },
    ],
  },

  /* 8 ─────────────────────────────── */
  {
    vi: "Rủi ro",
    en: "Risks",
    screens: [
      {
        scene: "hack",
        tone: RK,
        vi: {
          big: "3,8 triệu USD",
          count: { to: 3.8, dec: 1, suf: " triệu USD" },
          head: "Quầy chuyển tiền từng bị kẻ gian rút mất tiền.",
          line: "Ngày 1/10/2026, một lỗi ở khâu nạp, rút của NEAR Intents cho kẻ gian lấy khoảng 3,8 triệu USD. Quầy phải đóng tạm để vá.",
          pts: [
            "Đội ngũ cam kết đền bù đủ và đã báo cơ quan chức năng.",
            "Phần chính mở lại sau khoảng 1 giờ; nạp, rút ở 11 mạng chờ thêm khoảng 12 giờ.",
            "Lỗi nằm ở dịch vụ quầy, không phải ở cuốn sổ chung của mạng NEAR.",
          ],
        },
        en: {
          big: "$3.8M",
          count: { to: 3.8, dec: 1, pre: "$", suf: "M" },
          head: "The money counter has been robbed before.",
          line: "On 1 Oct 2026 a bug in NEAR Intents' deposit and withdrawal step let an attacker take about $3.8 million. The counter closed to patch it.",
          pts: [
            "The team promised full compensation and reported it to the authorities.",
            "The main service reopened after about an hour; deposits on 11 networks waited about 12 more hours.",
            "The bug was in the counter service, not in the NEAR network's shared logbook.",
          ],
        },
      },
      {
        scene: "drop",
        tone: RK,
        vi: {
          big: "−87%",
          head: "Giá NEAR hiện thấp hơn đỉnh rất xa.",
          line: "Ngày 5/12/2026, một đồng NEAR khoảng 2,56 USD, chưa bằng 1/7 mức đỉnh 20,44 USD năm 2022.",
          pts: [
            "Riêng năm 2026: từ khoảng 0,86 USD (2/2026) lên gần 6 USD (9/2026).",
            "Có ngày giá giảm gần 19%, như ngày 5/12/2026.",
            "Lên xuống mạnh như vậy là chuyện thường với các đồng coin nhỏ hơn Bitcoin.",
          ],
        },
        en: {
          big: "−87%",
          head: "NEAR's price is far below its peak.",
          line: "On 5 Dec 2026 one NEAR was about $2.56, less than a seventh of the $20.44 peak in 2022.",
          pts: [
            "In 2026 alone: from about $0.86 (Feb) to nearly $6 (Sep).",
            "Some days it drops almost 19%, as on 5 Dec 2026.",
            "Swings like this are normal for coins smaller than Bitcoin.",
          ],
        },
      },
      {
        scene: "lean",
        tone: NT,
        vi: {
          big: "85%",
          count: { to: 85, suf: "%" },
          head: "Phần lớn thu nhập dựa vào một quầy duy nhất.",
          line: "Khoảng 85% doanh thu của NEAR đến từ quầy Intents. Còn hoạt động trên mạng gốc giảm khi các ứng dụng thôi trả phí hộ người dùng.",
          pts: [
            "Quý 1/2026, 78% giao dịch trên NEAR là loại có ứng dụng trả phí hộ.",
            "Nếu quầy mất khách vào tay đối thủ, cả hệ thống bị ảnh hưởng.",
            "Nhiều quyết định lớn vẫn xuất phát từ đội lõi và các tổ chức liên quan.",
          ],
          note: "Nguồn: Blockworks Research, 2026",
        },
        en: {
          big: "85%",
          count: { to: 85, suf: "%" },
          head: "Most of the income leans on one counter.",
          line: "About 85% of NEAR's revenue comes from the Intents counter. Activity on the base network fell when apps stopped paying fees for their users.",
          pts: [
            "In Q1 2026, 78% of NEAR transactions had their fees paid by an app.",
            "If the counter loses customers to rivals, the whole system feels it.",
            "Many big decisions still come from the core team and related groups.",
          ],
          note: "Source: Blockworks Research, 2026",
        },
      },
    ],
  },

  /* 9 ─────────────────────────────── */
  {
    vi: "Đồng NEAR và tóm lại",
    en: "The NEAR coin, in short",
    screens: [
      {
        scene: "coin",
        tone: PA,
        vi: {
          big: "≈ 2,56 USD",
          head: "Giá một đồng NEAR vào đầu tháng 12/2026.",
          line: "Tổng giá trị các đồng NEAR đang lưu hành khoảng 3,4 tỷ USD (5/12/2026). Con số này thay đổi từng ngày.",
          pts: [
            "Khoảng 1,31 tỷ đồng NEAR, không có mức trần cố định.",
            "Mỗi năm in thêm tối đa 2,5%, sẽ giảm dần về 1,6%.",
            "Mua được trên hầu hết sàn lớn, và qua quỹ ETF ở Mỹ (từ 9/2026).",
          ],
          note: "Giá: OKX, 5/12/2026",
        },
        en: {
          big: "≈ $2.56",
          head: "The price of one NEAR in early December 2026.",
          line: "All NEAR in circulation was worth about $3.4 billion (5 Dec 2026). The number changes every day.",
          pts: [
            "About 1.31 billion NEAR, with no fixed cap.",
            "Up to 2.5% new coins a year, falling gradually to 1.6%.",
            "Sold on most big exchanges, and through a US ETF (since Sep 2026).",
          ],
          note: "Price: OKX, 5 Dec 2026",
        },
      },
      {
        scene: "plus",
        tone: MT,
        vi: {
          big: "Mặt mạnh",
          head: "Nhanh, rẻ, dễ dùng, và có việc thật để làm.",
          line: "NEAR làm tốt phần trải nghiệm: gửi bằng tên, chốt trong khoảng một giây, phí gần như bằng không.",
          pts: [
            "Quầy Intents có khách thật: hơn 40 tỷ USD đã đi qua.",
            "Đội sáng lập có gốc AI, hợp với xu hướng trợ lý AI tự trả tiền.",
            "Lượng tiền in thêm đang được cắt giảm dần qua bỏ phiếu.",
          ],
        },
        en: {
          big: "Strengths",
          head: "Fast, cheap, easy to use, and doing real work.",
          line: "NEAR gets the experience right: send by name, final in about a second, fees close to zero.",
          pts: [
            "The Intents counter has real customers: over $40B has passed through.",
            "The founders come from AI, which fits assistants that pay for themselves.",
            "New coin printing is being cut step by step through votes.",
          ],
        },
      },
      {
        scene: "minus",
        tone: RK,
        vi: {
          big: "Mặt yếu",
          head: "Tóm lại: bưu điện chạy tốt, nhưng vẫn còn nhiều ẩn số.",
          line: "Giá lên xuống rất mạnh, thu nhập dựa nhiều vào một dịch vụ, và quầy chuyển tiền từng bị tấn công.",
          pts: [
            "Giá thấp hơn đỉnh năm 2022 khoảng 87%.",
            "Khoảng 85% doanh thu đến từ quầy Intents.",
            "Đã có lần đội lõi quyết định khi cuộc bỏ phiếu chưa đạt.",
          ],
          note: "Nội dung giáo dục, không phải lời khuyên đầu tư",
        },
        en: {
          big: "Weaknesses",
          head: "In short: the post office works well, but big questions remain.",
          line: "The price swings hard, income leans on one service, and the money counter has been attacked.",
          pts: [
            "The price is about 87% below its 2022 peak.",
            "About 85% of revenue comes from the Intents counter.",
            "The core team once pushed a change after a vote fell short.",
          ],
          note: "Educational content, not investment advice",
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
      "Nội dung giáo dục, không phải lời khuyên đầu tư. Giá NEAR có thể lên xuống rất mạnh. Hãy tự tìm hiểu kỹ và chỉ dùng số tiền bạn chấp nhận mất.",
    credits:
      "Logo NEAR dùng theo bản do người duyệt cung cấp, chỉ để minh hoạ. Hình minh hoạ vẽ riêng cho trang này. NEAR Foundation không liên quan và không tài trợ trang này.",
    backToTop: "Về đầu trang",
    reduced: "Đã tắt chuyển động theo cài đặt của bạn.",
    route: "Hành trình đọc",
    chapter: "Chương",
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
      "Educational content, not investment advice. The NEAR price can swing hard. Do your own research and only use money you can afford to lose.",
    credits:
      "The NEAR logo is used as supplied, for illustration only. Illustrations drawn for this page. The NEAR Foundation is not affiliated with and does not sponsor this page.",
    backToTop: "Back to top",
    reduced: "Motion is off, following your settings.",
    route: "Reading route",
    chapter: "Chapter",
  },
};
