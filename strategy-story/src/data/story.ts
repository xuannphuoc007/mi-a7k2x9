import type { L } from "@/lib/i18n";

export type Detail = { h: L; t: L; tone?: "debt" | "pref" | "common" | "ok" | "bad" | "warn" };
export type Shot = { id: string; slate: L; btc?: L; big: L; title: L; text: L; details: [Detail, Detail, Detail] };
export type Chapter = { name: L; bridge: L; color: string; shots: [Shot, Shot, Shot] };

const l = (vi: string, en: string): L => ({ vi, en });
const d = (hv: string, he: string, tv: string, te: string, tone?: Detail["tone"]): Detail => ({ h: l(hv, he), t: l(tv, te), tone });

export const chapters: Chapter[] = [
  {
    name: l("Công ty này là ai?", "Who is this company?"),
    bridge: l("Chiều muộn cuối năm 2026. Cả phố tài chính nhìn về một toà nhà.", "Late afternoon, end of 2026. The whole financial district is staring at one building."),
    color: "#e8590c",
    shots: [
      {
        id: "tower",
        slate: l("Tháng 12/2026", "December 2026"),
        btc: l("Bitcoin: khoảng 48.900 USD", "Bitcoin: about $48,900"),
        big: l("855.000 bitcoin", "855,000 bitcoin"),
        title: l("Một công ty ôm 4% số bitcoin của thế giới", "One company holds 4% of all bitcoin"),
        text: l("Tên công ty là Strategy. Họ gom bitcoin từ năm 2020 và gần như chỉ mua, rất ít khi bán.", "The company is called Strategy. It has been collecting bitcoin since 2020: it keeps buying and rarely sells."),
        details: [
          d("Tên cũ", "Old name", "MicroStrategy, lập năm 1989. Mã cổ phiếu trên sàn Mỹ là MSTR.", "MicroStrategy, founded in 1989. Its US stock ticker is MSTR."),
          d("Người cầm lái", "Who leads it", "Michael Saylor, chủ tịch điều hành, người đưa công ty vào con đường bitcoin.", "Michael Saylor, executive chairman, who put the company on the bitcoin road."),
          d("Giá đã mua", "What it paid", "Trung bình 75.340 USD mỗi bitcoin, tổng cộng 64,4 tỷ USD.", "$75,340 per bitcoin on average, $64.4 billion in total."),
        ],
      },
      {
        id: "office",
        slate: l("Bên trong công ty", "Inside the company"),
        btc: l("Bitcoin: khoảng 48.900 USD", "Bitcoin: about $48,900"),
        big: l("0,5 tỷ và 42 tỷ USD", "$0.5bn vs $42bn"),
        title: l("Phần mềm là nghề cũ, bitcoin mới là chuyện chính", "Software is the old job, bitcoin is the real story"),
        text: l("Mảng phần mềm thu khoảng 0,5 tỷ USD một năm. Kho bitcoin trị giá gần 42 tỷ USD.", "The software business brings in about $0.5 billion a year. The bitcoin pile is worth almost $42 billion."),
        details: [
          d("Mua cổ phiếu này là mua gì?", "What do you buy with this stock?", "Phần lớn là mua bitcoin qua tay công ty, không phải mua phần mềm.", "Mostly bitcoin held by a company, not a software business."),
          d("Vì sao có người mua?", "Why do people buy it?", "Mua cổ phiếu thì dễ, không phải tự giữ bitcoin.", "Buying a stock is easy, and you do not have to look after bitcoin yourself."),
          d("Điểm phải nhớ", "Keep in mind", "Bitcoin cất trong kho không sinh ra tiền. Muốn có tiền trả hoá đơn thì phải bán.", "Stored bitcoin earns nothing. To get cash for bills, you have to sell it.", "warn"),
        ],
      },
      {
        id: "three",
        slate: l("Lần theo dòng tiền", "Follow the money"),
        big: l("3 nhóm người góp tiền", "3 groups put up the money"),
        title: l("Tiền mua bitcoin lấy từ đâu ra?", "Where does the bitcoin money come from?"),
        text: l("Lần theo dòng tiền thì phần lớn là tiền của ba nhóm người này. Mỗi nhóm có một màu riêng suốt bộ phim.", "Follow the money and most of it comes from these three groups. Each keeps its own colour throughout the film."),
        details: [
          d("Chủ nợ", "Lenders", "Cho công ty vay. Được trả trước tiên.", "They lend to the company. They are paid back first.", "debt"),
          d("Người góp tiền lấy cổ tức", "Income investors", "Góp tiền để được chia tiền đều đặn (gọi là cổ tức). Được trả thứ hai.", "They put in money to get regular payouts, called dividends. They are paid second.", "pref"),
          d("Cổ đông thường", "Ordinary shareholders", "Người mua cổ phiếu MSTR. Lời thì được nhiều nhất, lỗ thì mất trước tiên.", "They buy MSTR stock. They gain the most, and lose first.", "common"),
        ],
      },
    ],
  },
  {
    name: l("Canh bạc đầu tiên", "The first bet"),
    bridge: l("Để hiểu toà nhà đó, phải quay lại một phòng họp sáu năm trước.", "To understand that building, go back to a meeting room six years earlier."),
    color: "#0c8a83",
    shots: [
      {
        id: "meeting",
        slate: l("11/8/2020", "Aug 11, 2020"),
        btc: l("Bitcoin: khoảng 12.000 USD", "Bitcoin: about $12,000"),
        big: l("250 triệu USD", "$250 million"),
        title: l("Công ty đem tiền để dành đi mua bitcoin", "The company puts its savings into bitcoin"),
        text: l("Ngày 11/8/2020, công ty báo đã mua 21.454 bitcoin. Khi đó gần như chưa công ty lớn nào dám làm vậy.", "On August 11, 2020 it announced it had bought 21,454 bitcoin. Hardly any listed company had dared to do that."),
        details: [
          d("Tiền của ai?", "Whose money?", "Lần đầu là tiền dư của chính công ty, chưa phải đi vay.", "The first time it was the company's own spare cash, not borrowed."),
          d("Lớn cỡ nào?", "How big?", "Cả công ty lúc đó chỉ đáng giá khoảng 1,2 tỷ USD.", "The entire company was worth only about $1.2 billion then."),
          d("Sau đó", "What came next", "Hết tiền dư, công ty bắt đầu vay và bán cổ phiếu để mua thêm.", "Once the spare cash was used, it began borrowing and selling stock to buy more."),
        ],
      },
      {
        id: "melting",
        slate: l("Năm 2020", "2020"),
        btc: l("Bitcoin: khoảng 12.000 USD", "Bitcoin: about $12,000"),
        big: l("Tiền mặt đang “tan”", "Cash was “melting”"),
        title: l("Vì sao không để tiền trong ngân hàng?", "Why not leave the money in the bank?"),
        text: l("Công ty sợ đồng đô la mất giá dần vì tiền được bơm ra quá nhiều trong dịch Covid. Họ tin bitcoin giữ giá tốt hơn.", "The company feared the dollar would slowly lose value as huge amounts were pumped out during Covid. It believed bitcoin would hold up better."),
        details: [
          d("Điều họ tin", "What it believed", "Bitcoin có hạn, chỉ 21 triệu đồng, không ai in thêm được.", "Bitcoin is limited to 21 million coins, and no one can print more."),
          d("Điều họ chấp nhận", "What it accepted", "Giá bitcoin có thể giảm hơn một nửa chỉ trong một năm.", "The price of bitcoin can more than halve within a year.", "warn"),
          d("Khác gửi tiết kiệm", "Not like savings", "Không có lãi, và không ai bảo đảm số tiền gốc.", "It pays no interest, and nobody guarantees the original amount."),
        ],
      },
      {
        id: "nightcall",
        slate: l("14/6/2022 · Nửa đêm", "June 14, 2022 · Midnight"),
        btc: l("Bitcoin: có lúc dưới 21.000 USD", "Bitcoin: briefly below $21,000"),
        big: l("Khoản vay 205 triệu USD", "A $205 million loan"),
        title: l("Lần đầu tiên công ty suýt bị gọi nợ", "The first time lenders nearly came calling"),
        text: l("Giống như cầm đồ: công ty đưa bitcoin làm tin để vay tiền. Bitcoin mất giá quá nhiều thì phải đưa thêm ngay.", "It worked like a pawnshop: bitcoin was handed over as security. If its price fell too far, more had to be added at once."),
        details: [
          d("Vạch nguy hiểm", "Danger line", "Khoảng 21.000 USD mỗi bitcoin. Đêm đó giá đã chạm tới.", "About $21,000 per bitcoin. That night the price touched it.", "bad"),
          d("Thoát thế nào?", "How it escaped", "Công ty còn nhiều bitcoin chưa cầm cố, rồi trả xong nợ vào tháng 3/2023.", "It still had plenty of bitcoin that was not pawned, and it paid the loan off in March 2023.", "ok"),
          d("Bài học", "The lesson", "Số nợ lớn hiện nay không cầm cố bitcoin nữa.", "Today's large debts are no longer backed by pawned bitcoin.", "ok"),
        ],
      },
    ],
  },
  {
    name: l("Cỗ máy in cổ phiếu", "The stock-printing machine"),
    bridge: l("Thoát nạn rồi, công ty tìm ra một cách kiếm bitcoin mạnh hơn nhiều.", "Having escaped, the company found a far more powerful way to collect bitcoin."),
    color: "#b86a00",
    shots: [
      {
        id: "press",
        slate: l("Ví dụ dễ hiểu · Bước 1", "Simple example · Step 1"),
        big: l("100 đô bán được 200 đô", "$100 sells for $200"),
        title: l("Bước 1: bán cổ phiếu khi nó đang đắt", "Step 1: sell stock while it is expensive"),
        text: l("Mỗi cổ phiếu chỉ có 1 đô bitcoin đứng sau, nhưng người ta trả tới 2 đô. Công ty in thêm cổ phiếu và bán ra.", "Each share has only $1 of bitcoin behind it, yet people pay $2. So the company prints new shares and sells them."),
        details: [
          d("Lúc đầu", "At the start", "Công ty có 100 cổ phiếu và 100 đô bitcoin.", "The company has 100 shares and $100 of bitcoin."),
          d("In thêm", "Printing more", "Bán 50 cổ phiếu mới, mỗi cái 2 đô, thu về 100 đô.", "It sells 50 new shares at $2 each and collects $100."),
          d("Vì sao họ trả đắt?", "Why pay extra?", "Họ tin công ty sẽ gom được ngày càng nhiều bitcoin.", "They trust the company to gather more and more bitcoin."),
        ],
      },
      {
        id: "buying",
        slate: l("Ví dụ dễ hiểu · Bước 2", "Simple example · Step 2"),
        big: l("1 đô thành 1,33 đô", "$1 becomes $1.33"),
        title: l("Bước 2: lấy tiền đó mua thêm bitcoin", "Step 2: use that money to buy more bitcoin"),
        text: l("Giờ công ty có 200 đô bitcoin chia cho 150 cổ phiếu. Phần bitcoin của mỗi cổ phiếu lại to ra.", "Now there is $200 of bitcoin shared by 150 shares. Each share's slice of bitcoin has grown."),
        details: [
          d("Trước", "Before", "100 đô chia 100 cổ phiếu: mỗi cái 1 đô bitcoin.", "$100 over 100 shares: $1 of bitcoin each."),
          d("Sau", "After", "200 đô chia 150 cổ phiếu: mỗi cái 1,33 đô bitcoin.", "$200 over 150 shares: $1.33 of bitcoin each.", "ok"),
          d("Ai được lợi?", "Who gains?", "Người đã có cổ phiếu từ trước. Phần lợi này do người mua sau trả giá đắt.", "Existing shareholders. The gain comes from new buyers who paid extra.", "common"),
        ],
      },
      {
        id: "loop",
        slate: l("Ví dụ dễ hiểu · Bước 3", "Simple example · Step 3"),
        big: l("Rồi làm lại từ đầu", "Then start again"),
        title: l("Bước 3: càng lên càng mua, càng mua càng lên", "Step 3: rising feeds buying, buying feeds rising"),
        text: l("Bitcoin lên thì cổ phiếu càng được ưa chuộng, công ty lại in và bán tiếp. Đây là lý do nó từng mạnh đến vậy.", "When bitcoin rises, the stock gets even more popular, so the company prints and sells again. This is why it became so strong."),
        details: [
          d("Nhiên liệu", "The fuel", "Niềm tin. Người mua chịu trả 2 đô cho thứ chỉ có 1 đô bitcoin bên trong.", "Belief. Buyers pay $2 for something with only $1 of bitcoin inside."),
          d("Điều kiện", "The condition", "Cổ phiếu phải bán được đắt hơn số bitcoin bên trong. Không thì máy dừng.", "The stock must cost more than its bitcoin. If not, the machine stops.", "warn"),
          d("Mặt trái", "The flip side", "Giá rơi thì vòng này quay ngược, và cũng nhanh như vậy.", "When prices fall the loop runs backwards, just as fast.", "bad"),
        ],
      },
    ],
  },
  {
    name: l("Thời hoàng kim", "The golden years"),
    bridge: l("Bitcoin tăng vọt, cỗ máy chạy hết công suất. Cả phố đổ xô vào.", "Bitcoin soars and the machine runs flat out. The whole Street rushes in."),
    color: "#1c8a50",
    shots: [
      {
        id: "floor",
        slate: l("20/11/2024", "Nov 20, 2024"),
        btc: l("Bitcoin: khoảng 94.000 USD", "Bitcoin: about $94,000"),
        big: l("473,83 USD", "$473.83"),
        title: l("Cổ phiếu lập đỉnh, cả sàn chỉ nhìn một mã", "The stock hits its peak and everyone watches one ticker"),
        text: l("Ngày 20/11/2024, đây là cổ phiếu được mua bán nhiều tiền nhất nước Mỹ, vượt cả Tesla.", "On November 20, 2024 more money changed hands in this stock than in any other in the US, Tesla included."),
        details: [
          d("Tăng cỡ nào?", "How much up?", "Gấp khoảng 6 lần chỉ trong chưa đầy một năm.", "Around six times higher in less than a year.", "ok"),
          d("Đắt cỡ nào?", "How expensive?", "Cuối tháng 10/2024, cổ phiếu đắt gần gấp 3 số bitcoin đứng sau.", "In late October 2024 it cost almost 3 times the bitcoin behind it."),
          d("Cảnh báo sớm", "Early warning", "Hôm sau cổ phiếu rơi khoảng 16–17% khi có quỹ nói giá đã quá vô lý.", "The next day it fell about 16–17% after one fund called the price unreasonable.", "warn"),
        ],
      },
      {
        id: "vault",
        slate: l("6/10/2025 · Đỉnh cao nhất", "Oct 6, 2025 · The very top"),
        btc: l("Bitcoin: khoảng 126.000 USD", "Bitcoin: about $126,000"),
        big: l("80 tỷ USD", "$80 billion"),
        title: l("Kho bitcoin đáng giá hơn nhiều nhà băng lớn", "The bitcoin pile is worth more than many big banks"),
        text: l("Bitcoin lên khoảng 126.000 USD. Công ty giữ hơn 640.000 đồng, mua trung bình chỉ 74.000 USD.", "Bitcoin reached about $126,000. The company held over 640,000 coins bought for about $74,000 each on average."),
        details: [
          d("Lãi trên giấy", "Paper profit", "Khoảng 33 tỷ USD. Chưa bán thì chưa phải tiền thật.", "About $33 billion, but only real money if sold.", "ok"),
          d("Được bắt chước", "Copied by others", "188 công ty trên thế giới đã làm theo cách gom bitcoin này.", "188 companies around the world had adopted the same idea."),
          d("Thứ không đổi", "What never changed", "Kho càng to, công ty càng sống chết theo giá bitcoin.", "The bigger the pile, the more its fate depends on bitcoin's price.", "warn"),
        ],
      },
      {
        id: "bankers",
        slate: l("2024–2025", "2024–2025"),
        btc: l("Bitcoin: 40.000–126.000 USD", "Bitcoin: $40,000–$126,000"),
        big: l("Lãi vay chỉ khoảng 0,5%", "Interest of only about 0.5%"),
        title: l("Ai cũng muốn cho công ty này vay tiền", "Everyone wanted to lend to this company"),
        text: l("Công ty đang nợ 6,7 tỷ USD mà mỗi năm chỉ trả khoảng 35 triệu USD tiền lãi. Rẻ đến khó tin.", "It owes $6.7 billion today and pays only about $35 million a year in interest. That is astonishingly cheap."),
        details: [
          d("Vì sao rẻ vậy?", "Why so cheap?", "Chủ nợ được quyền đổi nợ lấy cổ phiếu nếu cổ phiếu tăng mạnh.", "Lenders may swap the debt for stock if the stock climbs high enough.", "debt"),
          d("Vì sao an toàn hơn?", "Why safer?", "Nợ này không cầm cố bitcoin. Giá rơi, chủ nợ không được siết kho.", "No bitcoin is pawned for it. If the price falls, lenders cannot seize the vault.", "ok"),
          d("Cái giá ẩn", "The hidden price", "Cổ phiếu không tăng thì chủ nợ sẽ đòi tiền mặt.", "If the stock does not climb, lenders will ask for cash instead.", "bad"),
        ],
      },
    ],
  },
  {
    name: l("Hoá đơn hằng tháng", "The monthly bill"),
    bridge: l("Vẫn chưa đủ. Công ty nghĩ ra một cách gọi tiền mới, và nó có hoá đơn đi kèm.", "It was not enough. The company found a new way to raise money, and this one came with a bill."),
    color: "#7140d6",
    shots: [
      {
        id: "deal",
        slate: l("Từ tháng 7/2025", "From July 2025"),
        big: l("Đưa 100, nhận 12 mỗi năm", "Give $100, get $12 a year"),
        title: l("Góp tiền một lần, nhận cổ tức đều đặn", "Pay in once, collect dividends regularly"),
        text: l("Công ty bán loại cổ phiếu trả cổ tức cao, mã STRC. Từ tháng 7/2026, mức trả là 12 đô mỗi năm cho 100 đô góp vào.", "It sold a high-dividend stock called STRC. Since July 2026 it has paid $12 a year for every $100 put in."),
        details: [
          d("Người góp được gì?", "What investors get", "Tiền đều đặn, cao hơn hẳn gửi ngân hàng.", "Regular income, far above a bank deposit.", "pref"),
          d("Họ chịu rủi ro gì?", "What they risk", "Không ai bảo đảm. Công ty có thể đổi mức trả, giá STRC có thể giảm.", "Nothing is guaranteed. The payout can change and STRC's price can drop.", "warn"),
          d("Công ty chịu gì?", "What the company bears", "Tiền góp đã đem mua bitcoin, nhưng tháng nào cũng phải có đô la để trả cổ tức.", "The money goes into bitcoin, but dividends still have to be paid in dollars.", "bad"),
        ],
      },
      {
        id: "crowd",
        slate: l("Tháng 2–5/2026", "Feb–May 2026"),
        big: l("5–6 tỷ USD trong 4 tháng", "$5–6 billion in 4 months"),
        title: l("Tiền đổ vào quá nhanh, và công ty nhận quá nhiều", "Money poured in too fast, and it took too much"),
        text: l("Người góp xếp hàng mua STRC. Công ty lấy gần hết tiền đi mua bitcoin thay vì để dành một phần.", "Investors queued up for STRC. The company spent nearly all of the money on bitcoin instead of saving some."),
        details: [
          d("Họ đã thừa nhận", "They admitted it", "Tháng 12/2026, công ty nói đã bán quá nhiều loại cổ phiếu này.", "In December 2026 the company said it had sold too much of this stock."),
          d("Dấu hiệu nứt", "The first crack", "Ngày 26/6/2026, STRC rơi còn 71,25 đô, dù giá gốc là 100 đô.", "On June 26, 2026 STRC fell to $71.25, against a face value of $100.", "bad"),
          d("Cách chữa", "The repair", "Từ tháng 7, công ty chi khoảng 3,7 tỷ USD mua lại STRC.", "Since July it has spent about $3.7 billion buying STRC back.", "ok"),
        ],
      },
      {
        id: "bill",
        slate: l("30/6/2026", "June 30, 2026"),
        big: l("1,76 tỷ USD mỗi năm", "$1.76 billion a year"),
        title: l("Hoá đơn lớn gấp hơn 3 lần tiền bán phần mềm", "The bill is over 3 times its software sales"),
        text: l("Mỗi năm phải trả chừng đó cho người góp tiền và chủ nợ (tính ở giữa năm 2026). Bán phần mềm chỉ thu về khoảng 0,5 tỷ.", "That was a year of dividends plus interest, as counted in mid-2026. Software sales bring in about $0.5 billion."),
        details: [
          d("Thiếu thì lấy đâu?", "Who covers the gap?", "Bán thêm cổ phiếu, dùng tiền dự trữ, hoặc bán bớt bitcoin.", "Sell more stock, use the cash reserve, or sell some bitcoin."),
          d("Đã từng bán bitcoin", "It has sold bitcoin", "Năm 2026, công ty bán khoảng 432 triệu USD bitcoin để trả cổ tức và mua lại STRC.", "In 2026 it sold about $432 million of bitcoin for dividends and STRC buybacks.", "warn"),
          d("Nay nhẹ hơn", "Lighter now", "Nhờ mua lại STRC, hoá đơn cuối năm đã giảm.", "Thanks to the buybacks, the bill was smaller by year-end.", "ok"),
        ],
      },
    ],
  },
  {
    name: l("Bitcoin rơi", "Bitcoin falls"),
    bridge: l("Hoá đơn thì vẫn đến đều. Còn giá bitcoin thì đổi chiều.", "The bills kept arriving on time. Bitcoin's price turned around."),
    color: "#cf2a22",
    shots: [
      {
        id: "crash",
        slate: l("Tháng 11–12/2026", "Nov–Dec 2026"),
        btc: l("Bitcoin: khoảng 48.900 USD", "Bitcoin: about $48,900"),
        big: l("Giảm 61% từ đỉnh", "Down 61% from the top"),
        title: l("Kho bitcoin giờ rẻ hơn số tiền đã bỏ ra", "The bitcoin pile is now worth less than it cost"),
        text: l("Bitcoin từ 126.000 USD rơi còn khoảng 48.900 USD (29/12/2026). Công ty mua trung bình tới 75.340 USD.", "Bitcoin fell from $126,000 to about $48,900 (Dec 29, 2026). The company paid $75,340 on average."),
        details: [
          d("Lỗ trên giấy", "Paper loss", "Khoảng 22–23 tỷ USD nếu tính theo giá ngày 29/12.", "Around $22–23 billion at the December 29 price.", "bad"),
          d("Đã phá sản chưa?", "Is it bankrupt?", "Chưa. Lỗ trên giấy chưa phải là hết tiền trả nợ.", "No. A paper loss is not the same as running out of money.", "ok"),
          d("Nhưng", "But", "Người góp tiền bắt đầu lo, và cỗ máy sống nhờ niềm tin.", "The people funding it get nervous, and the machine runs on belief.", "warn"),
        ],
      },
      {
        id: "jam",
        slate: l("25/11/2026", "Nov 25, 2026"),
        btc: l("Bitcoin: khoảng 58.000 USD", "Bitcoin: about $58,000"),
        big: l("100 đô chỉ bán được 88 đô", "$100 sells for only $88"),
        title: l("Cỗ máy in cổ phiếu bị kẹt", "The stock-printing machine jams"),
        text: l("Ngày 25/11/2026, cứ 100 đô bitcoin trong kho thì người ta chỉ chịu trả 88 đô. In thêm cổ phiếu để bán lúc này là lỗ.", "On November 25, 2026 people would pay only $88 for every $100 of bitcoin inside. Printing stock to sell then means a loss."),
        details: [
          d("Thời hoàng kim", "Golden years", "100 đô bitcoin từng bán được gần 300 đô.", "$100 of bitcoin once sold for almost $300.", "ok"),
          d("Đáy", "The low", "Chỉ còn 88 đô, thấp nhất từ trước tới nay.", "Only $88, the lowest on record.", "bad"),
          d("Giữa tháng 12", "Mid-December", "Hồi về khoảng 101 đô: máy chạy lại, nhưng gần như không còn lãi.", "Back to about $101: the machine turns, with almost no gain left.", "warn"),
        ],
      },
      {
        id: "shareholders",
        slate: l("Tháng 12/2026", "December 2026"),
        btc: l("Bitcoin: khoảng 45.000 USD", "Bitcoin: about $45,000"),
        big: l("473,83 còn 56,76 USD", "From $473.83 to $56.76"),
        title: l("Cổ đông thường là người đau trước tiên", "Ordinary shareholders are hurt first"),
        text: l("Cổ phiếu mất 88% so với đỉnh đóng cửa tháng 11/2024. Bitcoin cũng giảm, nhưng không giảm nhiều đến vậy.", "The stock lost 88% from its November 2024 closing peak. Bitcoin fell too, but by nothing like as much."),
        details: [
          d("Bánh bị chia nhỏ", "Thinner slices", "Trong 4 báo cáo tuần của tháng 12, công ty bán thêm 25,7 triệu cổ phiếu.", "Across December's four weekly reports it sold 25.7 million more shares.", "common"),
          d("Tiền đi đâu?", "Where did it go?", "1,17 tỷ USD để mua lại STRC, chỉ 116 triệu USD để mua bitcoin.", "$1.17 billion bought back STRC, only $116 million bought bitcoin.", "pref"),
          d("Kết quả", "The result", "Phần bitcoin của mỗi cổ phiếu giảm khoảng 6,6% sau 9 tuần.", "Each share's slice of bitcoin shrank about 6.6% in 9 weeks.", "bad"),
        ],
      },
    ],
  },
  {
    name: l("Đường tới phá sản", "The road to bankruptcy"),
    bridge: l("Giá rơi chưa làm công ty chết. Vậy điều gì mới làm được?", "A falling price does not kill the company. So what could?"),
    color: "#2560cc",
    shots: [
      {
        id: "line",
        slate: l("Giữa tháng 12/2026", "Mid-December 2026"),
        btc: l("Bitcoin: khoảng 45.000 USD", "Bitcoin: about $45,000"),
        big: l("Vạch 16.152 USD", "The $16,152 line"),
        title: l("Dưới mức này, bán hết kho cũng chỉ vừa đủ trả", "Below this, selling everything barely pays everyone"),
        text: l("Nếu bitcoin rơi còn khoảng 16.152 USD, công ty bán sạch mọi thứ cũng chỉ vừa đủ trả chủ nợ và người góp lấy cổ tức.", "If bitcoin fell to about $16,152, selling everything would only just repay the lenders and the income investors."),
        details: [
          d("Chủ nợ", "Lenders", "Công ty nợ họ khoảng 6,7 tỷ USD.", "They are owed about $6.7 billion.", "debt"),
          d("Người góp lấy cổ tức", "Income investors", "Phần của họ khoảng 11,6 tỷ USD.", "Their share is about $11.6 billion.", "pref"),
          d("Cổ đông thường", "Ordinary shareholders", "Ở vạch này, phần của họ gần như bằng 0.", "At this line, almost nothing is left for them.", "common"),
        ],
      },
      {
        id: "cash",
        slate: l("27/12/2026", "Dec 27, 2026"),
        btc: l("Bitcoin: khoảng 48.900 USD", "Bitcoin: about $48,900"),
        big: l("Còn 4,78 tỷ USD tiền mặt", "$4.78 billion in cash left"),
        title: l("Công ty chết vì hết tiền trả, không phải vì lỗ", "Companies die from running out of cash, not from losses"),
        text: l("Phá sản là khi đến hạn mà không có tiền trả. Công ty tính két này đủ trả cổ tức và lãi vay trong khoảng 3,8 năm.", "Bankruptcy means a bill is due and there is no money to pay it. The company says this safe covers about 3.8 years of dividends and interest."),
        details: [
          d("Tin tốt", "Good news", "Chưa phải bán gấp bitcoin để trả hoá đơn tháng sau.", "No need to dump bitcoin to pay next month's bill.", "ok"),
          d("Chỗ hở", "The gap", "Con số 3,8 năm chưa tính việc chủ nợ đòi lại tiền gốc.", "The 3.8 years do not count lenders asking for their money back.", "warn"),
          d("Lối thoát tạm", "A stopgap", "Bí quá thì có thể hoãn trả cổ tức. Nhưng khi đó sẽ khó có ai góp tiền nữa.", "In a real squeeze it can delay dividends, at the price of investors' trust."),
        ],
      },
      {
        id: "calendar",
        slate: l("Từ 15/9/2027", "From Sept 15, 2027"),
        big: l("5,9 tỷ USD trong 1 năm", "$5.9 billion within a year"),
        title: l("Hạn nợ dồn vào 2027–2028", "The debts bunch up in 2027–2028"),
        text: l("Từ 15/9/2027 đến 15/9/2028, chủ nợ có quyền đòi tiền mặt. Cổ phiếu càng thấp, họ càng có lý do để đòi.", "From September 15, 2027 to September 15, 2028 lenders may ask for cash. The lower the stock, the more reason they have."),
        details: [
          d("15/9/2027", "Sept 15, 2027", "Đợt đầu: khoảng 1 tỷ USD.", "First wave: about $1 billion.", "debt"),
          d("Năm 2028", "In 2028", "Ba đợt liền: tổng khoảng 4,9 tỷ USD.", "Three waves in a row: about $4.9 billion in total.", "debt"),
          d("Mốc cổ phiếu", "The stock level", "Cổ phiếu phải vượt 149,77 USD thì chủ nợ mới bắt đầu muốn lấy cổ phiếu. Giữa tháng 12 nó chỉ 56,76 USD.", "Lenders only start to prefer stock above $149.77. In mid-December it was $56.76.", "warn"),
        ],
      },
    ],
  },
  {
    name: l("Hai cái kết", "Two endings"),
    bridge: l("Phim chưa có hồi kết. Đây là hai cảnh cuối có thể xảy ra.", "This film has no final scene yet. Here are two that could be shot."),
    color: "#a12a6b",
    shots: [
      {
        id: "endA",
        slate: l("Giả định · Kết A", "What if · Ending A"),
        big: l("Kết A: trụ được", "Ending A: it survives"),
        title: l("Giá hồi lại, cỗ máy chạy tiếp", "The price recovers and the machine restarts"),
        text: l("Không cần giá lập đỉnh mới. Chỉ cần bitcoin đủ cao để cổ phiếu bán được, và tiền mặt đủ lâu để chờ.", "No new record is needed. Bitcoin just has to be high enough to keep the stock sellable, with enough cash to wait."),
        details: [
          d("Còn nhiều của", "Plenty left", "Kho gần 42 tỷ USD, lớn hơn nhiều so với 6,7 tỷ USD nợ.", "A pile of almost $42 billion against $6.7 billion of debt.", "ok"),
          d("Không ai siết kho", "Nobody can seize it", "Bitcoin không cầm cố cho các khoản nợ này.", "The bitcoin is not pawned for these debts.", "ok"),
          d("Vẫn có cái giá", "Still a price", "Có thể phải bán bớt bitcoin hoặc in thêm cổ phiếu để trả nợ.", "It may have to sell bitcoin or print more stock to pay its debts.", "warn"),
        ],
      },
      {
        id: "endB",
        slate: l("Giả định · Kết B", "What if · Ending B"),
        big: l("Kết B: phá sản", "Ending B: bankruptcy"),
        title: l("Bốn chuyện xấu phải đến cùng lúc", "Four bad things must arrive together"),
        text: l("Bitcoin rất thấp trong nhiều năm, không ai mua cổ phiếu, tiền mặt cạn, rồi đúng lúc đó chủ nợ đòi tiền.", "Bitcoin stays very low for years, nobody buys the stock, the cash runs dry, and right then the lenders want their money."),
        details: [
          d("Được trả trước", "Paid first", "Chủ nợ.", "Lenders.", "debt"),
          d("Rồi mới đến", "Paid next", "Người góp tiền lấy cổ tức, nếu còn.", "Income investors, if anything is left.", "pref"),
          d("Sau cùng", "Paid last", "Cổ đông thường. Thường là không còn gì.", "Ordinary shareholders. Usually nothing remains.", "common"),
        ],
      },
      {
        id: "final",
        slate: l("30/12/2026", "Dec 30, 2026"),
        btc: l("Bitcoin: khoảng 48.900 USD", "Bitcoin: about $48,900"),
        big: l("Đến nay: chưa phá sản", "As of now: not bankrupt"),
        title: l("Mạnh và yếu đều từ một chỗ: giá bitcoin", "Its strength and weakness are the same thing: bitcoin's price"),
        text: l("Giá lên, công ty lớn nhanh hơn bitcoin. Giá xuống lâu, nó cũng yếu đi nhanh hơn bitcoin.", "When the price rises it grows faster than bitcoin. When the price stays down, it weakens faster too."),
        details: [
          d("Mặt mạnh", "Strengths", "Kho bitcoin khổng lồ, nợ lãi thấp, không cầm cố, có tiền dự trữ.", "A giant bitcoin pile, cheap debt, nothing pawned, a cash reserve.", "ok"),
          d("Mặt yếu", "Weaknesses", "Ít tiền tự làm ra, hoá đơn đều đặn, hạn nợ 2027–2028.", "Little cash of its own, regular bills, debts due in 2027–2028.", "bad"),
          d("Muốn theo dõi, xem 3 số", "Three numbers to watch", "Giá bitcoin, giá cổ phiếu so với bitcoin, và tiền mặt còn lại.", "Bitcoin's price, the stock's value against its bitcoin, and the cash left.", "warn"),
        ],
      },
    ],
  },
];

export const ui = {
  vi: {
    brand: "Strategy", film: "Canh bạc 855.000 bitcoin", tag: "Một bộ phim ngắn để đọc bằng cách cuộn",
    pos: "Vì sao một công ty từng mạnh đến vậy, và nó có thể phá sản bằng cách nào?",
    why: "Nếu bạn từng nghe “mua cổ phiếu MSTR là mua bitcoin”, hãy xem hết phim này trước.",
    start: "Cuộn để bắt đầu", scene: "Phân đoạn", menu: "Các phân đoạn", close: "Đóng",
    credit: "Tám phân đoạn · số liệu thật, có nguồn và ngày tháng",
    sources: "Số liệu lấy từ đâu", accessed: "truy cập", top: "Xem lại từ đầu", end: "Hết phim",
    note: "Số liệu tính đến 29/12/2026 trừ khi có ghi mốc khác. Giá bitcoin và cổ phiếu đổi từng ngày.",
    disT: "Nội dung giáo dục, không phải lời khuyên đầu tư",
    dis: "Trang này không khuyên mua hay bán bitcoin, MSTR, STRC hay bất cứ thứ gì. Hai cái kết là tình huống giả định, không phải dự đoán. Tính đến ngày viết, Strategy chưa phá sản. Trang không thuộc về và không được Strategy tài trợ.",
    calcT: "Những con số tự tính",
    calc: ["42 tỷ USD = 855.000 bitcoin × 48.927 USD.", "Lãi khoảng 0,5% = 34,6 triệu USD mỗi năm ÷ 6,71 tỷ USD nợ.", "Giảm 61% = từ 126.198 xuống 48.927 USD.", "Giảm 88% = từ 473,83 xuống 56,76 USD (giữa tháng 12/2026).", "Còn thiếu 1,26 tỷ USD = 1,76 tỷ phải trả − 0,5 tỷ phần mềm thu về (chưa trừ chi phí).", "Đường giá trong hình chỉ nối các mốc có nguồn, không vẽ từng ngày.", "Ví dụ 100 cổ phiếu ở phân đoạn 3 là ví dụ giả, chỉ để giải thích."],
    credits: "Hình vẽ: minh hoạ của trang này. Logo Strategy và ảnh Michael Saylor thuộc chủ sở hữu tương ứng, chỉ dùng để nhận diện. Chữ: Be Vietnam Pro và Oswald (giấy phép OFL).",
  },
  en: {
    brand: "Strategy", film: "The 855,000-Bitcoin Bet", tag: "A short film you read by scrolling",
    pos: "Why did one company become so strong, and how could it go bankrupt?",
    why: "If you have ever heard that “buying MSTR is buying bitcoin”, watch this film first.",
    start: "Scroll to begin", scene: "Scene", menu: "All scenes", close: "Close",
    credit: "Eight scenes · real numbers, sourced and dated",
    sources: "Where the numbers come from", accessed: "accessed", top: "Watch again", end: "The end",
    note: "Figures are as of December 29, 2026 unless another date is shown. Bitcoin and stock prices change every day.",
    disT: "For education, not investment advice",
    dis: "This page does not recommend buying or selling bitcoin, MSTR, STRC or anything else. The two endings are what-ifs, not predictions. At the time of writing Strategy is not bankrupt. This page is not affiliated with or sponsored by Strategy.",
    calcT: "Numbers we worked out ourselves",
    calc: ["$42 billion = 855,000 bitcoin × $48,927.", "About 0.5% interest = $34.6 million a year ÷ $6.71 billion of debt.", "Down 61% = from $126,198 to $48,927.", "Down 88% = from $473.83 to $56.76 (mid-December 2026).", "Still short $1.26 billion = $1.76 billion owed − $0.5 billion of software sales (before costs).", "Price lines only join the sourced points; they do not show every day.", "The 100-share example in scene 3 is made up, to explain the idea."],
    credits: "Art: drawn for this page. The Strategy logo and the photo of Michael Saylor belong to their owners and are used for identification only. Type: Be Vietnam Pro and Oswald (OFL licence).",
  },
};
