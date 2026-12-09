/**
 * TON & Gram — "Tiền đi bằng tin nhắn" (Money in a message).
 * The whole page is a chat: each screen's picture is a short conversation that plays as you scroll.
 * Words stay direct and everyday, with no crypto jargon; a real name appears only in a small
 * "On the wallet: …" tag when readers will actually meet it. Characters: Vy and Phong.
 */
export type SceneKey =
  | "intro" | "rename" | "three"
  | "miniapp" | "tap" | "ads"
  | "wallets" | "send" | "final"
  | "fee" | "memo" | "scam"
  | "keepers" | "telegram" | "vote"
  | "refund" | "revive" | "return"
  | "outage" | "durov" | "frozen"
  | "price" | "supply" | "where"
  | "sum" | "plus" | "minus";

export type Tone = "sky" | "white" | "mint" | "note" | "risk";
export type Count = { to: number; dec?: number; pre?: string; suf?: string };

export type Text = {
  big: string;
  count?: Count;
  head: string;
  line: string;
  pts: [string, string, string];
  tag?: string; // "On the wallet: …"
  note?: string; // date / source line
  room: string; // name shown at the top of the chat panel
};
export type Screen = { scene: SceneKey; tone: Tone; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; screens: Screen[] };

export const cover = {
  vi: {
    kicker: "Mạng TON · đồng Gram · cho người mới",
    head: "Tiền đi bằng tin nhắn.",
    line: "TON là mạng chuyển tiền gắn với Telegram, ứng dụng nhắn tin gần 1 tỷ người dùng. Đồng coin của mạng tên là Gram. Cuộn xuống để đọc, khoảng 9 phút.",
    why: "Vì sao nên quan tâm: nếu bạn có Telegram, một chiếc ví có thể đã nằm sẵn trong máy, chỉ chờ bạn bật lên.",
    cta: "Cuộn xuống",
    today: "Hôm nay",
    m1: "Phong ơi, chị gửi tiền cà phê nhé",
    sent: "Đã gửi tới @phong",
    fee: "Phí chưa tới 0,001 USD",
    m2: "Tới rồi, nhanh hơn cả tin nhắn!",
    done: "Chốt hẳn trong chưa đầy 1 giây",
    room: "Phong",
    status: "vừa truy cập",
  },
  en: {
    kicker: "The TON network · the Gram coin · for beginners",
    head: "Money that travels by message.",
    line: "TON is a money network tied to Telegram, the chat app with nearly 1 billion users. Its coin is called Gram. Scroll down, about 9 minutes.",
    why: "Why it matters: if you have Telegram, a wallet may already be sitting in your phone, waiting to be switched on.",
    cta: "Scroll down",
    today: "Today",
    m1: "Phong, here's the coffee money",
    sent: "Sent to @phong",
    fee: "Fee under $0.001",
    m2: "Got it, faster than your message!",
    done: "Final in under 1 second",
    room: "Phong",
    status: "last seen just now",
  },
};

const SK = "sky" as const;
const WH = "white" as const;
const MT = "mint" as const;
const NT = "note" as const;
const RK = "risk" as const;

export const chapters: Chapter[] = [
  /* 1 ─────────────────────────────── */
  {
    vi: "TON là gì",
    en: "What TON is",
    screens: [
      {
        scene: "intro",
        tone: SK,
        vi: {
          room: "Phong",
          big: "TON",
          head: "TON là một mạng để giữ tiền và gửi tiền.",
          line: "Nó gắn liền với Telegram. Khoảng 400 máy tính ở nhiều nước cùng giữ chung một cuốn sổ ghi ai có bao nhiêu tiền.",
          pts: [
            "Không máy nào tự sửa sổ được: muốn ghi thêm một dòng, phần lớn các máy phải cùng đồng ý.",
            "Tiền dùng trên mạng tên là Gram, dùng để trả phí mỗi lần gửi.",
            "Telegram thiết kế mạng này năm 2018; từ năm 2020 cộng đồng chạy tiếp.",
          ],
          tag: "Trên sàn, mạng tên là: TON",
          note: "Số máy: Pavel Durov, 5/2026",
        },
        en: {
          room: "Phong",
          big: "TON",
          head: "TON is a network for keeping and sending money.",
          line: "It's closely tied to Telegram. About 400 computers in many countries keep one shared record of who has how much.",
          pts: [
            "No computer can change the record alone: a new line needs most of them to agree.",
            "The money on the network is called Gram; it pays the fee each time you send.",
            "Telegram designed the network in 2018; since 2020 the community has run it.",
          ],
          tag: "On exchanges, the network is: TON",
          note: "Computer count: Pavel Durov, May 2026",
        },
      },
      {
        scene: "rename",
        tone: WH,
        vi: {
          room: "Tin tức TON",
          big: "Gram",
          head: "Đồng coin của TON giờ tên là Gram.",
          line: "Trước đây nó tên là Toncoin, mã TON. Từ ngày 15/6/2026, tên mới là Gram, mã GRAM.",
          pts: [
            "81% phiếu bầu đồng ý đổi tên (bỏ phiếu từ 1 đến 8/6/2026).",
            "Chỉ đổi tên và mã. Số dư và địa chỉ ví giữ nguyên, bạn không cần làm gì.",
            "Trang nào bảo bạn \"đổi TON sang GRAM\" hay \"nhận GRAM\" đều là lừa đảo.",
          ],
          tag: "Trên sàn, tên là: GRAM (trước là TON)",
          note: "Nguồn: kết quả bỏ phiếu, 8/6/2026",
        },
        en: {
          room: "TON News",
          big: "Gram",
          head: "TON's coin is now called Gram.",
          line: "It used to be Toncoin, ticker TON. Since 15 June 2026 its name is Gram, ticker GRAM.",
          pts: [
            "81% of votes backed the new name (voting ran 1–8 June 2026).",
            "Only the name and ticker changed. Balances and addresses stay; you don't need to do anything.",
            "Any page asking you to \"swap TON for GRAM\" or \"claim GRAM\" is a scam.",
          ],
          tag: "On exchanges: GRAM (was TON)",
          note: "Source: vote result, 8 Jun 2026",
        },
      },
      {
        scene: "three",
        tone: SK,
        vi: {
          room: "Danh bạ",
          big: "3 cái tên",
          head: "Ba cái tên dễ nhầm với nhau.",
          line: "TON, Gram và Telegram liên quan chặt chẽ với nhau, nhưng là ba thứ khác nhau.",
          pts: [
            "TON: mạng máy tính giữ sổ tiền. Ai cũng dùng được, kể cả ngoài Telegram.",
            "Gram: đồng tiền của mạng TON, dùng để trả phí và có giá trên sàn.",
            "Telegram: công ty làm ứng dụng nhắn tin. Từ 5/2026, đây là máy ghi sổ lớn nhất của TON.",
          ],
        },
        en: {
          room: "Contacts",
          big: "3 names",
          head: "Three names that are easy to mix up.",
          line: "TON, Gram and Telegram are closely linked, but they're three different things.",
          pts: [
            "TON: the network of computers keeping the money record. Anyone can use it, even outside Telegram.",
            "Gram: the money of the TON network; it pays fees and trades on exchanges.",
            "Telegram: the company behind the chat app. Since May 2026 it's TON's largest record-keeper.",
          ],
        },
      },
    ],
  },

  /* 2 ─────────────────────────────── */
  {
    vi: "Thứ chạy trong ứng dụng chat",
    en: "What runs inside the chat app",
    screens: [
      {
        scene: "miniapp",
        tone: WH,
        vi: {
          room: "Ứng dụng nhỏ",
          big: "1 chạm",
          head: "Ứng dụng nhỏ mở ngay trong khung chat.",
          line: "Trò chơi, cửa hàng, ví tiền… chạy bên trong Telegram, không cần tải thêm ứng dụng nào.",
          pts: [
            "Từ 21/1/2025, ứng dụng nhỏ nào trong Telegram có dùng tiền mã hoá thì phải dùng mạng TON.",
            "Hơn 100 triệu người mỗi tháng dùng các ứng dụng nhỏ có gắn TON (TON Foundation, 2026).",
            "Nhiều người chơi mà không biết mình đang dùng một mạng tiền mã hoá.",
          ],
          tag: "Trong Telegram, tên là: Mini App",
        },
        en: {
          room: "Mini apps",
          big: "1 tap",
          head: "Small apps that open right inside the chat.",
          line: "Games, shops, wallets… run inside Telegram, with no extra app to download.",
          pts: [
            "Since 21 Jan 2025, any Telegram mini app that uses crypto has to use the TON network.",
            "Over 100 million people a month use TON-linked mini apps (TON Foundation, 2026).",
            "Many people play without knowing they're using a crypto network.",
          ],
          tag: "In Telegram: Mini App",
        },
      },
      {
        scene: "tap",
        tone: NT,
        vi: {
          room: "Trò chơi",
          big: "300 triệu",
          count: { to: 300, suf: " triệu" },
          head: "Trò chơi \"bấm để nhận thưởng\" kéo hàng trăm triệu người vào.",
          line: "Năm 2024, người chơi bấm liên tục vào đồng xu trên màn hình để tích điểm, mong được đổi điểm lấy coin thật.",
          pts: [
            "Notcoin: khoảng 35 triệu người chơi trước ngày phát coin (5/2024).",
            "Hamster Kombat: nhà làm game nói có 300 triệu người chơi, chưa đầy 5 tháng sau khi ra mắt.",
            "Sau ngày phát coin, phần lớn các game này vắng hẳn người chơi và giá coin giảm mạnh.",
          ],
          note: "Nguồn: Decrypt, CoinMarketCap, 2024",
        },
        en: {
          room: "Games",
          big: "300 million",
          count: { to: 300, suf: " million" },
          head: "Tap-to-earn games pulled in hundreds of millions of people.",
          line: "In 2024 players tapped a coin on screen over and over to collect points, hoping to swap them for real coins.",
          pts: [
            "Notcoin: about 35 million players before its coin handout (May 2024).",
            "Hamster Kombat: its makers claimed 300 million players under 5 months after launch.",
            "After the handouts, most of these games emptied out and their coins fell hard.",
          ],
          note: "Source: Decrypt, CoinMarketCap, 2024",
        },
      },
      {
        scene: "ads",
        tone: SK,
        vi: {
          room: "Kênh của Phong",
          big: "50%",
          count: { to: 50, suf: "%" },
          head: "Chủ kênh được chia nửa tiền quảng cáo, trả bằng Gram.",
          line: "Từ 3/2024, kênh công khai trên Telegram có từ 1.000 người theo dõi được nhận 50% tiền quảng cáo hiện trong kênh.",
          pts: [
            "Người mua quảng cáo trả bằng Gram, nên Telegram thu về rất nhiều Gram.",
            "Tên người dùng đẹp (như @vy) và quà tặng sưu tầm cũng được mua bán bằng Gram.",
            "Chủ kênh rút tiền thưởng không mất phí, hoặc dùng để mua quảng cáo tiếp.",
          ],
          note: "Nguồn: Telegram, 31/3/2024",
        },
        en: {
          room: "Phong's channel",
          big: "50%",
          count: { to: 50, suf: "%" },
          head: "Channel owners get half the ad money, paid in Gram.",
          line: "Since March 2024, public Telegram channels with at least 1,000 followers get 50% of the money from ads shown in them.",
          pts: [
            "Advertisers pay in Gram, so Telegram takes in a lot of Gram.",
            "Short usernames (like @vy) and collectible gifts are also bought and sold for Gram.",
            "Owners withdraw their rewards with no fee, or spend them on more ads.",
          ],
          note: "Source: Telegram, 31 Mar 2024",
        },
      },
    ],
  },

  /* 3 ─────────────────────────────── */
  {
    vi: "Vy gửi tiền cho Phong",
    en: "Vy sends Phong money",
    screens: [
      {
        scene: "wallets",
        tone: WH,
        vi: {
          room: "Ví",
          big: "2 loại ví",
          head: "Telegram có hai kiểu ví, khác nhau ở chỗ ai giữ chìa khoá.",
          line: "Ví giữ hộ: Telegram giữ giúp, quên mật khẩu vẫn lấy lại được. Ví tự giữ: chỉ bạn mở được, mất chìa là mất tiền.",
          pts: [
            "Ví cũ @wallet có hơn 150 triệu người đăng ký, mặc định là ví giữ hộ.",
            "Ví Gram mới có sẵn trong Telegram là ví tự giữ; hơn 1 triệu ví được bật trong 48 giờ (11/2026).",
            "Không đưa cụm từ khôi phục hay mã đăng nhập cho bất kỳ ai, kể cả người xưng là Telegram.",
          ],
          tag: "Trên Telegram, tên là: Wallet · Gram Wallet",
          note: "Nguồn: Decrypt 7/2026; Durov 11/11/2026",
        },
        en: {
          room: "Wallet",
          big: "2 kinds",
          head: "Telegram has two kinds of wallet; the difference is who holds the key.",
          line: "A held-for-you wallet: Telegram keeps it, so a lost password can be recovered. A keep-it-yourself wallet: only you can open it; lose the key, lose the money.",
          pts: [
            "The older @wallet has over 150 million sign-ups and is held-for-you by default.",
            "The new Gram Wallet built into Telegram is keep-it-yourself; over 1 million were switched on in 48 hours (Nov 2026).",
            "Never give your recovery words or login code to anyone, even someone claiming to be Telegram.",
          ],
          tag: "In Telegram: Wallet · Gram Wallet",
          note: "Source: Decrypt Jul 2026; Durov 11 Nov 2026",
        },
      },
      {
        scene: "send",
        tone: SK,
        vi: {
          room: "Phong",
          big: "@phong",
          head: "Gửi tiền giống như gửi một tin nhắn.",
          line: "Vy mở ví ngay trong Telegram, chọn Phong trong danh bạ, nhập số tiền rồi bấm gửi.",
          pts: [
            "Không cần chép dãy địa chỉ dài: chọn đúng Phong trong danh bạ là đủ.",
            "Gửi được Gram hoặc USDT (đô la số) qua mạng TON.",
            "Trước khi bấm gửi, nhìn lại tên người nhận: tiền đi rồi không gọi về được.",
          ],
          tag: "Trên ví, nút bấm là: Send · Gửi",
        },
        en: {
          room: "Phong",
          big: "@phong",
          head: "Sending money works like sending a message.",
          line: "Vy opens the wallet inside Telegram, picks Phong from her contacts, types the amount and taps send.",
          pts: [
            "No long address to copy: picking the right Phong in contacts is enough.",
            "She can send Gram or USDT (a digital dollar) over the TON network.",
            "Before tapping send, check the name again: money can't be called back once it's gone.",
          ],
          tag: "On the wallet, the button is: Send",
        },
      },
      {
        scene: "final",
        tone: MT,
        vi: {
          room: "Phong",
          big: "< 1 giây",
          head: "Tiền tới nơi trong chưa đầy một giây.",
          line: "Từ 9/4/2026, mạng TON viết một trang sổ mới khoảng 0,4 giây một lần, nhanh gấp 6 lần trước đó.",
          pts: [
            "Trước nâng cấp, một lần gửi mất khoảng 10 giây mới chắc chắn.",
            "Tiền đã tới là chốt hẳn: không ai đảo ngược được, kể cả Telegram.",
            "Gửi nhầm người thì chỉ còn cách nhờ chính người đó gửi trả lại.",
          ],
          note: "Nguồn: Cointelegraph, 9/4/2026",
        },
        en: {
          room: "Phong",
          big: "< 1 second",
          head: "The money arrives in under a second.",
          line: "Since 9 April 2026 the TON network writes a new page of its record about every 0.4 seconds, six times faster than before.",
          pts: [
            "Before the upgrade, a payment took about 10 seconds to be certain.",
            "Once it arrives it's final: nobody can reverse it, not even Telegram.",
            "Sent to the wrong person? The only way back is asking them to return it.",
          ],
          note: "Source: Cointelegraph, 9 Apr 2026",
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
        tone: MT,
        vi: {
          room: "Ví · phí",
          big: "< 30 đồng",
          head: "Mỗi lần gửi tốn chưa tới 30 đồng Việt Nam.",
          line: "Tháng 5/2026, phí gửi tiền trên TON giảm khoảng 6 lần, còn chưa tới 0,001 USD, và giữ nguyên dù mạng đông hay vắng.",
          pts: [
            "Phí trả bằng Gram, nên ví thường cần sẵn một ít Gram, kể cả khi bạn chỉ gửi USDT.",
            "Một nửa số phí bị huỷ luôn, nửa còn lại trả công cho các máy ghi sổ.",
            "Rút từ sàn về ví thì sàn thu phí riêng, thường cao hơn nhiều so với phí của mạng.",
          ],
          tag: "Trên ví, tên là: phí mạng (network fee)",
          note: "Nguồn: Durov, CoinDesk, 4–5/2026",
        },
        en: {
          room: "Wallet · fee",
          big: "< $0.001",
          head: "Each payment costs less than a tenth of a cent.",
          line: "In May 2026 TON's sending fee was cut about sixfold, to under $0.001, and it stays the same whether the network is busy or quiet.",
          pts: [
            "Fees are paid in Gram, so a wallet usually needs a little Gram even if you only send USDT.",
            "Half of every fee is destroyed; the other half pays the record-keeping computers.",
            "Withdrawing from an exchange costs the exchange's own fee, usually far above the network fee.",
          ],
          tag: "On the wallet: network fee",
          note: "Source: Durov, CoinDesk, Apr–May 2026",
        },
      },
      {
        scene: "memo",
        tone: NT,
        vi: {
          room: "Nạp lên sàn",
          big: "1 dòng",
          head: "Gửi lên sàn, nhớ chép cả dòng ghi chú.",
          line: "Nhiều sàn dùng chung một địa chỉ cho mọi khách. Dòng ghi chú cho sàn biết khoản tiền này là của bạn.",
          pts: [
            "Trang nạp tiền của sàn đưa hai thứ: địa chỉ và một dãy số ghi chú. Chép cả hai.",
            "Quên ghi chú: tiền vẫn tới sàn nhưng không vào tài khoản bạn. Phải làm đơn nhờ sàn tìm lại, mất nhiều ngày.",
            "Gửi sang ví riêng của bạn bè thì thường không cần ghi chú.",
          ],
          tag: "Trên ví, tên là: Comment / Memo",
          note: "Nguồn: trợ giúp Tonkeeper, Wallet",
        },
        en: {
          room: "Exchange deposit",
          big: "1 line",
          head: "Sending to an exchange? Copy the note line too.",
          line: "Many exchanges use one shared address for every customer. The note tells the exchange this money is yours.",
          pts: [
            "The exchange's deposit page gives two things: an address and a number for the note. Copy both.",
            "Forget the note and the money still reaches the exchange, but not your account. You'll file a request and wait days.",
            "Sending to a friend's own wallet usually needs no note.",
          ],
          tag: "On the wallet: Comment / Memo",
          note: "Source: Tonkeeper and Wallet help pages",
        },
      },
      {
        scene: "scam",
        tone: RK,
        vi: {
          room: "Tin nhắn lạ",
          big: "0 việc",
          head: "Không có gì phải \"nhận\" hay \"đổi\" cả.",
          line: "Kẻ lừa đảo hay lợi dụng tin mới, như vụ đổi tên sang Gram, để dụ bạn bấm vào đường link lạ.",
          pts: [
            "Đổi tên không cần hoán đổi, chuyển đổi hay nhận gì: số dư tự hiện tên GRAM.",
            "Ứng dụng nhỏ nào đòi cụm từ khôi phục của ví là lừa đảo, dù trông giống thật đến đâu.",
            "Coin hay quà lạ bỗng xuất hiện trong ví: đừng bấm vào đường link đi kèm.",
          ],
          note: "Nguồn: DEXTools, 6/2026",
        },
        en: {
          room: "Unknown sender",
          big: "0 steps",
          head: "There's nothing to \"claim\" or \"swap\".",
          line: "Scammers ride on fresh news, like the rename to Gram, to get you to tap a strange link.",
          pts: [
            "The rename needs no swap, migration or claim: your balance simply shows GRAM.",
            "Any mini app asking for your wallet's recovery words is a scam, however real it looks.",
            "Odd coins or gifts suddenly in your wallet? Don't tap the link that comes with them.",
          ],
          note: "Source: DEXTools, Jun 2026",
        },
      },
    ],
  },

  /* 5 ─────────────────────────────── */
  {
    vi: "Ai vận hành, ai quyết định",
    en: "Who runs it, who decides",
    screens: [
      {
        scene: "keepers",
        tone: WH,
        vi: {
          room: "Máy ghi sổ",
          big: "~400",
          count: { to: 400, pre: "~" },
          head: "Khoảng 400 máy tính cùng giữ cuốn sổ.",
          line: "Muốn làm máy ghi sổ, phải khoá một lượng Gram lớn làm tiền cọc. Làm sai sẽ bị phạt trừ vào tiền cọc.",
          pts: [
            "Mức tối thiểu là 300.000 Gram cho mỗi máy, khoảng 240.000 USD (12/2026).",
            "Người có ít Gram có thể gửi chung vào quỹ của một máy để nhận một phần tiền thưởng.",
            "Từ 12/2026, ví trong Telegram cũng cho khoá Gram để nhận thưởng.",
          ],
          tag: "Trên ví, tên là: Staking (khoá tiền nhận thưởng)",
          note: "Nguồn: Durov 5/2026; Blockdaemon; CoinMarketCap 12/2026",
        },
        en: {
          room: "Record-keepers",
          big: "~400",
          count: { to: 400, pre: "~" },
          head: "About 400 computers keep the record together.",
          line: "To run one, you must lock a large amount of Gram as a deposit. Doing the job wrong costs a fine taken from it.",
          pts: [
            "The minimum is 300,000 Gram per computer, about $240,000 (Dec 2026).",
            "People with less Gram can pool it with one computer to share its rewards.",
            "Since Dec 2026 the wallet inside Telegram also lets you lock Gram for rewards.",
          ],
          tag: "On the wallet: Staking (lock to earn)",
          note: "Source: Durov May 2026; Blockdaemon; CoinMarketCap Dec 2026",
        },
      },
      {
        scene: "telegram",
        tone: SK,
        vi: {
          room: "Tin tức TON",
          big: "Số 1",
          head: "Từ 5/2026, Telegram là máy ghi sổ lớn nhất.",
          line: "Telegram khoá khoảng 2,2 triệu Gram để đứng đầu, thay TON Foundation làm bên dẫn dắt mạng.",
          pts: [
            "Durov nói việc này làm mạng vững hơn và kéo thêm nhiều bên khác tham gia.",
            "Người phê bình nói: quyền lực dồn về một công ty đi ngược ý tưởng không ai làm chủ.",
            "Giá Gram tăng hơn 30% trong một ngày sau tin này (4/5/2026).",
          ],
          note: "Nguồn: CoinDesk, Cointelegraph, 5/5/2026",
        },
        en: {
          room: "TON News",
          big: "No. 1",
          head: "Since May 2026, Telegram is the largest record-keeper.",
          line: "Telegram locked about 2.2 million Gram to take the top spot, replacing the TON Foundation as the network's driving force.",
          pts: [
            "Durov says this makes the network sturdier and draws in more players.",
            "Critics say power piling up at one company goes against the idea that nobody owns it.",
            "Gram rose more than 30% in a day on the news (4 May 2026).",
          ],
          note: "Source: CoinDesk, Cointelegraph, 5 May 2026",
        },
      },
      {
        scene: "vote",
        tone: WH,
        vi: {
          room: "Bỏ phiếu",
          big: "81%",
          count: { to: 81, suf: "%" },
          head: "Thay đổi lớn phải được bỏ phiếu.",
          line: "Máy ghi sổ bỏ phiếu cho các nâng cấp. Người giữ Gram bỏ phiếu cho những việc như đổi tên.",
          pts: [
            "Nâng cấp tốc độ 4/2026 cần ít nhất 75% máy ghi sổ (tính theo tiền cọc) đồng ý, qua hai vòng.",
            "Đổi tên sang Gram: 81,22% phiếu đồng ý, bỏ phiếu từ 1 đến 8/6/2026.",
            "Phiếu thường tính theo số Gram nắm giữ, nên ai có nhiều Gram có tiếng nói lớn hơn.",
          ],
          note: "Nguồn: kênh TON, 4–6/2026",
        },
        en: {
          room: "Votes",
          big: "81%",
          count: { to: 81, suf: "%" },
          head: "Big changes have to be voted on.",
          line: "Record-keepers vote on upgrades. Gram holders vote on things like the rename.",
          pts: [
            "The April 2026 speed upgrade needed at least 75% of record-keepers (by deposit) to agree, over two rounds.",
            "Renaming to Gram: 81.22% voted yes, voting 1–8 June 2026.",
            "Votes are usually weighted by Gram held, so whoever holds more has a louder voice.",
          ],
          note: "Source: TON channels, Apr–Jun 2026",
        },
      },
    ],
  },

  /* 6 ─────────────────────────────── */
  {
    vi: "Lịch sử chính",
    en: "The main history",
    screens: [
      {
        scene: "refund",
        tone: NT,
        vi: {
          room: "Lưu trữ · 2018–2020",
          big: "1,7 tỷ USD",
          head: "Gom 1,7 tỷ USD, rồi phải trả lại.",
          line: "Năm 2018 Telegram bán trước đồng Gram cho nhà đầu tư lớn. Cơ quan chứng khoán Mỹ (SEC) kiện, vì coi đó là bán chứng khoán chưa đăng ký.",
          pts: [
            "2018: bán trước khoảng 2,9 tỷ Gram, thu về 1,7 tỷ USD.",
            "24/3/2020: toà án Mỹ cấm phát Gram. Ngày 12/5/2020, Telegram rút khỏi dự án.",
            "26/6/2020: Telegram đồng ý trả lại hơn 1,2 tỷ USD và nộp phạt 18,5 triệu USD.",
          ],
          tag: "Tên gọi lúc đó: Gram",
          note: "Nguồn: SEC, thông cáo 2020-146, 26/6/2020",
        },
        en: {
          room: "Archive · 2018–2020",
          big: "$1.7 billion",
          head: "Raised $1.7 billion, then had to give it back.",
          line: "In 2018 Telegram pre-sold Gram to big investors. The US Securities and Exchange Commission (SEC) sued, calling it an unregistered sale of securities.",
          pts: [
            "2018: about 2.9 billion Gram pre-sold, bringing in $1.7 billion.",
            "24 Mar 2020: a US court blocked Gram's release. On 12 May 2020 Telegram quit the project.",
            "26 Jun 2020: Telegram agreed to return over $1.2 billion and pay an $18.5 million fine.",
          ],
          tag: "Name back then: Gram",
          note: "Source: SEC press release 2020-146, 26 Jun 2020",
        },
      },
      {
        scene: "revive",
        tone: SK,
        vi: {
          room: "Lưu trữ · 2020–2024",
          big: "2020",
          head: "Telegram rút lui, cộng đồng chạy tiếp.",
          line: "Bản thiết kế đã được công khai, nên các nhóm lập trình viên tự dựng lại mạng và gọi đồng coin là Toncoin.",
          pts: [
            "TON Foundation được lập ở Thuỵ Sĩ để lo phát triển mạng.",
            "Từ 2022, Telegram dùng lại TON: bán tên người dùng, rồi gắn ví vào ứng dụng.",
            "4/2024: USDT có mặt trên TON. 6/2024: giá Toncoin lên đỉnh 8,25 USD.",
          ],
          tag: "Tên gọi lúc đó: Toncoin (TON)",
          note: "Nguồn: ForkLog; The Block; CryptoTicker",
        },
        en: {
          room: "Archive · 2020–2024",
          big: "2020",
          head: "Telegram stepped back; the community carried on.",
          line: "The blueprints were public, so groups of developers rebuilt the network themselves and called the coin Toncoin.",
          pts: [
            "The TON Foundation was set up in Switzerland to look after development.",
            "From 2022 Telegram started using TON again: selling usernames, then adding a wallet to the app.",
            "Apr 2024: USDT arrived on TON. Jun 2024: Toncoin peaked at $8.25.",
          ],
          tag: "Name back then: Toncoin (TON)",
          note: "Source: ForkLog; The Block; CryptoTicker",
        },
      },
      {
        scene: "return",
        tone: MT,
        vi: {
          room: "Lưu trữ · 2026",
          big: "2026",
          head: "Năm Telegram quay về.",
          line: "Durov gọi kế hoạch năm 2026 là \"Make TON Great Again\": mạng nhanh hơn, phí thấp hơn, Telegram nắm vai trò chính.",
          pts: [
            "4/2026: nhanh gấp 6 lần. 5/2026: phí giảm 6 lần, Telegram thành máy ghi sổ lớn nhất.",
            "15/6/2026: đồng coin lấy lại tên gốc là Gram.",
            "11/2026: ví Gram tự giữ có sẵn trong Telegram; hơn 1 triệu ví được bật trong 48 giờ.",
          ],
          note: "Nguồn: Cointelegraph, The Block, 2026",
        },
        en: {
          room: "Archive · 2026",
          big: "2026",
          head: "The year Telegram came back.",
          line: "Durov called his 2026 plan \"Make TON Great Again\": a faster network, lower fees, and Telegram in the lead role.",
          pts: [
            "Apr 2026: six times faster. May 2026: fees cut sixfold; Telegram becomes the largest record-keeper.",
            "15 Jun 2026: the coin takes back its original name, Gram.",
            "Nov 2026: a keep-it-yourself Gram wallet is built into Telegram; over 1 million switched on in 48 hours.",
          ],
          note: "Source: Cointelegraph, The Block, 2026",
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
        scene: "outage",
        tone: RK,
        vi: {
          room: "Trạng thái mạng",
          big: "6 giờ",
          head: "Ngày cả mạng đứng hình vì một đồng coin vui.",
          line: "Tháng 8/2024, quá nhiều người cùng nhận đồng DOGS. Mạng TON ngừng ghi sổ khoảng 6 giờ, rồi lại dừng thêm lần nữa ngay hôm sau.",
          pts: [
            "Binance, Bybit tạm khoá nạp và rút qua mạng TON.",
            "Đội ngũ TON cho biết không ai mất tiền; lệnh đang chờ được xử lý khi mạng chạy lại.",
            "Từ 4/2026 mạng được nâng cấp lớn, nhưng chưa có gì bảo đảm sẽ không dừng lần nữa.",
          ],
          tag: "Tên đồng coin: DOGS",
          note: "Nguồn: The Block, Cointelegraph, 28–29/8/2024",
        },
        en: {
          room: "Network status",
          big: "6 hours",
          head: "The day the whole network froze over a fun coin.",
          line: "In August 2024 too many people claimed the DOGS coin at once. TON stopped writing its record for about 6 hours, then stopped again the next day.",
          pts: [
            "Binance and Bybit paused deposits and withdrawals on TON.",
            "The TON team said nobody lost money; waiting payments went through once it restarted.",
            "A major upgrade came in April 2026, but nothing guarantees it won't stop again.",
          ],
          tag: "The coin: DOGS",
          note: "Source: The Block, Cointelegraph, 28–29 Aug 2024",
        },
      },
      {
        scene: "durov",
        tone: RK,
        vi: {
          room: "Tin tức",
          big: "1 người",
          head: "Tin tức về một người kéo giá lên xuống.",
          line: "Pavel Durov sáng lập Telegram và dẫn dắt TON. Mỗi rắc rối pháp lý của ông thường kéo giá Gram đi theo.",
          pts: [
            "8/2024: Durov bị bắt ở Pháp vì cáo buộc liên quan nội dung phạm pháp trên Telegram; cuộc điều tra vẫn tiếp tục.",
            "29/7/2026: Nga cáo buộc ông tiếp tay khủng bố và phát lệnh truy nã quốc tế.",
            "Ông phủ nhận các cáo buộc; Telegram gọi vụ ở Pháp là \"vô lý\".",
          ],
          note: "Nguồn: Reuters qua The Moscow Times; The Block; Cointelegraph",
        },
        en: {
          room: "News",
          big: "1 person",
          head: "News about one man moves the price.",
          line: "Pavel Durov founded Telegram and leads TON. His legal troubles tend to drag Gram's price along.",
          pts: [
            "Aug 2024: Durov was arrested in France over illegal content on Telegram; the investigation is still open.",
            "29 Jul 2026: Russia accused him of aiding terrorism and issued an international warrant.",
            "He denies the charges; Telegram called the French case \"absurd\".",
          ],
          note: "Source: Reuters via The Moscow Times; The Block; Cointelegraph",
        },
      },
      {
        scene: "frozen",
        tone: NT,
        vi: {
          room: "Kho Gram",
          big: "1,08 tỷ",
          head: "Hơn 1 tỷ Gram bị đóng băng sắp được mở lại.",
          line: "Năm 2023, cộng đồng khoá 4 năm các ví đào coin từ sớm nhưng chưa từng dùng. Hạn mở là tháng 2/2027.",
          pts: [
            "Số này bằng khoảng 1/5 tổng số Gram.",
            "Telegram đã bán hơn 450 triệu USD Gram trong năm 2025 (theo Financial Times).",
            "Nhiều Gram được bán ra cùng lúc có thể đè giá xuống.",
          ],
          note: "Nguồn: Cointelegraph 22/2/2023; Cointelegraph 2025",
        },
        en: {
          room: "Gram supply",
          big: "1.08 billion",
          head: "Over 1 billion frozen Gram will soon unlock.",
          line: "In 2023 the community locked, for 4 years, early mining wallets that had never been used. They unlock in February 2027.",
          pts: [
            "That's about one fifth of all Gram.",
            "Telegram sold over $450 million of Gram in 2025 (per the Financial Times).",
            "A lot of Gram sold at once can push the price down.",
          ],
          note: "Source: Cointelegraph 22 Feb 2023; Cointelegraph 2025",
        },
      },
    ],
  },

  /* 8 ─────────────────────────────── */
  {
    vi: "Đồng Gram và giá",
    en: "The Gram coin and its price",
    screens: [
      {
        scene: "price",
        tone: SK,
        vi: {
          room: "Giá Gram",
          big: "0,79 USD",
          count: { to: 0.79, dec: 2, suf: " USD" },
          head: "Một Gram khoảng 0,79 USD (8/12/2026).",
          line: "Giá cao nhất từng là 8,25 USD (6/2024). So với đỉnh, cứ 10 đồng thì nay còn chưa tới 1 đồng.",
          pts: [
            "Tổng giá trị mọi đồng Gram đang lưu hành: khoảng 2,3 tỷ USD.",
            "Chỉ trong 7 ngày đầu tháng 12/2026, giá giảm khoảng 19%.",
            "Giá chạy theo tin Telegram: tăng hơn 30% trong một ngày (5/2026), rơi 22% trong một ngày (4/12/2026).",
          ],
          note: "Nguồn: CoinMarketCap, TokenPost, 8/12/2026",
        },
        en: {
          room: "Gram price",
          big: "$0.79",
          count: { to: 0.79, dec: 2, pre: "$" },
          head: "One Gram is about $0.79 (8 Dec 2026).",
          line: "The highest price was $8.25 (June 2024). Measured from the peak, every $10 is now worth less than $1.",
          pts: [
            "All Gram in circulation is worth about $2.3 billion.",
            "In the first 7 days of December 2026 alone, the price fell about 19%.",
            "It follows Telegram news: up over 30% in a day (May 2026), down 22% in a day (4 Dec 2026).",
          ],
          note: "Source: CoinMarketCap, TokenPost, 8 Dec 2026",
        },
      },
      {
        scene: "supply",
        tone: WH,
        vi: {
          room: "Số lượng Gram",
          big: "5,29 tỷ",
          head: "Gram không có giới hạn số lượng.",
          line: "Mỗi trang sổ mới sinh thêm Gram để trả công máy ghi sổ. Một nửa phí bị huỷ để bù lại một phần.",
          pts: [
            "Lúc đầu có 5 tỷ Gram; nay khoảng 5,29 tỷ, trong đó khoảng 2,9 tỷ đang lưu hành.",
            "Mạng nhanh hơn từ 4/2026 nên lượng Gram mới dự kiến tăng từ khoảng 0,6% lên 3,6% mỗi năm.",
            "Đã có đề xuất giảm tiền thưởng cho mỗi trang sổ để kìm bớt lượng Gram mới.",
          ],
          note: "Nguồn: Cointelegraph 9/4/2026; ForkLog; CoinMarketCap 12/2026",
        },
        en: {
          room: "Gram supply",
          big: "5.29 billion",
          head: "There is no cap on the number of Gram.",
          line: "Each new page of the record creates fresh Gram to pay the record-keepers. Half of all fees are destroyed to offset part of it.",
          pts: [
            "It started at 5 billion; now about 5.29 billion, of which about 2.9 billion circulate.",
            "Since the April 2026 speed-up, new Gram is expected to rise from about 0.6% to 3.6% a year.",
            "There's a proposal to cut the reward per page to slow down new Gram.",
          ],
          note: "Source: Cointelegraph 9 Apr 2026; ForkLog; CoinMarketCap Dec 2026",
        },
      },
      {
        scene: "where",
        tone: SK,
        vi: {
          room: "Sàn",
          big: "GRAM",
          head: "Muốn mua bán, tìm mã GRAM trên sàn.",
          line: "Gram có trên nhiều sàn lớn. Trên mạng TON, Gram còn dùng để trả phí, khoá nhận thưởng và mua quảng cáo.",
          pts: [
            "Coinbase nhận Toncoin từ 11/2025; Upbit (Hàn Quốc) nhận Gram từ 6/2026.",
            "Một công ty niêm yết ở Mỹ (TON Strategy) nắm khoảng 235 triệu Gram, khoảng 4,4% tổng số.",
            "Rút Gram về ví: chọn đúng mạng TON, và nhớ dòng ghi chú nếu nơi nhận yêu cầu.",
          ],
          tag: "Trên sàn, cặp giao dịch: GRAM/USDT",
          note: "Nguồn: Messari; CoinMarketCap 6/2026; TON Strategy Q3/2026",
        },
        en: {
          room: "Exchanges",
          big: "GRAM",
          head: "To buy or sell, look for GRAM on an exchange.",
          line: "Gram trades on many big exchanges. On TON itself it pays fees, can be locked for rewards and buys ads.",
          pts: [
            "Coinbase listed Toncoin in Nov 2025; Upbit (South Korea) listed Gram in Jun 2026.",
            "A US-listed company (TON Strategy) holds about 235 million Gram, about 4.4% of all of it.",
            "Withdrawing to a wallet: pick the TON network, and add the note if the receiver asks for one.",
          ],
          tag: "On exchanges, the pair: GRAM/USDT",
          note: "Source: Messari; CoinMarketCap Jun 2026; TON Strategy Q3 2026",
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
        scene: "sum",
        tone: WH,
        vi: {
          room: "Vy",
          big: "1 câu",
          head: "TON là mạng tiền nằm ngay trong ứng dụng nhắn tin.",
          line: "Gửi tiền dễ như gửi tin nhắn, nhanh và gần như miễn phí. Đổi lại, số phận của nó gắn chặt với một công ty và một người.",
          pts: [
            "Dùng để: gửi tiền cho người quen, chơi game, mua quảng cáo, nhận tiền từ kênh.",
            "Dùng đúng: hiểu ví mình đang dùng, ghi chú khi nạp sàn, xem lại tên trước khi gửi.",
            "Cẩn thận: đường link lạ, ứng dụng đòi cụm từ khôi phục, và giá lên xuống rất mạnh.",
          ],
        },
        en: {
          room: "Vy",
          big: "1 line",
          head: "TON is a money network living inside a chat app.",
          line: "Sending money is as easy as a message, fast and nearly free. The trade-off: its fate is tied to one company and one man.",
          pts: [
            "Use it for: paying friends, games, buying ads, earning from a channel.",
            "Use it right: know which wallet you have, add the note for exchanges, check the name before sending.",
            "Watch out for: strange links, apps asking for recovery words, and very sharp price swings.",
          ],
        },
      },
      {
        scene: "plus",
        tone: MT,
        vi: {
          room: "Ghi chú · mặt mạnh",
          big: "+3",
          head: "Mặt mạnh: gần người dùng, nhanh và rẻ.",
          line: "Ba điều khiến TON khác các mạng khác.",
          pts: [
            "Có sẵn trong ứng dụng gần 1 tỷ người dùng, không phải tải thêm gì.",
            "Chốt giao dịch dưới 1 giây, phí chưa tới 0,001 USD.",
            "Telegram dồn sức phát triển: ví tự giữ, quảng cáo, quà tặng, ứng dụng nhỏ.",
          ],
        },
        en: {
          room: "Notes · strengths",
          big: "+3",
          head: "Strengths: close to people, fast and cheap.",
          line: "Three things that set TON apart.",
          pts: [
            "Already inside an app with nearly 1 billion users; nothing extra to download.",
            "Final in under a second, for a fee under $0.001.",
            "Telegram is pushing hard: own-key wallet, ads, gifts, mini apps.",
          ],
        },
      },
      {
        scene: "minus",
        tone: RK,
        vi: {
          room: "Ghi chú · mặt yếu",
          big: "−3",
          head: "Mặt yếu: phụ thuộc, giá biến động, thêm nhiều Gram mới.",
          line: "Ba điều cần nhớ trước khi giữ Gram.",
          pts: [
            "Phụ thuộc Telegram và Durov: tin xấu về họ là tin xấu cho Gram.",
            "Mạng từng dừng 6 giờ; giá đã mất khoảng 90% so với đỉnh.",
            "Hơn 1 tỷ Gram đóng băng sẽ mở vào 2/2027, và mỗi năm lại có thêm Gram mới.",
          ],
          note: "Nội dung giáo dục, không phải lời khuyên đầu tư",
        },
        en: {
          room: "Notes · weaknesses",
          big: "−3",
          head: "Weaknesses: dependence, price swings, ever more Gram.",
          line: "Three things to remember before holding Gram.",
          pts: [
            "It depends on Telegram and Durov: bad news for them is bad news for Gram.",
            "The network once stopped for 6 hours; the price is down about 90% from its peak.",
            "Over 1 billion frozen Gram unlock in Feb 2027, and new Gram is added every year.",
          ],
          note: "Educational content, not investment advice",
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
    cover: "Bìa",
    route: "Các chương",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote: "Mọi con số trong bài đều có nguồn bên dưới. Số thay đổi hằng ngày (như giá) có ghi ngày.",
    accessed: "truy cập",
    disclaimerTitle: "Lưu ý",
    disclaimer: "Nội dung giáo dục, không phải lời khuyên đầu tư. Bài không dự đoán giá và không khuyên mua hay bán. Tiền mã hoá có thể mất giá rất nhanh; gửi nhầm thì không lấy lại được.",
    reduced: "Bạn đang bật chế độ giảm chuyển động, nên các hiệu ứng đã được tắt.",
    credits: "Biểu tượng TON và Telegram do người duyệt cung cấp, chỉ dùng để minh hoạ. Bài không liên kết với Telegram hay TON Foundation.",
    backToTop: "Về đầu trang",
    today: "Hôm nay",
    online: "trực tuyến",
    read: "đã xem",
  },
  en: {
    chapter: "Chapter",
    menu: "Contents",
    close: "Close",
    cover: "Cover",
    route: "Chapters",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Every figure on this page has a source below. Numbers that change daily (like the price) carry a date.",
    accessed: "accessed",
    disclaimerTitle: "Note",
    disclaimer: "Educational content, not investment advice. This page makes no price predictions and doesn't tell you to buy or sell. Crypto can lose value fast, and money sent by mistake can't be pulled back.",
    reduced: "Reduced motion is on, so the animations are switched off.",
    credits: "TON and Telegram marks supplied by the reviewer, used for illustration only. This page isn't affiliated with Telegram or the TON Foundation.",
    backToTop: "Back to top",
    today: "Today",
    online: "online",
    read: "read",
  },
};
