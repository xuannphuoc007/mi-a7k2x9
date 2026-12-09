/** TRON for beginners. Short, direct sentences with a concrete example; few technical words,
 * each explained where it first appears. Vy and Phong are fictional. Sources in references.ts. */
export type Beat = { title: string; body: string[]; term?: string; insight?: string };
export type Chapter = { label: string; title: string; question: string; figure: string; takeaway?: string; beats: Beat[] };

export const chaptersEn: Chapter[] = [
  {
    label: "What is TRON?",
    title: "A network built for sending money",
    question: "What is TRON, and what do people use it for?",
    figure: "The TRON coin in the middle with the network's computers around it. A new block lights up every 3 seconds. Then streams of USDT coins flow through the network.",
    beats: [
      {
        title: "TRON is a blockchain.",
        body: ["It is a network of computers that all record the same list of transfers: who sent what to whom. Nobody can quietly change that list. TRON was started by Justin Sun in 2017; its own network went live in 2018."],
      },
      {
        title: "TRX is TRON's own coin.",
        body: ["TRX pays the network's fees, can be locked to get free transfers (chapter 4), and is used to vote for who runs the network (chapter 5)."],
      },
      {
        title: "Today, TRON is mostly about USDT.",
        body: ["USDT is a digital dollar: 1 USDT is meant to be worth 1 US dollar. In the third quarter of 2026, about $92.7 billion of USDT sat on TRON — more than on any other network."],
        insight: "In that quarter TRON carried about 73% of all stablecoin transfer volume in the world.",
      },
    ],
  },
  {
    label: "Sending 100 USDT",
    title: "Vy sends 100 USDT to Phong",
    question: "What does a USDT transfer on TRON look like?",
    figure: "A withdrawal screen asks which network to use; TRON (TRC20) is picked. An address starting with T is pasted. Coins fly to Phong's phone in about 3 seconds; a counter shows 19 more blocks until it is final.",
    takeaway: "Sending USDT on TRON is fast and simple. The surprise for beginners is the fee: it isn't paid in USDT. The next chapter explains.",
    beats: [
      {
        title: "First, pick the network: TRON (TRC20).",
        body: ["USDT exists on several networks. When Vy withdraws from an exchange, it asks which one. She picks TRON, often shown as “TRC20” — the name of the token standard on TRON."],
        insight: "A TRON address always starts with the letter T. Both sides must use the same network, or the money can be lost.",
      },
      {
        title: "About 3 seconds later, it has arrived.",
        body: ["TRON adds a new block — a page of transfers — every 3 seconds. Phong sees the 100 USDT almost at once."],
      },
      {
        title: "About a minute later, it is final.",
        body: ["Once 19 more blocks have been built on top (about 57 seconds), the transfer is locked in for good and can't be reversed."],
        term: "Technical term: the block is “solidified”.",
      },
    ],
  },
  {
    label: "Bandwidth & energy",
    title: "Fees are paid in two resources",
    question: "If the fee isn't paid in USDT, what pays for it?",
    figure: "Two meters on Vy's wallet: bandwidth, refilled to 600 for free every day, and energy, which starts empty. A USDT transfer needs 345 bandwidth and 65,000 energy. With no energy, TRX in the wallet is burned instead.",
    takeaway: "No TRX and no energy in the wallet = USDT stuck. That is the most common beginner mistake on TRON.",
    beats: [
      {
        title: "Bandwidth pays for the size of the transfer.",
        body: ["Each transfer is a small piece of data. A USDT transfer is about 345 units of bandwidth. Every wallet gets 600 bandwidth free each day, so this part is usually free."],
      },
      {
        title: "Energy pays for the work.",
        body: ["Moving USDT runs a small program on TRON, which costs energy: about 65,000 if the receiver already holds USDT, about 130,000 if the receiver's wallet has never held USDT. Nobody gets free energy."],
      },
      {
        title: "No energy? TRX is burned instead.",
        body: ["If the wallet has no energy, the network burns TRX from it to cover the cost — about 6.5 TRX, or about 13 TRX for a brand-new receiver. Burned means destroyed for good."],
        insight: "On 29 Aug 2025 TRON cut the price of energy from 210 to 100 sun (1 TRX = 1,000,000 sun): the TRX burned per transfer fell by about 52%.",
      },
    ],
  },
  {
    label: "Locking TRX",
    title: "Lock TRX, get free energy",
    question: "How do people send USDT without burning TRX each time?",
    figure: "TRX coins go into a padlock. Every day the network hands out energy to everyone who locked TRX. A 24-hour clock refills the energy bar; a calendar shows 14 days to unlock. A big holder rents energy to a small sender.",
    beats: [
      {
        title: "Lock (stake) TRX and receive energy.",
        body: ["Instead of burning TRX, you can lock it. The network shares out energy every day to everyone who has locked TRX, in proportion to how much they locked. The TRX stays yours."],
        term: "Technical term: staking (“freezing”) TRX.",
      },
      {
        title: "Energy refills; unlocking takes 14 days.",
        body: ["Energy you use comes back gradually over 24 hours. If you want your TRX back, you unlock it and wait 14 days."],
      },
      {
        title: "Or rent energy from someone who has it.",
        body: ["People with lots of locked TRX can lend their energy to others for a small fee — usually cheaper than burning. In September 2026, 91.1% of the energy used on TRON came from locked TRX, not from burning."],
        insight: "Some wallets now also let you pay the fee in USDT itself (“GasFree”, since March 2025), so you don't need to hold TRX at all.",
      },
    ],
  },
  {
    label: "Who runs TRON",
    title: "27 elected block producers",
    question: "Who builds the blocks, and who decides the rules?",
    figure: "A ring of 27 computers. A highlight moves from one to the next every 3 seconds. TRX holders drop ballots into a box; the top 27 stay in the ring. Then a proposal card: energy price 210 → 100 sun, approved.",
    takeaway: "TRON is fast partly because only 27 computers take turns. The price is that power sits with a small group.",
    beats: [
      {
        title: "Only 27 computers build blocks.",
        body: ["They are called Super Representatives. They take turns: each builds one block, every 3 seconds, then the next one goes."],
      },
      {
        title: "TRX holders elect them.",
        body: ["Locked TRX gives votes: 1 locked TRX = 1 vote. Votes are counted every 6 hours and the 27 candidates with the most votes run the network. Voters get a share of the rewards."],
      },
      {
        title: "The 27 also change the rules.",
        body: ["They vote on network settings. The fee cut of August 2025 was proposal no. 104, approved by them."],
        insight: "27 is a small number. A few large holders and companies close to TRON can have a big say.",
      },
    ],
  },
  {
    label: "USDT's main road",
    title: "Nearly half the world's USDT moves on TRON",
    question: "Why did USDT end up on TRON?",
    figure: "Two bars compare USDT on TRON and on Ethereum in Q3 2026. A dial shows 73% of stablecoin transfer volume. Many small transfers under $1,000 stream past. Then a stack shows 98% of TRON's stablecoins are USDT.",
    beats: [
      {
        title: "Cheap and early.",
        body: ["Tether began issuing USDT on TRON in 2019. Fees were far lower than on Ethereum, so exchanges made TRON (TRC20) the default choice for withdrawals."],
      },
      {
        title: "Q3 2026: a record.",
        body: ["USDT on TRON reached about $92.7 billion, overtaking Ethereum. TRON carried about 73% of the world's stablecoin transfer volume, and most of its transfers are small — everyday people, not just big funds."],
        insight: "Among transfers under $1,000, 55% happened on TRON.",
      },
      {
        title: "The flip side: TRON depends on USDT.",
        body: ["About 98% of the stablecoins on TRON are USDT. If Tether ran into trouble, or users moved elsewhere, TRON would feel it directly."],
      },
    ],
  },
  {
    label: "Justin Sun",
    title: "From a disputed ICO to Wall Street",
    question: "How did TRON get here?",
    figure: "A timeline from 2017 to 2026: ICO, whitepaper dispute, own network and BitTorrent, USDT on TRON, the SEC lawsuit, the settlement, a listed company buying TRX and a TRX fund on a US exchange.",
    beats: [
      {
        title: "2017–2018: a fast start, and a dispute.",
        body: ["In 2017 TRON raised $70 million selling TRX tokens (an ICO). Critics showed that parts of its whitepaper were copied from other projects; Justin Sun blamed translation mistakes. In 2018 TRON launched its own network and bought BitTorrent."],
      },
      {
        title: "2023–2026: the SEC case, then a settlement.",
        body: ["In 2023 the US regulator (SEC) sued Justin Sun and his companies over unregistered token sales and fake trading volume. On 5 Mar 2026 the case ended: a Sun-linked company paid a $10 million penalty, without admitting or denying the claims."],
      },
      {
        title: "2025–2026: closer to Wall Street.",
        body: ["A US-listed company, Tron Inc., keeps buying TRX — more than 724 million by 19 Nov 2026. On 24 Nov 2026 a TRX fund that also stakes its coins began trading on Cboe."],
      },
    ],
  },
  {
    label: "The risks",
    title: "What can go wrong",
    question: "What should a beginner be careful about?",
    figure: "Three warning panels: a small group with large power; a frozen USDT coin with a padlock and $450 million counter; a TRX supply line that edges up after the fee cut.",
    beats: [
      {
        title: "Power is concentrated.",
        body: ["27 block producers, elected mostly by large holders, and a founder with a lot of influence. TRON is far less spread out than Bitcoin or Ethereum."],
      },
      {
        title: "USDT on TRON can be frozen.",
        body: ["Because it's cheap and fast, scammers use it too. Tether can freeze USDT in any wallet. A team set up by Tether, TRON and TRM Labs in 2024 had frozen more than $450 million linked to crime by May 2026."],
        insight: "Good for victims of crime — but it also means USDT is not money nobody can block.",
      },
      {
        title: "Cheaper fees, fewer TRX burned.",
        body: ["Every 3 seconds new TRX is created as a reward for block producers and voters, and fees burn TRX. Since the 2025 fee cut, more TRX is created than burned: supply rose by about 0.13% in Q3 2026."],
      },
    ],
  },
  {
    label: "The TRX coin",
    title: "What TRX is worth, and why",
    question: "What drives the TRX price?",
    figure: "A pile of about 94.9 billion TRX with a tap adding new coins and a flame burning some. A price line from the 2024 peak near $0.44 to about $0.31 in late November 2026.",
    beats: [
      {
        title: "About 94.9 billion TRX, no maximum.",
        body: ["There is no cap on the number of TRX. New coins are created every block; fees destroy some. The balance between the two decides whether supply grows or shrinks."],
      },
      {
        title: "Use creates demand.",
        body: ["To send USDT cheaply, people lock TRX or someone burns it. The more TRON is used, the more TRX is needed."],
      },
      {
        title: "The price still swings.",
        body: ["TRX hit a record of about $0.44 on 3 Dec 2024. In late November 2026 it traded around $0.31 — about 30% below that peak."],
      },
    ],
  },
  {
    label: "In short",
    title: "TRON in one picture",
    question: "So, what is TRON good at, and where is it weak?",
    figure: "A two-column board: strengths in green, weaknesses in red. Then a final card: a road for digital dollars, cheap and fast, run by a small group.",
    beats: [
      {
        title: "Strengths.",
        body: ["Fast (3-second blocks), cheap or even free with locked or rented energy, the most USDT of any network, and huge everyday use."],
      },
      {
        title: "Weaknesses.",
        body: ["Power in few hands, a founder with a controversial past, near-total dependence on USDT, frozen funds possible, and TRX supply growing again."],
      },
      {
        title: "In one sentence.",
        body: ["TRON is the busiest road for digital dollars: cheap and fast, but run by a small group — useful to understand before you send, and before you buy TRX."],
      },
    ],
  },
];

export const chaptersVi: Chapter[] = [
  {
    label: "TRON là gì?",
    title: "Một mạng lưới để chuyển tiền",
    question: "TRON là gì, và người ta dùng nó để làm gì?",
    figure: "Đồng TRON ở giữa, xung quanh là các máy tính của mạng. Cứ 3 giây lại có một khối mới sáng lên. Sau đó là những dòng đồng USDT chạy qua mạng.",
    beats: [
      {
        title: "TRON là một blockchain.",
        body: ["Đó là một mạng lưới máy tính cùng ghi chung một danh sách giao dịch: ai gửi gì cho ai. Không ai có thể lén sửa danh sách đó. TRON do Justin Sun lập năm 2017; mạng riêng của TRON chạy từ năm 2018."],
      },
      {
        title: "TRX là đồng tiền riêng của TRON.",
        body: ["TRX dùng để trả phí của mạng, có thể khoá lại để được chuyển tiền miễn phí (chương 4), và dùng để bầu những người vận hành mạng (chương 5)."],
      },
      {
        title: "Ngày nay, TRON chủ yếu là để chuyển USDT.",
        body: ["USDT là đồng đô la số: 1 USDT được giữ giá bằng 1 đô la Mỹ. Quý 3/2026, khoảng 92,7 tỷ USDT nằm trên TRON — nhiều hơn bất kỳ mạng nào khác."],
        insight: "Trong quý đó, TRON chuyển khoảng 73% tổng khối lượng stablecoin trên toàn thế giới.",
      },
    ],
  },
  {
    label: "Gửi 100 USDT",
    title: "Vy gửi 100 USDT cho Phong",
    question: "Một lần chuyển USDT trên TRON diễn ra thế nào?",
    figure: "Màn hình rút tiền hỏi chọn mạng; TRON (TRC20) được chọn. Dán một địa chỉ bắt đầu bằng chữ T. Tiền bay sang điện thoại của Phong trong khoảng 3 giây; bộ đếm cho thấy còn 19 khối nữa thì chốt hẳn.",
    takeaway: "Chuyển USDT trên TRON nhanh và đơn giản. Điều làm người mới bất ngờ là phí: phí không trả bằng USDT. Chương sau sẽ giải thích.",
    beats: [
      {
        title: "Trước hết, chọn mạng: TRON (TRC20).",
        body: ["USDT có mặt trên nhiều mạng. Khi Vy rút tiền từ sàn, sàn hỏi chọn mạng nào. Vy chọn TRON, thường ghi là “TRC20” — tên chuẩn token trên TRON."],
        insight: "Địa chỉ ví TRON luôn bắt đầu bằng chữ T. Hai bên phải dùng cùng một mạng, nếu không tiền có thể bị mất.",
      },
      {
        title: "Khoảng 3 giây sau, tiền đã tới.",
        body: ["TRON thêm một khối mới — một trang ghi các giao dịch — sau mỗi 3 giây. Phong thấy 100 USDT gần như ngay lập tức."],
      },
      {
        title: "Khoảng 1 phút sau, giao dịch được chốt hẳn.",
        body: ["Khi đã có thêm 19 khối nối phía sau (khoảng 57 giây), giao dịch được khoá vĩnh viễn, không thể đảo ngược."],
        term: "Thuật ngữ: khối được “solidified” (chốt cứng).",
      },
    ],
  },
  {
    label: "Băng thông và năng lượng",
    title: "Phí được trả bằng hai loại tài nguyên",
    question: "Nếu phí không trả bằng USDT, thì trả bằng gì?",
    figure: "Hai đồng hồ trên ví của Vy: băng thông, mỗi ngày được nạp lại 600 miễn phí, và năng lượng, ban đầu trống. Một lần chuyển USDT cần 345 băng thông và 65.000 năng lượng. Không có năng lượng thì TRX trong ví bị đốt để bù.",
    takeaway: "Ví không có TRX và không có năng lượng = USDT bị kẹt, không gửi đi được. Đây là lỗi hay gặp nhất của người mới dùng TRON.",
    beats: [
      {
        title: "Băng thông trả cho độ lớn của giao dịch.",
        body: ["Mỗi giao dịch là một mẩu dữ liệu nhỏ. Một lần chuyển USDT tốn khoảng 345 đơn vị băng thông. Mỗi ví được tặng 600 băng thông mỗi ngày, nên phần này thường miễn phí."],
      },
      {
        title: "Năng lượng trả cho phần việc phải làm.",
        body: ["Chuyển USDT là chạy một chương trình nhỏ trên TRON, và việc đó tốn năng lượng: khoảng 65.000 nếu ví nhận đã từng có USDT, khoảng 130.000 nếu ví nhận chưa bao giờ có USDT. Không ai được tặng năng lượng miễn phí."],
      },
      {
        title: "Không có năng lượng? TRX bị đốt để bù.",
        body: ["Nếu ví không có năng lượng, mạng sẽ đốt TRX trong ví để trả — khoảng 6,5 TRX, hoặc khoảng 13 TRX nếu ví nhận còn mới tinh. Đốt nghĩa là huỷ vĩnh viễn."],
        insight: "Ngày 29/8/2025, TRON hạ giá năng lượng từ 210 xuống 100 sun (1 TRX = 1.000.000 sun): lượng TRX bị đốt cho mỗi lần chuyển giảm khoảng 52%.",
      },
    ],
  },
  {
    label: "Khoá TRX",
    title: "Khoá TRX, nhận năng lượng miễn phí",
    question: "Làm sao gửi USDT mà không phải đốt TRX mỗi lần?",
    figure: "Đồng TRX được bỏ vào ổ khoá. Mỗi ngày mạng chia năng lượng cho mọi người đã khoá TRX. Đồng hồ 24 giờ nạp lại thanh năng lượng; tờ lịch cho thấy 14 ngày để rút ra. Một người giữ nhiều TRX cho người gửi nhỏ thuê năng lượng.",
    beats: [
      {
        title: "Khoá (stake) TRX để nhận năng lượng.",
        body: ["Thay vì đốt TRX, bạn có thể khoá nó lại. Mỗi ngày mạng chia năng lượng cho tất cả những ai đã khoá TRX, theo tỷ lệ số TRX họ khoá. TRX vẫn là của bạn."],
        term: "Thuật ngữ: staking (hay “freeze” — đóng băng) TRX.",
      },
      {
        title: "Năng lượng tự hồi lại; rút TRX phải chờ 14 ngày.",
        body: ["Năng lượng đã dùng sẽ hồi dần trong 24 giờ. Muốn lấy lại TRX, bạn mở khoá và chờ 14 ngày."],
      },
      {
        title: "Hoặc thuê năng lượng của người khác.",
        body: ["Người khoá nhiều TRX có thể cho người khác thuê năng lượng với giá nhỏ — thường rẻ hơn đốt. Tháng 9/2026, 91,1% năng lượng dùng trên TRON đến từ TRX đã khoá, không phải từ đốt."],
        insight: "Một số ví còn cho trả phí thẳng bằng USDT (tính năng “GasFree”, từ tháng 3/2025), nên không cần giữ TRX.",
      },
    ],
  },
  {
    label: "Ai vận hành TRON",
    title: "27 người tạo khối được bầu chọn",
    question: "Ai tạo ra các khối, và ai quyết định luật chơi?",
    figure: "Một vòng 27 máy tính. Điểm sáng chuyển từ máy này sang máy kia sau mỗi 3 giây. Người giữ TRX bỏ phiếu vào thùng; 27 người nhiều phiếu nhất ở lại trong vòng. Sau đó là thẻ đề xuất: giá năng lượng 210 → 100 sun, được thông qua.",
    takeaway: "TRON nhanh một phần vì chỉ có 27 máy thay nhau tạo khối. Cái giá là quyền lực nằm trong tay một nhóm nhỏ.",
    beats: [
      {
        title: "Chỉ 27 máy được tạo khối.",
        body: ["Họ được gọi là Siêu đại diện (Super Representatives). Họ thay phiên nhau: mỗi máy tạo một khối, cứ 3 giây một khối, rồi tới máy tiếp theo."],
      },
      {
        title: "Người giữ TRX bầu ra họ.",
        body: ["TRX đã khoá cho quyền bỏ phiếu: 1 TRX khoá = 1 phiếu. Cứ 6 giờ phiếu được đếm lại một lần, và 27 ứng viên nhiều phiếu nhất sẽ vận hành mạng. Người bỏ phiếu được chia thưởng."],
      },
      {
        title: "27 người này còn đổi luật của mạng.",
        body: ["Họ bỏ phiếu cho các thông số của mạng. Lần hạ phí tháng 8/2025 là đề xuất số 104, do chính họ thông qua."],
        insight: "27 là con số nhỏ. Vài người giữ nhiều TRX và các công ty thân cận với TRON có thể có tiếng nói rất lớn.",
      },
    ],
  },
  {
    label: "Đường chính của USDT",
    title: "Gần một nửa số USDT thế giới chạy trên TRON",
    question: "Vì sao USDT lại nằm nhiều trên TRON?",
    figure: "Hai cột so sánh lượng USDT trên TRON và Ethereum quý 3/2026. Một mặt đồng hồ chỉ 73% khối lượng chuyển stablecoin. Rất nhiều giao dịch nhỏ dưới 1.000 USD chạy qua. Sau đó là cột chồng cho thấy 98% stablecoin trên TRON là USDT.",
    beats: [
      {
        title: "Rẻ, và có mặt sớm.",
        body: ["Tether bắt đầu phát hành USDT trên TRON từ năm 2019. Phí rẻ hơn Ethereum rất nhiều, nên các sàn chọn TRON (TRC20) làm mạng mặc định khi rút tiền."],
      },
      {
        title: "Quý 3/2026: kỷ lục mới.",
        body: ["USDT trên TRON đạt khoảng 92,7 tỷ USD, vượt Ethereum. TRON chuyển khoảng 73% khối lượng stablecoin thế giới, và phần lớn là giao dịch nhỏ — người dùng bình thường, không chỉ các quỹ lớn."],
        insight: "Trong các lần chuyển dưới 1.000 USD, 55% diễn ra trên TRON.",
      },
      {
        title: "Mặt trái: TRON phụ thuộc vào USDT.",
        body: ["Khoảng 98% stablecoin trên TRON là USDT. Nếu Tether gặp sự cố, hoặc người dùng chuyển sang mạng khác, TRON sẽ bị ảnh hưởng trực tiếp."],
      },
    ],
  },
  {
    label: "Justin Sun",
    title: "Từ một đợt gọi vốn gây tranh cãi tới Phố Wall",
    question: "TRON đã đi tới hôm nay như thế nào?",
    figure: "Dòng thời gian từ 2017 tới 2026: gọi vốn ICO, tranh cãi về sách trắng, mạng riêng và BitTorrent, USDT lên TRON, vụ kiện của SEC, dàn xếp, một công ty niêm yết mua TRX và một quỹ TRX trên sàn Mỹ.",
    beats: [
      {
        title: "2017–2018: khởi đầu nhanh, và một vụ tranh cãi.",
        body: ["Năm 2017 TRON gọi được 70 triệu USD bằng cách bán token TRX (ICO). Nhiều người chỉ ra một phần sách trắng (whitepaper) bị chép từ dự án khác; Justin Sun nói đó là lỗi dịch. Năm 2018 TRON chạy mạng riêng và mua lại BitTorrent."],
      },
      {
        title: "2023–2026: SEC kiện, rồi dàn xếp.",
        body: ["Năm 2023, cơ quan quản lý chứng khoán Mỹ (SEC) kiện Justin Sun và các công ty của ông vì bán token chưa đăng ký và tạo khối lượng giao dịch giả. Ngày 5/3/2026 vụ kiện khép lại: một công ty liên quan tới Sun nộp phạt 10 triệu USD, không thừa nhận cũng không phủ nhận."],
      },
      {
        title: "2025–2026: tiến gần Phố Wall.",
        body: ["Một công ty niêm yết ở Mỹ là Tron Inc. liên tục mua TRX — hơn 724 triệu TRX tính tới 19/11/2026. Ngày 24/11/2026, một quỹ TRX có staking bắt đầu giao dịch trên sàn Cboe."],
      },
    ],
  },
  {
    label: "Rủi ro",
    title: "Những điều có thể đi sai",
    question: "Người mới cần cẩn thận điều gì?",
    figure: "Ba bảng cảnh báo: một nhóm nhỏ nắm nhiều quyền; một đồng USDT bị khoá kèm bộ đếm 450 triệu USD; đường tổng cung TRX nhích lên sau đợt hạ phí.",
    beats: [
      {
        title: "Quyền lực tập trung.",
        body: ["27 người tạo khối, chủ yếu do những người giữ nhiều TRX bầu ra, và một nhà sáng lập có ảnh hưởng rất lớn. TRON kém phân tán hơn nhiều so với Bitcoin hay Ethereum."],
      },
      {
        title: "USDT trên TRON có thể bị đóng băng.",
        body: ["Vì rẻ và nhanh, kẻ lừa đảo cũng dùng nó. Tether có thể đóng băng USDT ở bất kỳ ví nào. Một nhóm do Tether, TRON và TRM Labs lập năm 2024 đã đóng băng hơn 450 triệu USD liên quan tới tội phạm, tính tới tháng 5/2026."],
        insight: "Có lợi cho nạn nhân bị lừa — nhưng cũng có nghĩa USDT không phải là tiền không ai chặn được.",
      },
      {
        title: "Phí rẻ đi, TRX bị đốt ít đi.",
        body: ["Cứ 3 giây lại có TRX mới được tạo ra để thưởng cho người tạo khối và người bỏ phiếu, còn phí thì đốt TRX. Từ đợt hạ phí 2025, TRX tạo ra nhiều hơn bị đốt: tổng cung tăng khoảng 0,13% trong quý 3/2026."],
      },
    ],
  },
  {
    label: "Đồng TRX",
    title: "TRX đáng giá bao nhiêu, và vì sao",
    question: "Điều gì quyết định giá TRX?",
    figure: "Một đống khoảng 94,9 tỷ TRX, một vòi đổ thêm đồng mới và một ngọn lửa đốt bớt. Đường giá từ đỉnh năm 2024 gần 0,44 USD xuống khoảng 0,31 USD cuối tháng 11/2026.",
    beats: [
      {
        title: "Khoảng 94,9 tỷ TRX, không có giới hạn.",
        body: ["Số lượng TRX không có mức trần. Mỗi khối lại tạo thêm đồng mới; phí thì đốt bớt. Cán cân giữa hai dòng này quyết định tổng cung tăng hay giảm."],
      },
      {
        title: "Càng nhiều người dùng, càng cần TRX.",
        body: ["Muốn gửi USDT rẻ, người ta phải khoá TRX, hoặc ai đó phải đốt TRX. TRON được dùng càng nhiều thì càng cần nhiều TRX."],
      },
      {
        title: "Giá vẫn lên xuống mạnh.",
        body: ["TRX lập đỉnh khoảng 0,44 USD ngày 3/12/2024. Cuối tháng 11/2026, giá quanh 0,31 USD — thấp hơn đỉnh khoảng 30%."],
      },
    ],
  },
  {
    label: "Tóm lại",
    title: "TRON trong một bức tranh",
    question: "Vậy TRON mạnh ở đâu, yếu ở đâu?",
    figure: "Bảng hai cột: điểm mạnh màu xanh, điểm yếu màu đỏ. Sau đó là thẻ kết luận: một con đường cho đô la số, rẻ và nhanh, do một nhóm nhỏ vận hành.",
    beats: [
      {
        title: "Điểm mạnh.",
        body: ["Nhanh (3 giây một khối), rẻ hoặc miễn phí nếu có năng lượng từ khoá hay thuê TRX, nhiều USDT nhất trong các mạng, và rất nhiều người dùng hằng ngày."],
      },
      {
        title: "Điểm yếu.",
        body: ["Quyền lực trong tay ít người, nhà sáng lập có quá khứ gây tranh cãi, phụ thuộc gần như hoàn toàn vào USDT, tiền có thể bị đóng băng, và tổng cung TRX đang tăng trở lại."],
      },
      {
        title: "Gói gọn trong một câu.",
        body: ["TRON là con đường đông nhất cho đô la số: rẻ và nhanh, nhưng do một nhóm nhỏ vận hành — điều nên hiểu rõ trước khi gửi tiền, và trước khi mua TRX."],
      },
    ],
  },
];
