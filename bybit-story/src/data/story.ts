/**
 * Bybit 2025 — "Màn hình nói dối" (The Lying Screen), with the 72-hour clock for the chapters after the hack.
 * One idea all the way through: the page is split in two. The cream half is what people saw on their screens;
 * the dark half is what was really running underneath. Every picture is drawn twice, and an orange seam sweeps
 * across it while you read, uncovering the real version.
 * Character: anh Tuấn, an illustrative customer in Ho Chi Minh City who keeps a little ETH on Bybit.
 */
export type SceneKey =
  | "wallets" | "threeKeys" | "safeSite"
  | "download" | "cloud" | "trap"
  | "routine" | "ben" | "swap"
  | "drain" | "split53" | "price"
  | "live" | "queue" | "refill"
  | "fbi" | "wash" | "dark"
  | "bounty" | "recovered" | "court"
  | "clearSign" | "people" | "summary";

export type Side = { k: string; t: string };
export type Text = { big: string; head: string; line: string; seen: Side; real: Side; tag?: string };
/** the clock strip: when, and three gauges in % (null = not known / not started) */
export type Hud = { when: { vi: string; en: string }; fill: number | null; wash: number | null; back: number | null };
export type Screen = { scene: SceneKey; hud: Hud; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; date: { vi: string; en: string }; screens: Screen[] };

const W = (vi: string, en: string) => ({ vi, en });
const H = (vi: string, en: string, fill: number | null = null, wash: number | null = null, back: number | null = null): Hud => ({ when: W(vi, en), fill, wash, back });

export const cover = {
  vi: {
    kicker: "Sự kiện lớn · Sàn Bybit · 21/2/2025",
    head: "Két không bị phá. Màn hình đã nói dối.",
    line: "Ngày 21/2/2025, hacker Triều Tiên lấy khoảng 1,5 tỷ USD tiền ETH từ ví lạnh của sàn Bybit, vụ trộm tiền số lớn nhất từng ghi nhận. Chúng không bẻ khoá két. Chúng làm người ký nhìn thấy một lệnh, nhưng ký một lệnh khác.",
    why: "Vì sao nên quan tâm: dù bạn để tiền trên sàn hay tự giữ ví, câu hỏi không chỉ là \"két có chắc không\", mà còn là \"thứ mình thấy trước khi bấm ký có thật không\".",
    read: "Đọc khoảng 9 phút",
    big: "≈ 1,5 tỷ USD",
    bigNote: "bị lấy trong một lần ký",
    cta: "Cuộn xuống để kéo đường nối",
  },
  en: {
    kicker: "Big events · The Bybit exchange · 21 Feb 2025",
    head: "The vault wasn't broken. The screen lied.",
    line: "On 21 February 2025, North Korean hackers took about $1.5 billion of ETH from the Bybit exchange's cold wallet, the largest crypto theft on record. They didn't break the lock. They made the signers see one order and sign another.",
    why: "Why it matters: whether you leave money on an exchange or keep your own wallet, the question isn't only \"is the vault strong?\" but \"is what I see before I sign real?\"",
    read: "About a 9-minute read",
    big: "≈ $1.5 billion",
    bigNote: "taken with one signature",
    cta: "Scroll to pull the seam",
  },
};

export const chapters: Chapter[] = [
  {
    vi: "Két của sàn", en: "The exchange's vault", date: W("Trước tháng 2/2025", "Before Feb 2025"),
    screens: [
      {
        scene: "wallets", hud: H("Trước 2/2025", "Before Feb 2025"),
        vi: { big: "2 loại ví", head: "Sàn cất tiền khách vào hai loại ví.", line: "Ví ấm luôn nối mạng để trả các lệnh rút hằng ngày. Ví lạnh giữ phần lớn tiền, tách khỏi mạng, chỉ mở ra khi cần nạp thêm cho ví ấm.", seen: { k: "Anh Tuấn thấy", t: "Tài khoản Bybit của anh có 2 ETH, rút lúc nào cũng được." }, real: { k: "Thật ra", t: "ETH của anh nằm chung với tiền của mọi khách, phần lớn trong ví lạnh của sàn." }, tag: "Anh Tuấn là nhân vật minh hoạ." },
        en: { big: "2 wallets", head: "An exchange keeps your money in two kinds of wallet.", line: "A warm wallet stays online to pay everyday withdrawals. A cold wallet holds most of the money offline and is opened only to top up the warm one.", seen: { k: "Tuấn sees", t: "His Bybit account shows 2 ETH he can withdraw any time." }, real: { k: "In fact", t: "His ETH sits pooled with everyone else's, mostly in the exchange's cold wallet." }, tag: "Tuấn is an illustrative character." },
      },
      {
        scene: "threeKeys", hud: H("Trước 2/2025", "Before Feb 2025"),
        vi: { big: "3 chữ ký", head: "Mở két ETH cần ba người cùng ký.", line: "Mỗi lệnh chuyển tiền ra khỏi ví lạnh phải có ba người duyệt. Mỗi người ký bằng một máy ký nhỏ cầm tay, không nối mạng.", seen: { k: "Người ký thấy", t: "Lệnh hiện rõ trên màn hình máy tính: gửi đi đâu, bao nhiêu." }, real: { k: "Thật ra", t: "Máy ký nhỏ thường chỉ hiện một dãy mã dài. Ký mà không đọc được nội dung gọi là \"ký mù\"." }, tag: "Tên gọi: ví nhiều chữ ký (multisig); máy ký là ví cứng (hardware wallet)." },
        en: { big: "3 signatures", head: "Opening the ETH vault takes three people.", line: "Every transfer out of the cold wallet needs three approvals. Each signer uses a small handheld signing device that stays offline.", seen: { k: "Signers see", t: "The order laid out on the computer screen: where to, how much." }, real: { k: "In fact", t: "The small device often shows only a long string of code. Signing without reading it is called \"blind signing\"." }, tag: "Name: multisig wallet; the device is a hardware wallet." },
      },
      {
        scene: "safeSite", hud: H("Trước 2/2025", "Before Feb 2025"),
        vi: { big: "Safe", head: "Ba người duyệt lệnh trên cùng một trang web.", line: "Bybit dùng trang web của công ty Safe để soạn lệnh và gom chữ ký. Nhiều tổ chức lớn trong giới tiền số cũng dùng Safe.", seen: { k: "Người ký thấy", t: "Địa chỉ trang đúng là trang chính thức của Safe." }, real: { k: "Thật ra", t: "Phần mã tạo nên trang được tải từ kho lưu trữ đám mây của Safe. Ai sửa được kho đó thì sửa được thứ hiện ra." } },
        en: { big: "Safe", head: "All three approve on the same website.", line: "Bybit used the Safe company's website to prepare orders and collect signatures. Many large crypto organisations use Safe too.", seen: { k: "Signers see", t: "The address bar shows Safe's official site." }, real: { k: "In fact", t: "The page's code is loaded from Safe's cloud storage. Whoever can change that storage can change what appears." } },
      },
    ],
  },
  {
    vi: "Một tệp tải về", en: "One download", date: W("4/2 – 19/2/2025", "4–19 Feb 2025"),
    screens: [
      {
        scene: "download", hud: H("4/2/2025", "4 Feb 2025"),
        vi: { big: "4/2", head: "Một lập trình viên của Safe tải về một dự án lạ.", line: "Đó là một dự án lập trình mang tên kiểu \"trình mô phỏng đầu tư chứng khoán\". Nhiều khả năng anh bị dụ tải về. Từ đó, máy Mac của anh bị chiếm.", seen: { k: "Anh ấy thấy", t: "Một dự án bình thường, chạy thử cho biết." }, real: { k: "Thật ra", t: "Phần mềm gián điệp mở cửa cho hacker điều khiển máy từ xa." } },
        en: { big: "4 Feb", head: "A Safe developer downloads an unfamiliar project.", line: "It was a coding project with a name like \"stock investment simulator\". He was most likely tricked into it. From then on his Mac was compromised.", seen: { k: "He sees", t: "An ordinary project to try out." }, real: { k: "In fact", t: "Spyware that let the hackers control the machine remotely." } },
      },
      {
        scene: "cloud", hud: H("4/2 – 19/2/2025", "4–19 Feb 2025"),
        vi: { big: "15 ngày", head: "Hacker lặng lẽ mượn quyền của anh ấy.", line: "Từ chiếc máy đó, chúng lấy được phiên đăng nhập vào kho đám mây của Safe, đi vòng qua cả mã xác thực hai lớp.", seen: { k: "Safe thấy", t: "Mọi thứ vẫn chạy như thường, không có cảnh báo nào." }, real: { k: "Thật ra", t: "Hacker đã có quyền sửa các tệp tạo nên trang web Safe." } },
        en: { big: "15 days", head: "The hackers quietly borrow his access.", line: "From that machine they took his logged-in session to Safe's cloud storage, getting around even the two-step login code.", seen: { k: "Safe sees", t: "Everything running as normal, no alarms." }, real: { k: "In fact", t: "The hackers could now edit the files that make up Safe's website." } },
      },
      {
        scene: "trap", hud: H("19/2/2025", "19 Feb 2025"),
        vi: { big: "19/2", head: "Một đoạn mã độc được cài vào trang web.", line: "Đoạn mã chỉ nhắm vào ví của Bybit. Với mọi người dùng khác, trang Safe vẫn y như cũ. Nó nằm chờ lần Bybit chuyển tiền tiếp theo.", seen: { k: "Người dùng Safe thấy", t: "Trang quen thuộc, không có gì lạ." }, real: { k: "Thật ra", t: "Một cái bẫy chỉ bật lên khi đúng ví của Bybit mở trang." } },
        en: { big: "19 Feb", head: "Malicious code is planted in the website.", line: "The code targeted only Bybit's wallet. For every other user, Safe's site looked exactly the same. It waited for Bybit's next transfer.", seen: { k: "Safe users see", t: "The familiar page, nothing unusual." }, real: { k: "In fact", t: "A trap that springs only when Bybit's wallet opens the page." } },
      },
    ],
  },
  {
    vi: "Lúc ký tên", en: "The signing", date: W("21/2/2025", "21 Feb 2025"),
    screens: [
      {
        scene: "routine", hud: H("21/2/2025", "21 Feb 2025"),
        vi: { big: "30.000 ETH", head: "Một lần chuyển tiền thường lệ.", line: "Ngày 21/2/2025, Bybit chuẩn bị chuyển khoảng 30.000 ETH từ ví lạnh sang ví ấm, như vẫn thường làm.", seen: { k: "Người ký thấy", t: "Lệnh: gửi 30.000 ETH vào ví ấm của Bybit." }, real: { k: "Thật ra", t: "Màn hình này do đoạn mã độc vẽ ra." } },
        en: { big: "30,000 ETH", head: "A routine transfer.", line: "On 21 February 2025, Bybit set out to move about 30,000 ETH from the cold wallet to the warm one, as it often did.", seen: { k: "Signers see", t: "Order: send 30,000 ETH to Bybit's warm wallet." }, real: { k: "In fact", t: "That screen was drawn by the malicious code." } },
      },
      {
        scene: "ben", hud: H("21/2/2025", "21 Feb 2025"),
        vi: { big: "Người ký cuối", head: "Ba người đều kiểm tra. Ai cũng thấy đúng.", line: "CEO Ben Zhou ký cuối cùng. Ông kiểm tra địa chỉ trang web và địa chỉ nhận tiền: tất cả đều đúng.", seen: { k: "Ben Zhou thấy", t: "Trang chính thức của Safe, đúng ví nhận." }, real: { k: "Thật ra", t: "Dữ liệu gửi sang máy ký đã bị tráo. Ông nói mình đã không đọc kỹ trên máy ký." } },
        en: { big: "Last signer", head: "All three check. All three see it's right.", line: "CEO Ben Zhou signed last. He checked the website address and the receiving address: both looked right.", seen: { k: "Ben Zhou sees", t: "Safe's official site, the right destination." }, real: { k: "In fact", t: "The data sent to his signing device had been swapped. He said he didn't check it fully there." } },
      },
      {
        scene: "swap", hud: H("21/2/2025", "21 Feb 2025"),
        vi: { big: "1 chữ ký", head: "Thứ được ký: thay ổ khoá của két.", line: "Lệnh thật không chuyển 30.000 ETH nào. Nó thay bộ điều khiển của ví lạnh bằng bộ điều khiển của hacker.", seen: { k: "Màn hình hiện", t: "Chuyển vào ví ấm ✓" }, real: { k: "Lệnh thật", t: "Giao toàn quyền két cho hacker." } },
        en: { big: "1 signature", head: "What was signed: new locks on the vault.", line: "The real order didn't move 30,000 ETH. It replaced the cold wallet's controls with the hackers' own.", seen: { k: "The screen says", t: "Transfer to warm wallet ✓" }, real: { k: "The real order", t: "Hand full control of the vault to the hackers." } },
      },
    ],
  },
  {
    vi: "Két rỗng", en: "The empty vault", date: W("21/2/2025, tối giờ VN", "21 Feb 2025, evening"),
    screens: [
      {
        scene: "drain", hud: H("21/2 · T+0", "21 Feb · T+0", 0, 0, 0),
        vi: { big: "≈ 1,5 tỷ $", head: "Vài phút sau, két bị rút sạch.", line: "Hacker lấy 401.347 ETH cùng các loại ETH đang gửi lấy lãi, tổng khoảng 1,5 tỷ USD. Đây là vụ trộm tiền số lớn nhất từng ghi nhận.", seen: { k: "Bybit thấy", t: "Hoạt động lạ trong ví lạnh ETH, khoảng 12:30 giờ quốc tế (19:30 giờ Việt Nam)." }, real: { k: "Thật ra", t: "Chỉ một ví bị lấy. Các ví khác, gồm cả Bitcoin, vẫn an toàn." } },
        en: { big: "≈ $1.5 bn", head: "Minutes later, the vault is emptied.", line: "The hackers took 401,347 ETH plus ETH that was earning interest, about $1.5 billion in all, the largest crypto theft on record.", seen: { k: "Bybit sees", t: "Unusual activity in the ETH cold wallet around 12:30 UTC (19:30 in Vietnam)." }, real: { k: "In fact", t: "Only one wallet was hit. The others, Bitcoin included, were safe." } },
      },
      {
        scene: "split53", hud: H("21/2 · T+2 giờ", "21 Feb · T+2 h", 0, 0, 0),
        vi: { big: "53 ví", head: "Tiền bị chia nhỏ ngay lập tức.", line: "Chưa đầy hai giờ sau, khoảng 1,3 tỷ USD đã được chuyển ra 53 địa chỉ ví khác.", seen: { k: "Ai cũng thấy", t: "Sổ ghi chung là công khai: ai cũng lần theo được từng ví." }, real: { k: "Thật ra", t: "Chia nhỏ để rửa dần, khiến không ai chặn được tất cả cùng lúc." } },
        en: { big: "53 wallets", head: "The money is split up at once.", line: "Within two hours, about $1.3 billion had been moved out to 53 other addresses.", seen: { k: "Everyone sees", t: "The shared ledger is public: anyone can follow each wallet." }, real: { k: "In fact", t: "Splitting it up means nobody can block it all at once." } },
      },
      {
        scene: "price", hud: H("22/2 · T+7 giờ", "22 Feb · T+7 h", 0, 0, 0),
        vi: { big: "−7%", head: "Giá ETH rơi ngay trong đêm.", line: "Trong 7 giờ sau vụ hack, giá ETH giảm hơn 7%, từ 2.831 xuống 2.629 USD.", seen: { k: "Người giữ ETH thấy", t: "Giá tụt, nhiều người lo chính mạng Ethereum bị phá." }, real: { k: "Thật ra", t: "Mạng Ethereum vẫn chạy bình thường. Lỗ hổng nằm ở cách sàn duyệt lệnh." } },
        en: { big: "−7%", head: "ETH's price drops that night.", line: "In the seven hours after the hack, ETH fell more than 7%, from $2,831 to $2,629.", seen: { k: "ETH holders see", t: "The price falling; many fear Ethereum itself was broken." }, real: { k: "In fact", t: "Ethereum kept running normally. The weak point was how the exchange approved orders." } },
      },
    ],
  },
  {
    vi: "72 giờ không đóng cửa", en: "72 hours, doors open", date: W("21/2 – 24/2/2025", "21–24 Feb 2025"),
    screens: [
      {
        scene: "live", hud: H("21/2 · vài giờ sau", "21 Feb · hours later", 0, 0, 0),
        vi: { big: "Lên sóng", head: "CEO phát trực tiếp, nói thẳng chuyện gì xảy ra.", line: "Chỉ vài giờ sau vụ hack, Ben Zhou lên sóng trực tiếp giải thích sự việc và nói việc rút tiền không bị khoá.", seen: { k: "Khách nghe", t: "Bybit vẫn đủ khả năng chi trả, kể cả khi không lấy lại được khoản bị mất." }, real: { k: "Thật ra", t: "Sàn đủ tài sản, nhưng thiếu chính ETH để trả cho người muốn rút ETH." } },
        en: { big: "On air", head: "The CEO goes live and says what happened.", line: "Within hours of the hack, Ben Zhou streamed live to explain it and said withdrawals were not frozen.", seen: { k: "Customers hear", t: "Bybit can pay everyone even if the loss is never recovered." }, real: { k: "In fact", t: "It had enough assets overall, but not enough ETH itself to pay people withdrawing ETH." } },
      },
      {
        scene: "queue", hud: H("22/2 · T+10 giờ", "22 Feb · T+10 h", null, 0, 0),
        vi: { big: "350.000", head: "Một đêm, hơn 350.000 lệnh rút tiền.", line: "Khách đổ xô rút tiền. Sau 10 tiếng, 99,994% số lệnh đã được trả xong.", seen: { k: "Anh Tuấn thấy", t: "Anh bấm rút 2 ETH lúc 21 giờ, lo không biết tiền có về không." }, real: { k: "Thật ra", t: "Lệnh của anh nằm trong số được trả ngay trong đêm (ví dụ minh hoạ)." } },
        en: { big: "350,000", head: "One night, over 350,000 withdrawals.", line: "Customers rushed to withdraw. Ten hours later, 99.994% of the requests had been paid.", seen: { k: "Tuấn sees", t: "He asks to withdraw 2 ETH at 9 pm, unsure it will arrive." }, real: { k: "In fact", t: "His request is among those paid that night (an illustrative example)." } },
      },
      {
        scene: "refill", hud: H("24/2 · T+72 giờ", "24 Feb · T+72 h", 100, null, 3),
        vi: { big: "72 giờ", head: "Ba ngày sau, két ETH đầy trở lại.", line: "Bybit vay ETH từ đối tác và nhận các khoản nạp lớn. Ngày 24/2, một bên kiểm toán xác nhận sàn có đủ tài sản trả khách theo tỉ lệ 1:1.", seen: { k: "Khách thấy", t: "Bitget cho vay 40.000 ETH; Galaxy Digital, FalconX, Wintermute góp tiền khẩn cấp." }, real: { k: "Thật ra", t: "Bybit tự gánh khoản mất. Khách không mất tiền, nhưng số bị lấy vẫn nằm ở chỗ hacker." } },
        en: { big: "72 hours", head: "Three days later, the ETH vault is full again.", line: "Bybit borrowed ETH from partners and took in large deposits. On 24 Feb an auditor confirmed it held enough to repay customers one for one.", seen: { k: "Customers see", t: "Bitget lent 40,000 ETH; Galaxy Digital, FalconX and Wintermute sent emergency funds." }, real: { k: "In fact", t: "Bybit absorbed the loss itself. Customers lost nothing, but the stolen money stayed with the hackers." } },
      },
    ],
  },
  {
    vi: "10 ngày rửa tiền", en: "Ten days of laundering", date: W("26/2 – 4/3/2025", "26 Feb – 4 Mar 2025"),
    screens: [
      {
        scene: "fbi", hud: H("26/2 · T+5 ngày", "26 Feb · T+5 d", 100, 29, 3),
        vi: { big: "Triều Tiên", head: "FBI: thủ phạm là nhóm hacker của Triều Tiên.", line: "Ngày 26/2/2025, FBI xác nhận nhóm TraderTraitor, còn gọi là Lazarus, đứng sau vụ này. Cùng ngày, Safe và Bybit công bố kết quả điều tra.", seen: { k: "Thế giới thấy", t: "Một nhóm hacker có nhà nước đứng sau, rất kiên nhẫn." }, real: { k: "Thật ra", t: "Năm 2025, Triều Tiên lấy khoảng 2 tỷ USD tiền số. Riêng vụ Bybit chiếm phần lớn." } },
        en: { big: "North Korea", head: "FBI: a North Korean hacking group did it.", line: "On 26 Feb 2025 the FBI named the group TraderTraitor, also known as Lazarus. The same day, Safe and Bybit published their findings.", seen: { k: "The world sees", t: "A patient hacking team with a state behind it." }, real: { k: "In fact", t: "North Korea stole about $2 billion in crypto in 2025. Bybit was most of it." } },
      },
      {
        scene: "wash", hud: H("4/3 · T+10 ngày", "4 Mar · T+10 d", 100, 100, 3),
        vi: { big: "10 ngày", head: "Toàn bộ ETH bị \"rửa\" trong 10 ngày.", line: "Hacker đổi ETH sang Bitcoin qua các dịch vụ đổi tiền giữa các mạng, nhiều nhất là THORChain. Ngày 4/3, ví của chúng đã trống.", seen: { k: "Ai cũng thấy", t: "Từng lần đổi đều hiện công khai trên sổ chung." }, real: { k: "Thật ra", t: "83% đã thành Bitcoin, rải ra 6.954 ví khác nhau." }, tag: "Tên gọi: THORChain, một dịch vụ đổi tiền giữa các mạng." },
        en: { big: "10 days", head: "All the ETH is \"laundered\" in ten days.", line: "The hackers swapped ETH for Bitcoin through services that swap between networks, mostly THORChain. By 4 March their wallets were empty.", seen: { k: "Everyone sees", t: "Every swap shows up on the public ledger." }, real: { k: "In fact", t: "83% became Bitcoin, scattered over 6,954 wallets." }, tag: "Name: THORChain, a cross-network swap service." },
      },
      {
        scene: "dark", hud: H("4/3 · T+10 ngày", "4 Mar · T+10 d", 100, 100, 3),
        vi: { big: "20%", head: "Một phần tiền đi vào chỗ tối.", line: "Khoảng 79.655 ETH đi qua eXch, một dịch vụ đổi tiền gần như không hỏi danh tính. Khoảng 20% số bị lấy không còn lần theo được.", seen: { k: "eXch nói", t: "Họ không cố ý giúp hacker rửa tiền." }, real: { k: "Thật ra", t: "Lúc đó mới khoảng 3% số tiền bị chặn lại." } },
        en: { big: "20%", head: "Part of the money goes dark.", line: "About 79,655 ETH went through eXch, a swap service that barely asks who you are. About 20% of the loot could no longer be traced.", seen: { k: "eXch says", t: "It did not knowingly help launder the money." }, real: { k: "In fact", t: "At that point only about 3% had been frozen." } },
      },
    ],
  },
  {
    vi: "Truy đuổi", en: "The chase", date: W("2025 – 2026", "2025 – 2026"),
    screens: [
      {
        scene: "bounty", hud: H("3/2025", "Mar 2025", 100, 100, 3),
        vi: { big: "10%", head: "Treo thưởng cho ai giúp chặn tiền.", line: "Bybit lập trang LazarusBounty: người lần ra tiền nhận 5%, bên đóng băng nhận 5%. Nếu lấy lại hết, tiền thưởng có thể tới 140 triệu USD.", seen: { k: "Thợ săn thấy", t: "Đợt đầu, 5 người đã nhận tổng cộng 4,2 triệu USD." }, real: { k: "Thật ra", t: "Thưởng chỉ trả khi tiền bị chặn lại, mà phần lớn đã đi quá xa." } },
        en: { big: "10%", head: "A reward for anyone who helps stop the money.", line: "Bybit set up LazarusBounty: 5% to whoever traces funds, 5% to whoever freezes them, up to $140 million if everything were recovered.", seen: { k: "Hunters see", t: "In the first round, five people shared $4.2 million." }, real: { k: "In fact", t: "Rewards are paid only when money is stopped, and most of it was already far away." } },
      },
      {
        scene: "recovered", hud: H("8/2026", "Aug 2026", 100, 100, 5),
        vi: { big: "≈ 5%", head: "Lấy lại được khoảng 5%.", line: "Tới tháng 8/2026, Bybit đã thu hồi 48,4 triệu USD. Thêm 30,5 triệu USD đang bị phong toả ở hơn 28 sàn và đơn vị giữ tiền.", seen: { k: "Nghe thì nhiều", t: "Gần 79 triệu USD đã thu hồi hoặc bị giữ lại." }, real: { k: "Thật ra", t: "Khoảng 1,4 tỷ USD còn lại coi như không về." } },
        en: { big: "≈ 5%", head: "About 5% comes back.", line: "By August 2026 Bybit had recovered $48.4 million. Another $30.5 million was frozen at more than 28 exchanges and custodians.", seen: { k: "Sounds like a lot", t: "Nearly $79 million recovered or held." }, real: { k: "In fact", t: "The other $1.4 billion or so is effectively gone." } },
      },
      {
        scene: "court", hud: H("8/2026", "Aug 2026", 100, 100, 5),
        vi: { big: "Ra toà", head: "Bybit kiện Triều Tiên tại toà án Mỹ.", line: "Đơn kiện nộp ở toà liên bang tại Washington, D.C. Thẩm phán ra lệnh phong toả những khoản tiền bị lấy đã tìm thấy, trong lúc vụ kiện tiếp diễn.", seen: { k: "Toà nhận định", t: "Bybit nhiều khả năng thắng kiện." }, real: { k: "Thật ra", t: "Lệnh phong toả chỉ chạm tới người trung gian giữ tiền. Triều Tiên không có tài sản ở Mỹ để thu." } },
        en: { big: "In court", head: "Bybit sues North Korea in a US court.", line: "The suit was filed in federal court in Washington, D.C. A judge froze the stolen funds that have been found while the case goes on.", seen: { k: "The court found", t: "Bybit is likely to win its case." }, real: { k: "In fact", t: "The freeze reaches middlemen holding the money. North Korea has no US assets to seize." } },
      },
    ],
  },
  {
    vi: "Bài học", en: "Lessons", date: W("Tháng 12/2026", "Dec 2026"),
    screens: [
      {
        scene: "clearSign", hud: H("12/2026", "Dec 2026", 100, 100, 5),
        vi: { big: "Đừng ký mù", head: "Màn hình máy tính có thể nói dối.", line: "Trang web có thể bị sửa. Màn hình nhỏ trên máy ký cầm tay mới là chỗ khó làm giả. Nếu nó chỉ hiện dãy mã không đọc được, đừng ký.", seen: { k: "Màn hình lớn", t: "Đúng trang, đúng ví nhận, đúng số tiền." }, real: { k: "Máy ký", t: "Phải đọc được đúng nội dung đó trên máy ký trước khi bấm." } },
        en: { big: "Don't sign blind", head: "A computer screen can lie.", line: "A website can be altered. The small screen on a handheld signing device is much harder to fake. If it shows only unreadable code, don't sign.", seen: { k: "Big screen", t: "Right site, right destination, right amount." }, real: { k: "Signing device", t: "You must be able to read the same thing there before you press." } },
      },
      {
        scene: "people", hud: H("12/2026", "Dec 2026", 100, 100, 5),
        vi: { big: "1 người", head: "Hacker vào bằng con người, không bằng máy móc.", line: "Cửa vào chỉ là một lập trình viên chạy nhầm một tệp. Hacker Triều Tiên còn hay cài người vào làm việc trong các công ty tiền số.", seen: { k: "Trông như", t: "Một dự án vô hại, một đồng nghiệp bình thường." }, real: { k: "Với bạn", t: "Đừng mở tệp hay cài ứng dụng do người lạ gửi, dù lời mời hấp dẫn đến đâu." } },
        en: { big: "1 person", head: "The hackers got in through a person, not a machine.", line: "The way in was one developer running the wrong file. North Korean hackers also place their own people in jobs at crypto companies.", seen: { k: "It looks like", t: "A harmless project, an ordinary colleague." }, real: { k: "For you", t: "Don't open files or install apps a stranger sends, however tempting the offer." } },
      },
      {
        scene: "summary", hud: H("12/2026", "Dec 2026", 100, 100, 5),
        vi: { big: "Tóm lại", head: "Sàn sống sót. Tiền bị lấy thì không về.", line: "Mặt tốt: Bybit nói thật, không khoá rút tiền, bù đủ trong 3 ngày. Mặt xấu: chỉ một phần mềm bên ngoài bị chiếm là đủ mất 1,5 tỷ USD.", seen: { k: "Với khách", t: "Số dư giữ nguyên, rút tiền như thường." }, real: { k: "Với cả ngành", t: "Két chắc đến mấy cũng thua một màn hình nói dối." } },
        en: { big: "In short", head: "The exchange survived. The money didn't come back.", line: "The good: Bybit was open, kept withdrawals running and refilled the gap in three days. The bad: one compromised outside tool was enough to lose $1.5 billion.", seen: { k: "For customers", t: "Balances intact, withdrawals as usual." }, real: { k: "For the industry", t: "The strongest vault loses to a lying screen." } },
      },
    ],
  },
];

export const ui = {
  vi: {
    menu: "Nhật ký ký lệnh",
    close: "Đóng",
    cover: "Trang bìa",
    chapter: "Chương",
    seen: "Đã thấy",
    real: "Thật ra",
    fill: "Két ETH đã bù",
    wash: "ETH hacker đã rửa",
    back: "Lấy lại được",
    notStarted: "đồng hồ chưa chạy",
    unknown: "đang vay",
    clock: "Đồng hồ",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote: "Con số nào thay đổi theo thời gian đều ghi kèm mốc. Những gì cơ quan điều tra, toà án hoặc chính Bybit và Safe công bố được ghi theo nguồn đó; những gì là ví dụ minh hoạ được ghi rõ.",
    accessed: "truy cập",
    disclaimerTitle: "Lưu ý",
    disclaimer: "Đây là nội dung giáo dục, không phải lời khuyên đầu tư. Trang không dự đoán giá và không khuyên mua, bán hay dùng sàn nào. Anh Tuấn là nhân vật minh hoạ; số tiền và giờ rút của anh là ví dụ.",
    reduced: "Bạn đang bật chế độ giảm chuyển động, nên đường nối đứng yên ở giữa và các hình hiện ở trạng thái cuối.",
    credits: "Logo Bybit, logo Safe và hình minh hoạ Ben Zhou do người biên tập cung cấp. Các hình còn lại vẽ riêng cho trang này.",
    backToTop: "Về đầu trang",
    closing: "Thứ bạn thấy ≠ thứ bạn ký",
  },
  en: {
    menu: "Signing log",
    close: "Close",
    cover: "Cover",
    chapter: "Chapter",
    seen: "What was shown",
    real: "What was real",
    fill: "ETH gap refilled",
    wash: "Hacker ETH laundered",
    back: "Recovered",
    notStarted: "clock not started",
    unknown: "borrowing",
    clock: "Clock",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Any number that changes over time carries a date. What investigators, courts, Bybit or Safe announced is attributed to them; illustrative examples are marked as such.",
    accessed: "accessed",
    disclaimerTitle: "Note",
    disclaimer: "This is educational content, not investment advice. It does not predict prices or recommend buying, selling or using any exchange. Tuấn is an illustrative character; his amount and withdrawal time are an example.",
    reduced: "You have reduced motion on, so the seam stays in the middle and pictures show their final state.",
    credits: "The Bybit logo, Safe logo and illustration of Ben Zhou were supplied by the editor. All other pictures were drawn for this page.",
    backToTop: "Back to top",
    closing: "What you see ≠ what you sign",
  },
};
