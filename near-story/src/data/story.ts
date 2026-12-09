/**
 * NEAR — "Phong bì lương" (The Pay Envelope).
 * Pictures carry the envelope/post-office image; the words say things directly, in everyday language,
 * with no crypto jargon. A real name appears only in a small "On the wallet: …" tag when readers will meet it.
 * Each picture follows what Vy (and Phong) actually do, step by step.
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
  tag?: string; // "On the wallet: …"
  note?: string; // date / source line
};
export type Screen = { scene: SceneKey; tone: Tone; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; screens: Screen[] };

export const cover = {
  vi: {
    kicker: "NEAR Protocol · cho người mới",
    head: "Đồng coin sinh ra vì không trả được lương.",
    line: "Năm 2018, một nhóm làm AI ở Mỹ không gửi được lương cho sinh viên làm cho họ ở nước ngoài, nên tự làm một mạng gửi tiền riêng. Cuộn xuống để đọc, khoảng 9 phút.",
    why: "Vì sao nên quan tâm: mạng này giờ giúp đổi tiền qua lại giữa 35 mạng khác nhau, cho cả người lẫn trợ lý AI.",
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
    line: "In 2018 a small AI team in the US couldn't get wages to the students working for them abroad, so they built their own network for sending money. Scroll down, about 9 minutes.",
    why: "Why it matters: that network now helps people and AI assistants swap money between 35 different networks.",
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
          head: "NEAR là một mạng để giữ tiền và gửi tiền.",
          line: "Không công ty nào làm chủ. Hàng trăm máy tính ở nhiều nước cùng giữ một cuốn sổ ghi ai có bao nhiêu tiền, nên không ai tự sửa sổ được.",
          pts: [
            "Có khoảng 400 máy tính như vậy đang chạy (2026).",
            "Tiền dùng trên mạng cũng tên là NEAR, dùng để trả phí mỗi lần gửi.",
            "Người dùng bắt đầu gửi được NEAR cho nhau từ ngày 13/10/2020.",
          ],
          tag: "Trên sàn và ví, tên là: NEAR",
        },
        en: {
          big: "NEAR",
          head: "NEAR is a network for keeping and sending money.",
          line: "No company owns it. Hundreds of computers in many countries keep the same record of who has how much, so nobody can change it alone.",
          pts: [
            "About 400 of these computers are running (2026).",
            "The money on the network is also called NEAR; it pays the fee each time you send.",
            "People could start sending NEAR to each other on 13 Oct 2020.",
          ],
          tag: "On exchanges and wallets: NEAR",
        },
      },
      {
        scene: "names",
        tone: PA,
        vi: {
          big: "vy.near",
          head: "Địa chỉ ví là một cái tên dễ nhớ.",
          line: "Ở nhiều mạng khác, địa chỉ ví là một dãy ký tự dài, rất dễ chép sai. Trên NEAR, Vy đặt tên ví là vy.near; ai muốn gửi tiền cho cô chỉ cần gõ tên này.",
          pts: [
            "Ví mới chưa đặt tên thì có địa chỉ dài 64 ký tự, vẫn nhận tiền bình thường.",
            "Vy có thể tạo thêm ví phụ, như luong.vy.near để để riêng tiền lương.",
            "Sai một chữ là ví của người khác: vy.near và vi.near là hai ví khác nhau.",
          ],
          tag: "Trên ví, tên là: tài khoản .near",
        },
        en: {
          big: "vy.near",
          head: "Your wallet address is a name that's easy to remember.",
          line: "On many networks a wallet address is a long string of characters that's easy to copy wrong. On NEAR, Vy names her wallet vy.near; anyone sending her money just types that name.",
          pts: [
            "A new, unnamed wallet has a 64-character address and still works.",
            "Vy can add extra wallets, like pay.vy.near to keep her salary apart.",
            "One wrong letter means another wallet: vy.near and vi.near differ.",
          ],
          tag: "On the wallet: .near account",
        },
      },
      {
        scene: "three",
        tone: KR,
        vi: {
          big: "3 thứ",
          head: "Chữ NEAR có thể chỉ một trong ba thứ.",
          line: "Người mới hay nhầm. Ba thứ này do cùng một nhóm làm, nhưng mỗi thứ làm một việc riêng.",
          pts: [
            "Mạng NEAR: nơi giữ sổ tiền và gửi tiền.",
            "NEAR Intents: dịch vụ đổi tiền giữa NEAR và khoảng 35 mạng khác.",
            "NEAR AI: trợ lý AI giữ kín câu hỏi của bạn, và có thể tự trả tiền.",
          ],
        },
        en: {
          big: "3 things",
          head: "The word NEAR can mean one of three things.",
          line: "Beginners mix them up. One team makes all three, but each does a different job.",
          pts: [
            "The NEAR network: where the money record is kept and money is sent.",
            "NEAR Intents: a service that swaps money between NEAR and about 35 other networks.",
            "NEAR AI: AI assistants that keep your questions private and can pay for things.",
          ],
        },
      },
    ],
  },

  /* 2 ─────────────────────────────── */
  {
    vi: "NEAR ra đời thế nào",
    en: "How NEAR began",
    screens: [
      {
        scene: "payroll",
        tone: KR,
        vi: {
          big: "2018",
          head: "Một công ty AI không gửi được lương cho người làm.",
          line: "Nhóm NEAR.ai ở Mỹ thuê sinh viên ở Trung Quốc, Nga, Ukraine, Ba Lan viết mã. Đến lúc trả lương, gửi tiền ra nước ngoài lại quá khó.",
          pts: [
            "Nhiều bạn không có tài khoản ngân hàng nhận được tiền từ nước ngoài.",
            "Gửi bằng crypto năm 2018 thì phí quá đắt so với số lương nhỏ.",
            "Nhóm quyết định tự làm một mạng gửi tiền nhanh và rẻ: NEAR.",
          ],
          note: "Nguồn: near.org, phỏng vấn Illia Polosukhin",
        },
        en: {
          big: "2018",
          head: "An AI company that couldn't pay the people working for it.",
          line: "The NEAR.ai team in the US hired students in China, Russia, Ukraine and Poland to write code. When payday came, sending money abroad was too hard.",
          pts: [
            "Many of them had no bank account that could receive money from abroad.",
            "Sending crypto in 2018 cost too much compared with small wages.",
            "So the team decided to build a fast, cheap money network: NEAR.",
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
          head: "Mạng mở năm 2020, giá lên cao nhất năm 2022.",
          line: "Từ 13/10/2020 người dùng gửi được NEAR cho nhau. Đầu năm 2022, khi cả thị trường crypto lên mạnh, một đồng NEAR lên tới 20,44 USD.",
          pts: [
            "Ngày giá cao nhất từ trước tới nay: 16/1/2022.",
            "Cùng năm 2022, dự án gọi thêm được 500 triệu USD tiền đầu tư.",
            "Sau đó giá giảm theo cả thị trường, còn khoảng 0,86 USD vào tháng 2/2026.",
          ],
        },
        en: {
          big: "$20.44",
          count: { to: 20.44, dec: 2, pre: "$" },
          head: "The network opened in 2020; the price peaked in 2022.",
          line: "From 13 Oct 2020 people could send NEAR to each other. In early 2022, when the whole crypto market boomed, one NEAR reached $20.44.",
          pts: [
            "The highest price so far: 16 Jan 2022.",
            "Also in 2022, the project raised another $500 million from investors.",
            "Then the price fell with the market, to about $0.86 in Feb 2026.",
          ],
        },
      },
      {
        scene: "comeback",
        tone: MT,
        vi: {
          big: "2026",
          head: "Năm 2026, NEAR tìm được việc chính của mình.",
          line: "Dịch vụ đổi tiền giữa các mạng của NEAR có rất nhiều người dùng. Nhóm cũng quay lại làm AI, đúng việc họ làm từ đầu.",
          pts: [
            "Tiền đi qua dịch vụ đổi tiền: dưới 1 tỷ USD (9/2025), hơn 32 tỷ USD (9/2026).",
            "29/9/2026: quỹ ETF đầu tiên ở Mỹ cho phép mua NEAR qua sàn chứng khoán.",
            "Giá tăng gần 7 lần từ đáy tháng 2, rồi giảm mạnh vào cuối năm.",
          ],
        },
        en: {
          big: "2026",
          head: "In 2026, NEAR found its main job.",
          line: "NEAR's service for swapping money between networks got very busy. The team also went back to AI, the work they started with.",
          pts: [
            "Money through the swap service: under $1B (Sep 2025), over $32B (Sep 2026).",
            "29 Sep 2026: the first US ETF let people buy NEAR on the stock exchange.",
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
          line: "Vy mở ví, chọn gửi NEAR, gõ phong.near, nhập số tiền rồi bấm Gửi. Không phải chép dãy ký tự dài nào.",
          pts: [
            "Bước 1: kiểm lại tên người nhận, từng chữ một.",
            "Bước 2: nhập số tiền và xem phí trước khi gửi.",
            "Bước 3: bấm Gửi, chờ khoảng một giây.",
          ],
        },
        en: {
          big: "phong.near",
          head: "Vy only has to type the receiver's name.",
          line: "Vy opens her wallet, picks Send NEAR, types phong.near, enters the amount and taps Send. No long string to copy.",
          pts: [
            "Step 1: check the receiver's name, letter by letter.",
            "Step 2: enter the amount and look at the fee before sending.",
            "Step 3: tap Send and wait about a second.",
          ],
        },
      },
      {
        scene: "clock",
        tone: MT,
        vi: {
          big: "1,2 giây",
          count: { to: 1.2, dec: 1, suf: " giây" },
          head: "Khoảng một giây sau, Phong đã nhận được tiền.",
          line: "Mạng ghi thêm một trang sổ mới khoảng 0,6 giây một lần. Sau khoảng 1,2 giây, khoản tiền đã ghi xong và không huỷ được nữa.",
          pts: [
            "Tốc độ này có từ tháng 5/2025, sau một lần nâng cấp mạng.",
            "Nhóm làm NEAR đang thử để mỗi trang sổ chỉ mất 0,2 giây.",
            "Đã ghi xong thì gửi nhầm cũng không tự lấy lại được, nên phải kiểm tên trước.",
          ],
        },
        en: {
          big: "1.2 sec",
          count: { to: 1.2, dec: 1, suf: " sec" },
          head: "About a second later, Phong has the money.",
          line: "The network adds a new page to its record about every 0.6 seconds. After about 1.2 seconds the payment is written for good and can't be cancelled.",
          pts: [
            "This speed arrived in May 2025, after a network upgrade.",
            "The NEAR team is testing pages that take only 0.2 seconds.",
            "Once written, a mistaken payment can't be pulled back, so check the name first.",
          ],
        },
      },
      {
        scene: "exchange",
        tone: NT,
        vi: {
          big: "Chọn mạng",
          head: "Rút NEAR từ sàn về ví: chọn đúng mạng NEAR.",
          line: "Trên sàn, đồng NEAR còn có bản chạy trên mạng BNB và Ethereum. Chọn nhầm, tiền sẽ không về ví NEAR của Phong.",
          pts: [
            "Ở bước chọn mạng, chọn dòng có tên NEAR Protocol (thường ghi là NEAR).",
            "Địa chỉ nhận là phong.near, hoặc dãy 64 ký tự của ví Phong.",
            "Gửi thử một khoản nhỏ trước, thấy tới nơi rồi mới gửi khoản lớn.",
          ],
        },
        en: {
          big: "Pick network",
          head: "Withdrawing NEAR from an exchange: pick the NEAR network.",
          line: "On exchanges, NEAR also comes in versions that run on BNB and Ethereum. Pick the wrong one and the money won't reach Phong's NEAR wallet.",
          pts: [
            "At the network step, choose the line called NEAR Protocol (often just NEAR).",
            "The address is phong.near, or the 64-character address of Phong's wallet.",
            "Send a small test amount first; send the big amount once it arrives.",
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
          head: "Phí gửi tiền gần như bằng không.",
          line: "Mỗi lần gửi NEAR tốn khoảng 0,000045 NEAR. Với giá khoảng 2,6 USD (12/2026), số phí này chưa tới một phần trăm của 1 xu Mỹ.",
          pts: [
            "Gửi 1 NEAR hay 1.000 NEAR thì phí cũng như nhau.",
            "Trả thêm phí không làm tiền tới nhanh hơn; phần trả dư được hoàn lại.",
            "Không phải trả giá cao hơn người khác để được gửi trước, như ở một số mạng.",
          ],
          tag: "Đơn vị: NEAR",
        },
        en: {
          big: "0.000045",
          head: "The fee to send money is almost nothing.",
          line: "Each NEAR transfer costs about 0.000045 NEAR. At about $2.60 (Dec 2026), that's less than a hundredth of a US cent.",
          pts: [
            "Sending 1 NEAR or 1,000 NEAR costs the same fee.",
            "Paying more doesn't make it faster; anything extra is refunded.",
            "You don't have to outbid other people to go first, as on some networks.",
          ],
          tag: "Unit: NEAR",
        },
      },
      {
        scene: "storage",
        tone: NT,
        vi: {
          big: "Chừa lại",
          head: "Ví luôn phải chừa lại một ít NEAR.",
          line: "Mỗi thứ lưu trên mạng đều chiếm chỗ trong sổ. Ví phải giữ lại một ít NEAR cho chỗ đó, xoá đi thì nhận lại.",
          pts: [
            "Cứ 100 KB dữ liệu cần giữ lại 1 NEAR; một ví thường chỉ cần rất ít.",
            "Lần đầu nhận một loại tiền khác (như USDT), ví có thể bị giữ lại một khoản NEAR nhỏ.",
            "Đừng rút sạch ví về 0: có thể không còn đủ NEAR để gửi tiếp.",
          ],
        },
        en: {
          big: "Keep some",
          head: "A wallet always has to keep a little NEAR back.",
          line: "Everything saved on the network takes space in the record. The wallet keeps a little NEAR back for that space and gets it back when the data is deleted.",
          pts: [
            "Every 100 KB of data needs 1 NEAR kept back; a normal wallet needs very little.",
            "The first time you receive another coin (like USDT), a small amount of NEAR may be kept back.",
            "Don't empty your wallet to zero: you may not have enough NEAR left to send again.",
          ],
        },
      },
      {
        scene: "mistakes",
        tone: RK,
        vi: {
          big: "3 lỗi",
          head: "Ba lỗi người mới hay mắc với NEAR.",
          line: "Phần lớn tiền mất là do người dùng bấm nhầm, không phải do mạng hỏng.",
          pts: [
            "Gõ sai một chữ trong tên người nhận: tiền tới ví của người khác.",
            "Rút nhầm sang bản NEAR trên mạng BNB hoặc Ethereum.",
            "Bấm đồng ý trên một trang lạ đòi \"kết nối\" ví: có thể bị lấy sạch tiền.",
          ],
        },
        en: {
          big: "3 mistakes",
          head: "Three mistakes beginners make with NEAR.",
          line: "Most lost money comes from tapping the wrong thing, not from the network breaking.",
          pts: [
            "One wrong letter in the receiver's name: the money goes to someone else.",
            "Withdrawing the NEAR version that runs on BNB or Ethereum.",
            "Tapping approve on a strange site that asks to \"connect\" your wallet: it can empty it.",
          ],
        },
      },
    ],
  },

  /* 5 ─────────────────────────────── */
  {
    vi: "Đổi tiền giữa các mạng",
    en: "Swapping between networks",
    screens: [
      {
        scene: "counter",
        tone: MT,
        vi: {
          big: "35 mạng",
          count: { to: 35, suf: " mạng" },
          head: "Vy chỉ cần nói muốn đổi gì, phần còn lại có người làm.",
          line: "Vy có USDT trên mạng TRON nhưng cần SOL trên mạng Solana. Cô ghi yêu cầu, nhiều bên chuyên đổi tiền đưa giá, bên tốt nhất nhận làm.",
          pts: [
            "Vy không phải tự tìm đường chuyển, hay mua phí riêng ở từng mạng.",
            "Các bên đổi tiền tranh nhau đưa giá tốt hơn cho Vy.",
            "Dịch vụ nối khoảng 35 mạng, có Bitcoin, Ethereum, Solana, TRON.",
          ],
          tag: "Tên gọi: NEAR Intents",
        },
        en: {
          big: "35 networks",
          count: { to: 35, suf: " networks" },
          head: "Vy just says what she wants to swap; someone else does the rest.",
          line: "Vy has USDT on TRON but needs SOL on Solana. She writes the request, several professional swappers quote a price, and the best one does the job.",
          pts: [
            "Vy doesn't have to find a route or buy fees on each network herself.",
            "The swappers compete to give Vy a better price.",
            "The service links about 35 networks, including Bitcoin, Ethereum, Solana and TRON.",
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
          head: "Số tiền đổi qua dịch vụ cứ vài tháng lại gấp đôi.",
          line: "Cộng từ lúc mở, tổng số tiền đã đổi qua NEAR Intents vượt 40 tỷ USD trong tháng 11/2026.",
          pts: [
            "5 tỷ USD (11/2025) → 10 tỷ (1/2026) → 20 tỷ (6/2026) → 40 tỷ (11/2026).",
            "Riêng 3 tháng 7, 8, 9/2026: khoảng 10,4 tỷ USD.",
            "Ngày nhiều nhất: 448 triệu USD (3/12/2026).",
          ],
          note: "Nguồn: NEAR Intents Explorer, CryptoBriefing, Crypto Economy",
        },
        en: {
          big: "$40B",
          count: { to: 40, pre: "$", suf: "B" },
          head: "Money swapped through the service doubled every few months.",
          line: "Added up since launch, the money swapped through NEAR Intents passed $40 billion in November 2026.",
          pts: [
            "$5B (Nov 2025) → $10B (Jan 2026) → $20B (Jun 2026) → $40B (Nov 2026).",
            "July to September 2026 alone: about $10.4B.",
            "Busiest day: $448 million (3 Dec 2026).",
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
          head: "Một phần phí thu được dùng để mua lại đồng NEAR.",
          line: "Từ tháng 2/2026, mỗi lần có người đổi tiền, dịch vụ giữ lại một phần phí, rồi dùng khoản đó mua NEAR trên sàn.",
          pts: [
            "Tổng phí thu được vượt 52 triệu USD (hết tháng 9/2026).",
            "Hơn 8 triệu USD trong số đó đã dùng để mua NEAR.",
            "Có thêm người mua là tốt cho giá, nhưng không chắc giá sẽ tăng.",
          ],
        },
        en: {
          big: "$52M",
          count: { to: 52, pre: "$", suf: "M" },
          head: "Part of the fees is used to buy NEAR back.",
          line: "Since February 2026, every time someone swaps, the service keeps part of the fee and uses it to buy NEAR on the market.",
          pts: [
            "Total fees collected passed $52 million (to end of Sep 2026).",
            "More than $8 million of that has gone to buying NEAR.",
            "An extra buyer helps the price, but it doesn't make it sure to rise.",
          ],
        },
      },
    ],
  },

  /* 6 ─────────────────────────────── */
  {
    vi: "NEAR và AI",
    en: "NEAR and AI",
    screens: [
      {
        scene: "paper",
        tone: PA,
        vi: {
          big: "2017",
          head: "Một người sáng lập NEAR góp tay tạo ra AI ngày nay.",
          line: "Illia Polosukhin là một trong tám người viết bài nghiên cứu năm 2017 ở Google. ChatGPT, Gemini và Claude đều xây trên ý tưởng của bài này.",
          pts: [
            "Người sáng lập thứ hai, Alex Skidanov, từng làm phần mềm dữ liệu ở MemSQL.",
            "NEAR bắt đầu là công ty AI, sau đó mới chuyển sang làm mạng gửi tiền.",
            "Giờ nhóm quay lại AI: muốn mỗi người tự làm chủ trợ lý AI của mình.",
          ],
          tag: "Tên bài nghiên cứu: Attention Is All You Need",
        },
        en: {
          big: "2017",
          head: "A NEAR founder helped create today's AI.",
          line: "Illia Polosukhin is one of the eight people who wrote a 2017 Google research paper. ChatGPT, Gemini and Claude are all built on its idea.",
          pts: [
            "His co-founder, Alex Skidanov, built data software at MemSQL.",
            "NEAR started as an AI company and only later turned to building a money network.",
            "Now the team is back in AI, aiming for people to own their AI assistants.",
          ],
          tag: "The paper: Attention Is All You Need",
        },
      },
      {
        scene: "agentpay",
        tone: MT,
        vi: {
          big: "2/12/2026",
          head: "Trợ lý AI giờ tự trả tiền được khi đang làm việc.",
          line: "Trợ lý AI của OpenBot có thể tự trả phí bằng crypto qua NEAR Intents, không cần người bấm đồng ý từng lần.",
          pts: [
            "Ví dụ: đang làm dở, trợ lý cần mua một bảng dữ liệu tính phí, nó tự trả.",
            "Người dùng nên đặt mức tiêu tối đa để trợ lý không tiêu quá tay.",
            "Đây mới là bước đầu, chưa rõ bao nhiêu người thật sự dùng.",
          ],
        },
        en: {
          big: "2 Dec 2026",
          head: "AI assistants can now pay for things while they work.",
          line: "OpenBot's AI assistants can pay fees in crypto through NEAR Intents, without a person tapping approve each time.",
          pts: [
            "Example: halfway through a task, the assistant needs a paid data table and pays for it.",
            "Users should set a spending limit so the assistant can't overspend.",
            "It's an early step; it's not yet clear how many people really use it.",
          ],
        },
      },
      {
        scene: "sealed",
        tone: KR,
        vi: {
          big: "Niêm phong",
          head: "Câu hỏi của bạn được niêm phong, máy chủ cũng không đọc được.",
          line: "NEAR AI chạy AI trong loại chip có khoá riêng. Ngay cả người quản lý máy chủ cũng không xem được bạn hỏi gì.",
          pts: [
            "Ra mắt tháng 2/2026, cùng một chế độ đổi tiền kín.",
            "Khoảng 160 triệu USD đang nằm trong chế độ đổi tiền kín (cuối 9/2026).",
            "Kín không có nghĩa là không có lỗi: vẫn phải tin vào hãng làm chip.",
          ],
        },
        en: {
          big: "Sealed",
          head: "Your questions are sealed; even the server can't read them.",
          line: "NEAR AI runs AI inside chips with their own lock. Even the people managing the server can't see what you asked.",
          pts: [
            "Launched in Feb 2026, together with a private swap mode.",
            "About $160M was sitting in the private swap mode (end of Sep 2026).",
            "Private doesn't mean bug-free: you still have to trust the chip maker.",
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
          head: "Khoảng 400 máy tính giữ sổ, và được thưởng bằng NEAR.",
          line: "Người chạy máy phải gửi NEAR vào làm tiền bảo đảm. Người có NEAR như Vy có thể gửi nhờ vào đó để cùng nhận thưởng.",
          pts: [
            "Khoảng 44% số NEAR đang được gửi như vậy (9/2026).",
            "Mạng có tối đa 500 chỗ cho người chạy máy.",
            "Chưa tới 11 người chạy máy lớn nhất đã giữ hơn 1/3 số tiền được gửi.",
          ],
          tag: "Trên ví, tên là: Stake",
        },
        en: {
          big: "~400",
          head: "About 400 computers keep the record and are rewarded in NEAR.",
          line: "People running them must put in NEAR as a guarantee. NEAR holders like Vy can add theirs too and share the reward.",
          pts: [
            "About 44% of all NEAR is put in this way (Sep 2026).",
            "The network has at most 500 places for these computers.",
            "Fewer than 11 of the biggest hold over a third of the money put in.",
          ],
          tag: "On the wallet: Stake",
        },
      },
      {
        scene: "vote",
        tone: RK,
        vi: {
          big: "5% → 2,5%",
          head: "Tiền thưởng bị cắt một nửa, dù bỏ phiếu chưa đủ phiếu.",
          line: "Tiền thưởng là NEAR in thêm mỗi năm. Ngày 30/10/2025, mức in thêm tối đa giảm từ 5% xuống 2,5% số NEAR đang có.",
          pts: [
            "Cuộc bỏ phiếu cần 2/3 số phiếu đồng ý, nhưng chỉ được khoảng 45%.",
            "Nhóm làm NEAR vẫn đưa thay đổi vào bản cập nhật, và người chạy máy cài theo.",
            "Nhiều người phản đối vì thấy nhóm làm NEAR tự quyết thay cộng đồng.",
          ],
        },
        en: {
          big: "5% → 2.5%",
          head: "The reward was cut in half, though the vote fell short.",
          line: "The reward is new NEAR printed each year. On 30 Oct 2025 the most that could be printed fell from 5% to 2.5% of all NEAR.",
          pts: [
            "The vote needed two-thirds saying yes, but got about 45%.",
            "The NEAR team still put the change in an update, and the computer owners installed it.",
            "Many objected, saying the NEAR team decided for the community.",
          ],
        },
      },
      {
        scene: "house",
        tone: MT,
        vi: {
          big: "1,6%",
          count: { to: 1.6, dec: 1, suf: "%" },
          head: "Lần cắt tiếp theo thì được bỏ phiếu đàng hoàng.",
          line: "Tháng 11/2026, người giữ NEAR bỏ phiếu đồng ý giảm mức in thêm tối đa từ 2,5% xuống 1,6% mỗi năm, giảm dần trong 2 năm.",
          pts: [
            "Gần như mọi phiếu đều đồng ý; kết quả được chốt ngày 16/11/2026.",
            "Vì vậy tiền thưởng khi gửi NEAR dự kiến giảm từ khoảng 5,3% còn 3,4% mỗi năm.",
            "Từ 8/2026, toàn bộ phí gửi tiền bị huỷ luôn, nên số NEAR giảm đi một chút.",
          ],
        },
        en: {
          big: "1.6%",
          count: { to: 1.6, dec: 1, suf: "%" },
          head: "The next cut went through a proper vote.",
          line: "In November 2026 NEAR holders voted to lower the most that can be printed from 2.5% to 1.6% a year, step by step over 2 years.",
          pts: [
            "Almost every vote said yes; the result was confirmed on 16 Nov 2026.",
            "So the reward for putting in NEAR is expected to fall from about 5.3% to 3.4% a year.",
            "Since Aug 2026 every sending fee is destroyed, so the amount of NEAR shrinks a little.",
          ],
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
          head: "Dịch vụ đổi tiền từng bị kẻ gian lấy mất tiền.",
          line: "Ngày 1/10/2026, kẻ gian lợi dụng một lỗi trong NEAR Intents để lấy khoảng 3,8 triệu USD. Dịch vụ phải đóng tạm để sửa.",
          pts: [
            "Nhóm vận hành hứa đền đủ cho người bị mất, và đã báo cơ quan chức năng.",
            "Khoảng 1 giờ sau dịch vụ mở lại; nạp, rút ở 11 mạng phải chờ thêm khoảng 12 giờ.",
            "Lỗi nằm ở dịch vụ đổi tiền; sổ tiền của mạng NEAR không bị ảnh hưởng.",
          ],
        },
        en: {
          big: "$3.8M",
          count: { to: 3.8, dec: 1, pre: "$", suf: "M" },
          head: "The swap service has been robbed before.",
          line: "On 1 Oct 2026 an attacker used a bug in NEAR Intents to take about $3.8 million. The service had to close for a while to fix it.",
          pts: [
            "The team promised to pay back everyone who lost money, and told the authorities.",
            "It reopened after about an hour; deposits on 11 networks waited about 12 more hours.",
            "The bug was in the swap service; the NEAR network's own record wasn't affected.",
          ],
        },
      },
      {
        scene: "drop",
        tone: RK,
        vi: {
          big: "−87%",
          head: "Giá NEAR hiện thấp hơn lúc cao nhất rất nhiều.",
          line: "Ngày 5/12/2026, một đồng NEAR khoảng 2,56 USD. Ai mua 100 USD lúc giá cao nhất năm 2022 thì giờ chỉ còn khoảng 12,5 USD.",
          pts: [
            "Riêng năm 2026: từ khoảng 0,86 USD (2/2026) lên gần 6 USD (9/2026).",
            "Có ngày giá giảm gần 19%, như ngày 5/12/2026.",
            "Lên xuống mạnh như vậy là chuyện thường ở các đồng coin nhỏ hơn Bitcoin.",
          ],
        },
        en: {
          big: "−87%",
          head: "NEAR's price is far below its highest point.",
          line: "On 5 Dec 2026 one NEAR was about $2.56. Someone who bought $100 at the 2022 peak would now have about $12.50.",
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
          head: "Phần lớn tiền thu được đến từ một dịch vụ.",
          line: "Khoảng 85% doanh thu của NEAR đến từ NEAR Intents. Nếu dịch vụ này mất khách, cả NEAR bị ảnh hưởng.",
          pts: [
            "Đầu năm 2026, 78% giao dịch trên NEAR là do các ứng dụng trả phí giùm người dùng.",
            "Khi các ứng dụng thôi trả giùm, số giao dịch trên mạng giảm theo.",
            "Nhiều quyết định lớn vẫn do nhóm làm NEAR và các tổ chức gần họ đưa ra.",
          ],
          note: "Nguồn: Blockworks Research, 2026",
        },
        en: {
          big: "85%",
          count: { to: 85, suf: "%" },
          head: "Most of the income comes from one service.",
          line: "About 85% of NEAR's revenue comes from NEAR Intents. If that service loses customers, all of NEAR feels it.",
          pts: [
            "In early 2026, 78% of transactions on NEAR had their fee paid by an app, not the user.",
            "When apps stopped paying for users, the number of transactions fell.",
            "Many big decisions still come from the NEAR team and groups close to it.",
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
          line: "Tất cả NEAR đang có cộng lại đáng khoảng 3,4 tỷ USD (5/12/2026). Con số này đổi mỗi ngày.",
          pts: [
            "Có khoảng 1,31 tỷ đồng NEAR, và không có giới hạn tối đa.",
            "Mỗi năm in thêm tối đa 2,5%, sẽ giảm dần còn 1,6%.",
            "Mua được trên hầu hết sàn lớn, và qua quỹ ETF ở Mỹ (từ 9/2026).",
          ],
          note: "Giá: OKX, 5/12/2026",
        },
        en: {
          big: "≈ $2.56",
          head: "The price of one NEAR in early December 2026.",
          line: "All NEAR together was worth about $3.4 billion (5 Dec 2026). The number changes every day.",
          pts: [
            "There are about 1.31 billion NEAR, with no maximum.",
            "Up to 2.5% more is printed each year, falling step by step to 1.6%.",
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
          head: "Nhanh, rẻ, dễ dùng, và có nhiều người dùng thật.",
          line: "NEAR làm tốt phần dễ dùng: gửi bằng tên, khoảng một giây là xong, phí gần như bằng không.",
          pts: [
            "Dịch vụ đổi tiền NEAR Intents đã xử lý hơn 40 tỷ USD.",
            "Nhóm sáng lập giỏi AI, hợp với lúc trợ lý AI bắt đầu tự trả tiền.",
            "Mức in thêm NEAR đang được giảm dần.",
          ],
        },
        en: {
          big: "Strengths",
          head: "Fast, cheap, easy to use, with plenty of real users.",
          line: "NEAR gets the easy part right: send by name, done in about a second, fees close to zero.",
          pts: [
            "The NEAR Intents swap service has handled over $40B.",
            "The founders are strong in AI, just as AI assistants start paying for things.",
            "The amount of new NEAR printed is being lowered step by step.",
          ],
        },
      },
      {
        scene: "minus",
        tone: RK,
        vi: {
          big: "Mặt yếu",
          head: "Tóm lại: NEAR gửi tiền tốt, nhưng còn nhiều điều chưa chắc.",
          line: "Giá lên xuống rất mạnh, thu nhập dựa nhiều vào một dịch vụ, và dịch vụ đó từng bị lấy mất tiền.",
          pts: [
            "Giá thấp hơn lúc cao nhất năm 2022 khoảng 87%.",
            "Khoảng 85% doanh thu đến từ NEAR Intents.",
            "Đã có lần nhóm làm NEAR vẫn thay đổi khi bỏ phiếu chưa đủ phiếu.",
          ],
          note: "Nội dung giáo dục, không phải lời khuyên đầu tư",
        },
        en: {
          big: "Weaknesses",
          head: "In short: NEAR sends money well, but a lot is still uncertain.",
          line: "The price swings hard, income leans on one service, and that service has been robbed.",
          pts: [
            "The price is about 87% below its 2022 high.",
            "About 85% of revenue comes from NEAR Intents.",
            "The NEAR team once made a change after a vote fell short.",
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
