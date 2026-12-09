/**
 * TRON — poster edition. One idea per screen: a giant word or number, a one-line
 * headline and a short plain-language line. Metaphor kept throughout: TRON is a
 * shared notebook ("the ledger") that gets a new page every 3 seconds.
 */
export type Theme = "red" | "ink" | "paper" | "teal" | "fire";
export type Deco =
  | "trx" | "usdt" | "pages" | "clock" | "dollar" | "quarters" | "exchange" | "letterT" | "check"
  | "empty" | "flame" | "lock" | "ring" | "ballot" | "down" | "rocket" | "gavel" | "crowd" | "snow"
  | "bar98" | "mint" | "chart" | "split";

export type Count = { to: number; dec?: number; pre?: string; suf?: string };
export type Poster = {
  big: string; // shown as-is (or as a counter when `count` is set)
  count?: Count;
  head: string;
  line: string;
  tag?: string; // "Name on your wallet: …"
  note?: string; // date / source line
  theme: Theme;
  deco: Deco;
};
export type Chapter = { label: string; accent: string; posters: Poster[] };
export type Book = {
  cover: { kicker: string; title: string; head: string; line: string; cta: string };
  chapters: Chapter[];
  ui: { menu: string; close: string; chapter: string; poster: string };
};

const RED = "#ef0027";
const TEAL = "#26a17b";
const FIRE = "#ff5a1f";

export const bookVi: Book = {
  cover: {
    kicker: "TRON · TRX · cho người mới",
    title: "TRON",
    head: "Con đường của đô la số.",
    line: "Rất nhiều USDT bạn rút từ sàn đang chạy trên con đường này. Cuộn xuống — 5 phút là hiểu.",
    cta: "Cuộn xuống",
  },
  ui: { menu: "Mục lục", close: "Đóng", chapter: "Chương", poster: "Trang" },
  chapters: [
    {
      label: "TRON là gì",
      accent: RED,
      posters: [
        {
          big: "1 cuốn sổ",
          head: "TRON là một cuốn sổ chung trên mạng.",
          line: "Hàng nghìn máy tính cùng giữ một cuốn sổ ghi ai gửi tiền cho ai. Không ai sửa lén được.",
          theme: "red",
          deco: "pages",
        },
        {
          big: "3 giây",
          count: { to: 3, suf: " giây" },
          head: "Cứ 3 giây, sổ có thêm một trang.",
          line: "Tiền bạn gửi được ghi vào trang mới nhất — nên tới nơi gần như ngay lập tức.",
          theme: "ink",
          deco: "clock",
        },
        {
          big: "TRX",
          head: "TRX là đồng tiền riêng của TRON.",
          line: "Dùng để trả phí ghi sổ, và để bầu ra những người được giữ sổ.",
          theme: "paper",
          deco: "trx",
        },
      ],
    },
    {
      label: "Thứ chạy nhiều nhất",
      accent: TEAL,
      posters: [
        {
          big: "1 USDT ≈ $1",
          head: "USDT là đô la số.",
          line: "Công ty Tether phát hành, giá luôn quanh 1 đô. Người ta dùng nó để giữ và chuyển đô la qua mạng.",
          theme: "teal",
          deco: "usdt",
        },
        {
          big: "$92,7 tỷ",
          count: { to: 92.7, dec: 1, pre: "$", suf: " tỷ" },
          head: "Lượng USDT đang nằm trên TRON.",
          line: "Nhiều hơn bất kỳ mạng nào khác, kể cả Ethereum.",
          note: "Đỉnh mới trong quý 3/2026",
          theme: "ink",
          deco: "dollar",
        },
        {
          big: "3 / 4",
          head: "Cứ 4 đô la số được chuyển đi, gần 3 đô đi qua TRON.",
          line: "Phần lớn là khoản nhỏ: hơn một nửa số lần chuyển USDT dưới 1.000 USD diễn ra trên TRON.",
          note: "Quý 3/2026 · khoảng 73% khối lượng chuyển stablecoin",
          theme: "paper",
          deco: "quarters",
        },
      ],
    },
    {
      label: "Gửi thử 100 USDT",
      accent: RED,
      posters: [
        {
          big: "TRC20",
          head: "Vy rút 100 USDT từ sàn để gửi cho Phong.",
          line: "Sàn hỏi: gửi qua mạng nào? Vy chọn TRON. Phong cũng phải nhận bằng TRON.",
          tag: "Trên sàn, TRON thường ghi là: TRC20",
          theme: "paper",
          deco: "exchange",
        },
        {
          big: "T",
          head: "Địa chỉ ví TRON luôn bắt đầu bằng chữ T.",
          line: "Chọn sai mạng hoặc gõ sai địa chỉ, tiền có thể mất luôn. Hãy gửi thử một khoản nhỏ trước.",
          theme: "red",
          deco: "letterT",
        },
        {
          big: "≈ 1 phút",
          head: "3 giây là tới. Khoảng 1 phút là chắc chắn.",
          line: "Sau khoảng 1 phút, giao dịch được chốt hẳn — không ai đảo ngược được, kể cả sàn.",
          theme: "ink",
          deco: "check",
        },
      ],
    },
    {
      label: "Phí — cái bẫy",
      accent: FIRE,
      posters: [
        {
          big: "0 TRX",
          head: "Gửi USDT, nhưng phí lại trả bằng TRX.",
          line: "Ví chỉ có USDT mà không có TRX thì không gửi đi được. Đây là lỗi người mới hay gặp nhất.",
          theme: "fire",
          deco: "empty",
        },
        {
          big: "≈ 6,5 TRX",
          count: { to: 6.5, dec: 1, pre: "≈ ", suf: " TRX" },
          head: "Mỗi lần gửi USDT bị đốt khoảng 6,5 TRX.",
          line: "Tức khoảng 2 USD. Gửi tới ví chưa từng nhận USDT thì tốn gấp đôi.",
          note: "Theo giá TRX cuối 11/2026 · phí đã giảm khoảng một nửa từ 8/2025",
          theme: "ink",
          deco: "flame",
        },
        {
          big: "Gần 0đ",
          head: "Muốn gửi gần như miễn phí? Khoá TRX.",
          line: "Khoá TRX trong ví, mỗi ngày mạng cấp cho bạn “xăng” để trả phí. TRX vẫn là của bạn; rút ra phải chờ 14 ngày.",
          tag: "Trên ví, “xăng” này tên là: Energy (Năng lượng)",
          theme: "paper",
          deco: "lock",
        },
      ],
    },
    {
      label: "Ai giữ sổ",
      accent: RED,
      posters: [
        {
          big: "27",
          count: { to: 27 },
          head: "Chỉ 27 máy được ghi sổ.",
          line: "Chúng thay phiên nhau: mỗi máy ghi một trang, rồi đến lượt máy kế tiếp.",
          theme: "red",
          deco: "ring",
        },
        {
          big: "1 TRX = 1 phiếu",
          head: "Người giữ TRX bầu ra 27 máy đó.",
          line: "Ai khoá càng nhiều TRX, phiếu càng nặng. Kết quả bầu cập nhật 6 giờ một lần.",
          theme: "paper",
          deco: "ballot",
        },
        {
          big: "−52%",
          count: { to: 52, pre: "−", suf: "%" },
          head: "27 máy này còn sửa được luật.",
          line: "Tháng 8/2025, họ bỏ phiếu giảm phí hơn một nửa. Quyết rất nhanh — vì quyền nằm trong tay ít người.",
          theme: "ink",
          deco: "down",
        },
      ],
    },
    {
      label: "Lịch sử",
      accent: RED,
      posters: [
        {
          big: "2017",
          head: "Justin Sun lập TRON, gọi vốn 70 triệu USD.",
          line: "Năm 2018 dự án bị tố sao chép tài liệu. Cùng năm, TRON chạy mạng riêng và mua lại BitTorrent.",
          theme: "paper",
          deco: "rocket",
        },
        {
          big: "2019",
          head: "USDT về TRON — và bùng nổ.",
          line: "Phí rẻ hơn Ethereum rất nhiều, nên các sàn dần chọn TRON để nạp và rút USDT.",
          theme: "ink",
          deco: "usdt",
        },
        {
          big: "$10 triệu",
          count: { to: 10, pre: "$", suf: " triệu" },
          head: "Bị Ủy ban Chứng khoán Mỹ kiện năm 2023, khép lại năm 2026.",
          line: "Một công ty liên quan Justin Sun nộp phạt 10 triệu USD, không nhận cũng không chối cáo buộc. Cuối 2026, một quỹ TRX lên sàn chứng khoán Mỹ.",
          note: "Vụ kiện khép lại 5/3/2026 · quỹ TRX giao dịch trên Cboe từ 24/11/2026",
          theme: "red",
          deco: "gavel",
        },
      ],
    },
    {
      label: "Rủi ro",
      accent: RED,
      posters: [
        {
          big: "Ít người",
          head: "Quyền lực nằm trong tay ít người.",
          line: "27 máy, chủ yếu do vài người giữ rất nhiều TRX bầu ra. Họ có thể đổi luật rất nhanh.",
          theme: "ink",
          deco: "crowd",
        },
        {
          big: "$450 triệu",
          count: { to: 450, pre: "$", suf: " triệu" },
          head: "USDT trên TRON có thể bị đóng băng.",
          line: "Tether và TRON đã khoá hơn 450 triệu USD dính tới tội phạm. Tốt khi bắt kẻ gian — nhưng nghĩa là tiền có thể bị chặn.",
          note: "Tính đến 5/2026",
          theme: "red",
          deco: "snow",
        },
        {
          big: "98%",
          count: { to: 98, suf: "%" },
          head: "TRON sống nhờ USDT.",
          line: "98% đô la số trên TRON là USDT. Nếu USDT gặp chuyện, hoặc người dùng chuyển sang mạng khác, TRON bị ảnh hưởng ngay.",
          theme: "paper",
          deco: "bar98",
        },
      ],
    },
    {
      label: "Đồng TRX",
      accent: RED,
      posters: [
        {
          big: "94,9 tỷ",
          count: { to: 94.9, dec: 1, suf: " tỷ" },
          head: "Có khoảng 94,9 tỷ TRX — không có giới hạn.",
          line: "Mỗi trang sổ mới sinh thêm TRX; phí thì đốt bớt TRX. Từ khi phí giảm, tổng số TRX lại tăng nhẹ.",
          note: "Quý 3/2026",
          theme: "paper",
          deco: "mint",
        },
        {
          big: "−30%",
          count: { to: 30, pre: "−", suf: "%" },
          head: "Giá TRX vẫn lên xuống mạnh.",
          line: "Đỉnh khoảng 0,44 USD (3/12/2024). Cuối tháng 11/2026 khoảng 0,31 USD — thấp hơn đỉnh khoảng 30%.",
          theme: "ink",
          deco: "chart",
        },
        {
          big: "Nhanh. Rẻ. Tập trung.",
          head: "Tóm lại: con đường đông nhất của đô la số.",
          line: "Nhanh, rẻ, rất nhiều người dùng — nhưng do một nhóm nhỏ điều hành. Hiểu kỹ trước khi gửi, và trước khi mua.",
          theme: "red",
          deco: "split",
        },
      ],
    },
  ],
};

export const bookEn: Book = {
  cover: {
    kicker: "TRON · TRX · for beginners",
    title: "TRON",
    head: "The road for digital dollars.",
    line: "A lot of the USDT you withdraw from an exchange travels on this road. Scroll down — five minutes is enough.",
    cta: "Scroll down",
  },
  ui: { menu: "Contents", close: "Close", chapter: "Chapter", poster: "Page" },
  chapters: [
    {
      label: "What TRON is",
      accent: RED,
      posters: [
        { big: "1 notebook", head: "TRON is one shared notebook online.", line: "Thousands of computers keep the same notebook of who sent money to whom. Nobody can quietly change it.", theme: "red", deco: "pages" },
        { big: "3 sec", count: { to: 3, suf: " sec" }, head: "Every 3 seconds, the notebook gets a new page.", line: "Your transfer goes on the newest page — so it arrives almost at once.", theme: "ink", deco: "clock" },
        { big: "TRX", head: "TRX is TRON's own coin.", line: "It pays the fee for writing in the notebook, and it elects who keeps the notebook.", theme: "paper", deco: "trx" },
      ],
    },
    {
      label: "What runs on it",
      accent: TEAL,
      posters: [
        { big: "1 USDT ≈ $1", head: "USDT is a digital dollar.", line: "Issued by a company called Tether, it stays at about one dollar. People use it to hold and send dollars online.", theme: "teal", deco: "usdt" },
        { big: "$92.7B", count: { to: 92.7, dec: 1, pre: "$", suf: "B" }, head: "That much USDT sits on TRON.", line: "More than on any other network, Ethereum included.", note: "A record in Q3 2026", theme: "ink", deco: "dollar" },
        { big: "3 / 4", head: "Of every 4 digital dollars sent, almost 3 travel on TRON.", line: "Mostly small amounts: more than half of USDT transfers under $1,000 happen on TRON.", note: "Q3 2026 · about 73% of stablecoin transfer volume", theme: "paper", deco: "quarters" },
      ],
    },
    {
      label: "Send 100 USDT",
      accent: RED,
      posters: [
        { big: "TRC20", head: "Vy withdraws 100 USDT to send to Phong.", line: "The exchange asks: which network? Vy picks TRON. Phong must receive on TRON too.", tag: "On exchanges, TRON is usually shown as: TRC20", theme: "paper", deco: "exchange" },
        { big: "T", head: "A TRON wallet address always starts with T.", line: "Wrong network or a typo in the address, and the money can be gone. Send a small test amount first.", theme: "red", deco: "letterT" },
        { big: "≈ 1 min", head: "Arrives in 3 seconds. Certain in about a minute.", line: "After about a minute the transfer is locked in — nobody can reverse it, not even the exchange.", theme: "ink", deco: "check" },
      ],
    },
    {
      label: "Fees — the trap",
      accent: FIRE,
      posters: [
        { big: "0 TRX", head: "You send USDT, but the fee is paid in TRX.", line: "A wallet with USDT but no TRX can't send anything. This is the most common beginner mistake.", theme: "fire", deco: "empty" },
        { big: "≈ 6.5 TRX", count: { to: 6.5, dec: 1, pre: "≈ ", suf: " TRX" }, head: "Each USDT transfer burns about 6.5 TRX.", line: "That is about $2. Sending to a wallet that has never held USDT costs twice as much.", note: "At the late-Nov 2026 TRX price · fees roughly halved in Aug 2025", theme: "ink", deco: "flame" },
        { big: "Almost $0", head: "Want to send almost free? Lock some TRX.", line: "Lock TRX in your wallet and the network gives you daily “fuel” to pay fees. The TRX stays yours; unlocking takes 14 days.", tag: "On your wallet, this “fuel” is called: Energy", theme: "paper", deco: "lock" },
      ],
    },
    {
      label: "Who keeps the notebook",
      accent: RED,
      posters: [
        { big: "27", count: { to: 27 }, head: "Only 27 computers may write in it.", line: "They take turns: each writes one page, then it's the next one's turn.", theme: "red", deco: "ring" },
        { big: "1 TRX = 1 vote", head: "TRX holders elect those 27.", line: "The more TRX you lock, the heavier your vote. Results update every 6 hours.", theme: "paper", deco: "ballot" },
        { big: "−52%", count: { to: 52, pre: "−", suf: "%" }, head: "The 27 can also change the rules.", line: "In Aug 2025 they voted to cut fees by more than half. Decisions are quick — because power sits with a few.", theme: "ink", deco: "down" },
      ],
    },
    {
      label: "History",
      accent: RED,
      posters: [
        { big: "2017", head: "Justin Sun starts TRON and raises $70 million.", line: "In 2018 the project is accused of copying documents. That year TRON launches its own network and buys BitTorrent.", theme: "paper", deco: "rocket" },
        { big: "2019", head: "USDT arrives on TRON — and takes off.", line: "Fees are far cheaper than on Ethereum, so exchanges increasingly use TRON for USDT deposits and withdrawals.", theme: "ink", deco: "usdt" },
        { big: "$10M", count: { to: 10, pre: "$", suf: "M" }, head: "Sued by the US SEC in 2023, settled in 2026.", line: "A Sun-linked company paid a $10 million penalty without admitting or denying the claims. In late 2026 a TRX fund listed on a US exchange.", note: "Case closed 5 Mar 2026 · TRX fund trading on Cboe since 24 Nov 2026", theme: "red", deco: "gavel" },
      ],
    },
    {
      label: "The risks",
      accent: RED,
      posters: [
        { big: "A few", head: "Power sits with a few people.", line: "27 computers, elected mostly by a handful of big TRX holders. They can change the rules quickly.", theme: "ink", deco: "crowd" },
        { big: "$450M", count: { to: 450, pre: "$", suf: "M" }, head: "USDT on TRON can be frozen.", line: "Tether and TRON have frozen more than $450 million linked to crime. Good for catching criminals — but it means money can be blocked.", note: "As of May 2026", theme: "red", deco: "snow" },
        { big: "98%", count: { to: 98, suf: "%" }, head: "TRON lives on USDT.", line: "98% of the digital dollars on TRON are USDT. If USDT runs into trouble, or users move elsewhere, TRON feels it at once.", theme: "paper", deco: "bar98" },
      ],
    },
    {
      label: "The TRX coin",
      accent: RED,
      posters: [
        { big: "94.9B", count: { to: 94.9, dec: 1, suf: "B" }, head: "About 94.9 billion TRX — with no limit.", line: "Every new page creates some TRX; fees burn some. Since fees were cut, the total has been growing slightly.", note: "Q3 2026", theme: "paper", deco: "mint" },
        { big: "−30%", count: { to: 30, pre: "−", suf: "%" }, head: "The TRX price still swings a lot.", line: "It peaked near $0.44 (3 Dec 2024). In late November 2026 it was about $0.31 — some 30% below the peak.", theme: "ink", deco: "chart" },
        { big: "Fast. Cheap. Centralised.", head: "In short: the busiest road for digital dollars.", line: "Fast, cheap and used by huge numbers of people — but run by a small group. Understand it before you send, and before you buy.", theme: "red", deco: "split" },
      ],
    },
  ],
};
