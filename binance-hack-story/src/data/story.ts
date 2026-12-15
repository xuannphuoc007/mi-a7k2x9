/**
 * Binance 2026 — "Phi vụ trong bóng tối" (The Heist in the Dark).
 * One idea all the way through: the whole page is one blueprint of "the Binance building", lying in the dark.
 * A flashlight follows the thief's trail room by room: the street, the engineers' rooms, the internal AI hub,
 * the signing room, the hot-wallet vault with ten exit doors, the nets outside, then the fog where the money is laundered.
 * The thief is a faceless shadow until the FBI names it. A case board in the corner fills in as the story goes.
 * Times are Vietnam time (UTC+7); Binance's own timeline is in UTC+8.
 * Character: chị Thảo, an illustrative customer who keeps 2,000 USDT on Binance.
 */
import type { CamKey } from "./map";

export type SceneKey =
  | "vault" | "signer" | "staff"
  | "ad" | "caught" | "orgmap"
  | "recruit" | "interview" | "assignment"
  | "dormant" | "aitool" | "token"
  | "container" | "fifty" | "nokey"
  | "xrp" | "ten" | "total"
  | "nets" | "refill" | "gates"
  | "fbi" | "fog" | "back"
  | "safuHalf" | "lesson" | "summary";

export type Tag = { k: string; t: string };
export type Text = { big: string; head: string; line: string; tags: [Tag, Tag]; name?: string; note?: string };
export type Screen = { scene: SceneKey; cam: CamKey; portrait?: "cz" | "teng"; vi: Text; en: Text };
export type Chapter = { vi: string; en: string; date: { vi: string; en: string }; room: { vi: string; en: string }; screens: Screen[] };

const W = (vi: string, en: string) => ({ vi, en });
const T = (k: string, t: string): Tag => ({ k, t });

export const cover = {
  vi: {
    kicker: "Sự kiện lớn · Sàn Binance · Đêm 29/10/2026",
    title: "Phi vụ trong bóng tối",
    head: "Không ai phá két. Kẻ trộm đi bằng cửa của nhân viên.",
    line: "Rạng sáng 30/10/2026 (giờ Việt Nam), khoảng 6,3 tỷ USD rời các ví của sàn Binance. Đây là vụ trộm tiền số lớn nhất từng ghi nhận. Kẻ trộm đã chuẩn bị suốt bốn tháng trong bóng tối.",
    why: "Vì sao nên quan tâm: tiền để trên sàn an toàn đến đâu không chỉ nằm ở cái két, mà ở từng chiếc máy tính có quyền mở két.",
    read: "Đọc khoảng 10 phút",
    big: "≈ 6,3 tỷ USD",
    bigNote: "rời khỏi két trong một đêm",
    suspect: "Thủ phạm",
    cta: "Cuộn xuống. Cầm đèn pin, đi theo dấu chân.",
  },
  en: {
    kicker: "Big events · The Binance exchange · Night of 29 Oct 2026",
    title: "The Heist in the Dark",
    head: "Nobody broke the vault. The thieves came in through an employee's door.",
    line: "Before dawn on 30 October 2026 (Vietnam time), about $6.3 billion left the Binance exchange's wallets, the largest crypto theft ever recorded. The thieves had prepared for four months in the dark.",
    why: "Why it matters: how safe money on an exchange is depends not only on the vault, but on every computer that can open it.",
    read: "About a 10-minute read",
    big: "≈ $6.3 billion",
    bigNote: "left the vault in one night",
    suspect: "Suspect",
    cta: "Scroll down. Take the flashlight and follow the footprints.",
  },
};

export const chapters: Chapter[] = [
  {
    vi: "Toà nhà và cái két", en: "The building and the vault", date: W("Trước tháng 10/2026", "Before Oct 2026"), room: W("Két ví nóng", "Hot-wallet vault"),
    screens: [
      {
        scene: "vault", cam: "vault",
        vi: { big: "Ví nóng", head: "Sàn giữ một phần tiền khách trong két luôn mở.", line: "Két này luôn nối mạng để trả ngay các lệnh rút hằng ngày. Phần lớn tiền còn lại nằm ở két cất kỹ, ít khi mở.", tags: [T("Chị Thảo thấy", "Tài khoản Binance của chị có 2.000 USDT, rút lúc nào cũng được."), T("Bên trong", "Tiền của chị nằm chung với tiền của mọi khách, một phần ở chính cái két luôn mở này.")], name: "Tên gọi: ví nóng (hot wallet)", note: "Chị Thảo là nhân vật minh hoạ." },
        en: { big: "Hot wallets", head: "An exchange keeps some customer money in an always-open vault.", line: "This vault stays online so everyday withdrawals are paid at once. Most of the rest sits in a locked-away vault that is rarely opened.", tags: [T("Thảo sees", "Her Binance account shows 2,000 USDT she can withdraw any time."), T("Inside", "Her money is pooled with everyone else's, partly in this always-open vault.")], name: "Name: hot wallet", note: "Thảo is an illustrative character." },
      },
      {
        scene: "signer", cam: "sign",
        vi: { big: "0 chìa khoá", head: "Không ai cầm trọn chìa khoá của két.", line: "Chìa được chia thành nhiều mảnh, cất ở nhiều nơi. Một máy ký ghép các mảnh lại mỗi khi hệ thống của sàn gửi lệnh chuyển tiền.", tags: [T("Điểm mạnh", "Trộm một chiếc máy hay mua chuộc một người không đủ để mở két."), T("Điểm yếu", "Máy ký làm theo lệnh từ hệ thống nội bộ. Ai điều khiển được hệ thống thì máy ký cũng nghe theo.")], name: "Tên gọi: ký nhiều bên (MPC)" },
        en: { big: "0 keys", head: "Nobody holds a whole key to the vault.", line: "The key is split into pieces kept in different places. A signing machine joins them whenever the exchange's own systems send a transfer order.", tags: [T("Strength", "Stealing one computer or bribing one person isn't enough to open it."), T("Weakness", "The signing machine obeys orders from the internal systems. Whoever controls those systems is obeyed too.")], name: "Name: multi-party computation (MPC)" },
      },
      {
        scene: "staff", cam: "people",
        vi: { big: "Nhân viên", head: "Cửa vào thật sự là máy tính của nhân viên.", line: "Kỹ sư cần quyền vào hệ thống để làm việc mỗi ngày. Vì thế chiếc laptop của họ cũng là một chiếc chìa, dù không ai gọi nó như vậy.", tags: [T("Kẻ trộm biết", "Nhóm này chuyên nhắm vào con người ở các công ty tiền số, không đánh thẳng vào két."), T("Đã từng xảy ra", "Vụ Bybit tháng 2/2025 cũng bắt đầu từ máy tính của một lập trình viên.")] },
        en: { big: "Staff", head: "The real way in is an employee's computer.", line: "Engineers need access to the systems to do their jobs every day. So their laptops are keys too, even if nobody calls them that.", tags: [T("The thieves know", "This group targets the people at crypto companies rather than attacking the vault head-on."), T("It has happened", "The Bybit hack in February 2025 also began on a developer's computer.")] },
      },
    ],
  },
  {
    vi: "Lối vào thứ nhất", en: "The first way in", date: W("Tháng 6/2026", "June 2026"), room: W("Phòng kỹ sư A", "Engineer A's room"),
    screens: [
      {
        scene: "ad", cam: "ad",
        vi: { big: "Tháng 6", head: "Một kỹ sư tải phải bộ cài đã bị đánh tráo.", line: "Kỹ sư A thuộc nhóm phụ trách ví. Khi tìm một công cụ AI hỗ trợ viết code, người này tải về một bộ cài phần mềm quen thuộc đã bị cài mã độc.", tags: [T("Kỹ sư A thấy", "Bộ cài Homebrew, công cụ mà rất nhiều lập trình viên dùng hằng ngày."), T("Thật ra", "Bản cài đã bị sửa để mang theo phần mềm gián điệp.")], note: "Binance gọi người này là \"Kỹ sư A\" và không công bố tên." },
        en: { big: "June", head: "An engineer downloads a swapped installer.", line: "Engineer A worked on the wallet team. Looking for an AI coding tool, they downloaded a familiar software installer that had been laced with malware.", tags: [T("Engineer A sees", "A Homebrew installer, a tool countless developers use every day."), T("In fact", "The installer had been altered to carry spyware.")], note: "Binance calls this person \"Engineer A\" and has not named them." },
      },
      {
        scene: "caught", cam: "A",
        vi: { big: "Đã chặn", head: "Binance phát hiện và đóng cửa ngay.", line: "Sàn phát hiện mã độc, thay máy mới cho kỹ sư A, đổi toàn bộ mật khẩu và thông tin đăng nhập.", tags: [T("Tưởng như", "Lối vào đã bị bịt kín."), T("Nhưng", "Kẻ trộm đã kịp biết kỹ sư A làm việc gì, và đồng nghiệp quanh A là những ai.")] },
        en: { big: "Blocked", head: "Binance spots it and shuts the door.", line: "The exchange found the malware, gave Engineer A a new computer and changed every password and login credential.", tags: [T("It seemed", "The way in was sealed."), T("But", "The thieves had already learned what Engineer A did, and who A's colleagues were.")] },
      },
      {
        scene: "orgmap", cam: "Amap",
        vi: { big: "1 sơ đồ", head: "Thứ bị lấy đi là một tấm bản đồ người.", line: "Không mất đồng nào. Nhưng kẻ trộm đã biết ai làm việc gì quanh cái két, và lần sau chúng chọn người khác để nhắm vào.", tags: [T("Với kẻ trộm", "Một danh sách những người cần tiếp cận."), T("Đáng sợ ở chỗ", "Lần thất bại đầu tiên vẫn mang về thứ chúng cần. Chúng không vội.")] },
        en: { big: "1 map", head: "What was taken was a map of people.", line: "Not a cent was lost. But the thieves now knew who did what around the vault, and next time they picked someone else.", tags: [T("For the thieves", "A list of people to approach."), T("The chilling part", "The failed first try still brought back what they needed. They were in no hurry.")] },
      },
    ],
  },
  {
    vi: "Buổi phỏng vấn", en: "The interview", date: W("Tháng 9/2026", "September 2026"), room: W("Phòng kỹ sư B", "Engineer B's room"),
    screens: [
      {
        scene: "recruit", cam: "job",
        vi: { big: "Tháng 9", head: "Kỹ sư B nhận được một lời mời làm việc.", line: "Một người xưng là \"giám đốc dự án\" liên hệ kỹ sư B qua một trang tuyển dụng, mời ứng tuyển vào một vị trí hấp dẫn.", tags: [T("Kỹ sư B thấy", "Một cơ hội nghề nghiệp, giống hàng trăm lời mời khác."), T("Thật ra", "Một nhân vật được dựng sẵn để tiếp cận đúng người có quyền trong hệ thống.")] },
        en: { big: "September", head: "Engineer B receives a job offer.", line: "Someone calling themselves a \"project director\" contacted Engineer B on a job platform about an attractive role.", tags: [T("Engineer B sees", "A career opportunity, like hundreds of others."), T("In fact", "A persona built to reach exactly the person with access to the systems.")] },
      },
      {
        scene: "interview", cam: "jobB",
        vi: { big: "2 vòng", head: "Phỏng vấn với \"nhân sự\", rồi với \"CEO\".", line: "Vòng hai diễn ra trên một ứng dụng chat. Từ đầu đến cuối, mọi thứ trông như một quy trình tuyển dụng nghiêm túc.", tags: [T("Chiêu này nhắm vào", "Lòng tin và mong muốn tiến thân, thứ mà phần mềm bảo mật không chặn được."), T("Chiêu cũ", "Phỏng vấn giả đã được dùng để tấn công người làm trong giới tiền số từ nhiều năm nay.")] },
        en: { big: "2 rounds", head: "Interviews with \"HR\", then with the \"CEO\".", line: "The second round took place on a chat app. From start to finish it looked like a serious hiring process.", tags: [T("It targets", "Trust and ambition, which security software cannot block."), T("An old trick", "Fake interviews have been used against people in crypto for years.")] },
      },
      {
        scene: "assignment", cam: "B",
        vi: { big: "1 bài test", head: "\"Bài kiểm tra\" là một gói code có gài bẫy.", line: "Kỹ sư B được yêu cầu tải về một gói code để làm bài. Lúc cài đặt, mã độc lặng lẽ thay một mảnh của công cụ lập trình quen thuộc pyenv.", tags: [T("Phần mềm bảo vệ thấy", "Không có gì lạ. Đây là lỗ hổng chưa ai biết, nên không bị phát hiện."), T("Từ lúc đó", "Máy của kỹ sư B có một cánh cửa mở sẵn cho kẻ trộm.")], name: "Tên gọi: lỗ hổng zero-day" },
        en: { big: "1 test", head: "The \"assignment\" is a code package with a trap.", line: "Engineer B was asked to download a code package for the task. During installation, malware quietly replaced part of a familiar developer tool, pyenv.", tags: [T("Security software sees", "Nothing unusual. It was a flaw nobody knew about yet, so it went undetected."), T("From then on", "Engineer B's computer had a door left open for the thieves.")], name: "Name: zero-day" },
      },
    ],
  },
  {
    vi: "Đi xuyên tường", en: "Through the walls", date: W("9/2026 – 20/10/2026", "Sep – 20 Oct 2026"), room: W("Trợ lý AI nội bộ", "Internal AI hub"),
    screens: [
      {
        scene: "dormant", cam: "B",
        vi: { big: "Vài tuần", head: "Mã độc nằm im và chờ.", line: "Không chuyển tiền, không phá gì. Kẻ trộm chỉ quan sát từ bên trong máy của kỹ sư B và tìm đường đi tiếp.", tags: [T("Binance thấy", "Máy tính chạy bình thường, không có cảnh báo nào."), T("Bên trong", "Một vị khách không mời đang học cách cả hệ thống vận hành.")] },
        en: { big: "Weeks", head: "The malware lies still and waits.", line: "No transfers, no damage. The thieves just watched from inside Engineer B's computer and looked for the next step.", tags: [T("Binance sees", "A computer running normally, no alerts at all."), T("Inside", "An uninvited guest learning how the whole system works.")] },
      },
      {
        scene: "aitool", cam: "AI",
        vi: { big: "20/10", head: "Một trợ lý AI nội bộ thành lối đi giữa các phòng.", line: "Từ máy kỹ sư B, kẻ trộm đi qua một công cụ AI dùng trong nội bộ Binance để chiếm thêm máy của kỹ sư A và kỹ sư C.", tags: [T("Công cụ này để", "Giúp nhân viên làm việc nhanh hơn, nên nó được nối tới nhiều máy."), T("Thành ra", "Chiếm được một máy là lần ra được những máy khác.")] },
        en: { big: "20 Oct", head: "An internal AI assistant becomes a corridor between rooms.", line: "From Engineer B's computer, the thieves went through an AI tool used inside Binance to take over Engineer A's and Engineer C's machines.", tags: [T("The tool is meant to", "Help staff work faster, so it is connected to many computers."), T("So", "Owning one machine led to the others.")] },
      },
      {
        scene: "token", cam: "A",
        vi: { big: "1 thẻ quyền", head: "Trên máy kỹ sư A có thứ chúng cần.", line: "Đó là một thẻ quyền cho phép đưa chương trình lên chạy trong hệ thống thật của sàn. Kỹ sư A chính là người mà kẻ trộm đã đánh dấu từ tháng 6.", tags: [T("Với thẻ này", "Kẻ trộm chạy được chương trình của mình ngay bên trong, như người của Binance."), T("Đích đến", "Phòng máy ký, nơi các lệnh chuyển tiền được ký.")], name: "Tên gọi: token có quyền triển khai" },
        en: { big: "1 access pass", head: "Engineer A's computer holds what they need.", line: "A pass that allowed programs to be launched inside the exchange's live systems. Engineer A was the very person the thieves had marked back in June.", tags: [T("With this pass", "The thieves could run their own program inside, as if they were Binance staff."), T("Destination", "The signing room, where transfer orders are signed.")], name: "Name: deployment token" },
      },
    ],
  },
  {
    vi: "Đêm 29/10", en: "The night of 29 October", date: W("30/10/2026, giờ VN", "30 Oct 2026, Vietnam time"), room: W("Phòng máy ký", "The signing room"),
    screens: [
      {
        scene: "container", cam: "C",
        vi: { big: "00:15", head: "Nửa đêm, kẻ trộm ngồi vào máy của kỹ sư C.", line: "Chúng dùng thẻ quyền lấy từ máy kỹ sư A để dựng một chương trình trong hệ thống, rồi chạy đoạn mã độc. Việc chuẩn bị kéo dài gần ba tiếng.", tags: [T("Giờ Việt Nam", "Từ 00:15 đến 02:56 ngày 30/10/2026, tức tối 29/10 theo giờ quốc tế."), T("Hệ thống thấy", "Một kỹ sư có quyền đang làm việc khuya.")] },
        en: { big: "00:15", head: "At midnight, the thieves sit at Engineer C's computer.", line: "Using the pass taken from Engineer A, they launched a program inside the systems and ran their malicious script. The set-up took nearly three hours.", tags: [T("Vietnam time", "00:15 to 02:56 on 30 Oct 2026, the evening of 29 Oct in UTC."), T("The system sees", "An authorised engineer working late.")] },
      },
      {
        scene: "fifty", cam: "sign",
        vi: { big: "50 lệnh", head: "Máy ký ký hết, vì lệnh đến từ bên trong.", line: "Đoạn mã gửi đi 50 giao dịch đã được ký. Trên mạng Ethereum, chúng trao cho chương trình của kẻ trộm một phần quyền điều khiển ví nóng.", tags: [T("Máy ký thấy", "Lệnh đến từ hệ thống nội bộ, theo đúng đường đi quen thuộc."), T("Thật ra", "Người ra lệnh là kẻ trộm. Không có ai phải bấm nút ký cả.")], name: "Tên gọi: uỷ quyền EIP-7702" },
        en: { big: "50 orders", head: "The signing machine signs them all, because they come from inside.", line: "The script sent out 50 signed transactions. On Ethereum, they gave the thieves' program partial control over the hot wallets.", tags: [T("The signer sees", "Orders from the internal systems, along the usual route."), T("In fact", "The thieves gave the orders. Nobody had to press \"sign\".")], name: "Name: EIP-7702 delegation" },
      },
      {
        scene: "nokey", cam: "signVault",
        vi: { big: "Không rút lại được", head: "Muốn thu hồi quyền, lại không có chìa để làm.", line: "Dừng rút tiền cũng không chặn được, vì quyền đã được ghi lên mạng. Két không có một chìa duy nhất, nên Binance phải tự nghĩ ra cách thu hồi riêng.", tags: [T("Điểm mạnh hôm qua", "Chìa chia nhiều mảnh khiến két khó bị trộm."), T("Thành chỗ chậm đêm nay", "Cũng chính thiết kế đó làm việc khoá cửa lại mất nhiều giờ.")] },
        en: { big: "No undo", head: "To revoke the access, there was no key to do it with.", line: "Pausing withdrawals didn't stop it, because the access was already written on the network. With no single key, Binance had to devise its own way to revoke it.", tags: [T("Yesterday's strength", "Split keys make the vault hard to steal."), T("Tonight's delay", "The same design made locking the door take hours.")] },
      },
    ],
  },
  {
    vi: "Hai mươi phút, mười cánh cửa", en: "Twenty minutes, ten doors", date: W("Rạng sáng 30/10/2026", "Early 30 Oct 2026"), room: W("Mười cửa thoát", "Ten exit doors"),
    screens: [
      {
        scene: "xrp", cam: "doors",
        vi: { big: "03:05", head: "Cánh cửa đầu tiên bật mở.", line: "Trong 4 phút, 5 ví nóng gửi 233,46 triệu XRP tới địa chỉ của kẻ trộm. Ngay sau đó là SOL và OP, rồi hệ thống mới báo động về các khoản chuyển lớn.", tags: [T("Đã rời đi", "233,46 triệu XRP · khoảng 970.500 SOL · 44,2 triệu OP."), T("Giờ Việt Nam", "03:05–03:09 sáng 30/10/2026.")] },
        en: { big: "03:05", head: "The first door swings open.", line: "In four minutes, five hot wallets sent 233.46 million XRP to the thieves' addresses. SOL and OP followed, and only then did an internal alarm flag the large transfers.", tags: [T("Gone", "233.46M XRP · about 970,500 SOL · 44.2M OP."), T("Vietnam time", "03:05–03:09 on 30 Oct 2026.")] },
      },
      {
        scene: "ten", cam: "lanes",
        vi: { big: "10 mạng", head: "Khoảng 20 phút, tiền chảy ra ở mười nơi cùng lúc.", line: "XRP, Solana, Optimism, Bitcoin, Tron, Ethereum, Arbitrum, Base, Avalanche và Polygon. Chặn được cửa này thì cửa khác đã mở.", tags: [T("Nặng nhất", "18.270 BTC rời đi, cùng một lượng lớn ETH."), T("Đợt cuối", "Khoảng 06:05 trên Avalanche và Polygon. Khoản cuối cùng, 2.961,9 ETH, đi lúc 06:56.")] },
        en: { big: "10 networks", head: "In about 20 minutes, money pours out in ten places at once.", line: "XRP, Solana, Optimism, Bitcoin, Tron, Ethereum, Arbitrum, Base, Avalanche and Polygon. Close one door and another is already open.", tags: [T("Heaviest", "18,270 BTC left, along with a large amount of ETH."), T("Last wave", "Around 06:05 on Avalanche and Polygon. The final transfer, 2,961.9 ETH, left at 06:56.")] },
      },
      {
        scene: "total", cam: "all",
        vi: { big: "≈ 6,3 tỷ USD", head: "Vụ trộm tiền số lớn nhất từng ghi nhận.", line: "Gấp hơn bốn lần vụ Bybit năm 2025. Mãi đến 07:10, Binance mới xoá được quyền mà kẻ trộm cài vào ví.", tags: [T("Mỗi nơi một con số", "Binance: khoảng 6,34 tỷ USD. TRM Labs: 6,36 tỷ. Elliptic: 6,43 tỷ. Mỗi bên tính giá ở một thời điểm khác nhau."), T("Cả năm 2026", "Riêng vụ này chiếm khoảng 72,5% tổng số tiền mất vì hack (DefiLlama, 4/11/2026).")] },
        en: { big: "≈ $6.3 billion", head: "The largest crypto theft ever recorded.", line: "More than four times the 2025 Bybit hack. Only at 07:10 did Binance clear the access the thieves had planted in the wallets.", tags: [T("Different counts", "Binance: about $6.34bn. TRM Labs: $6.36bn. Elliptic: $6.43bn. Each priced the coins at a different moment."), T("All of 2026", "This one hack is about 72.5% of all money lost to hacks (DefiLlama, 4 Nov 2026).")] },
      },
    ],
  },
  {
    vi: "Giăng lưới", en: "Casting the nets", date: W("30/10 – 26/11/2026", "30 Oct – 26 Nov 2026"), room: W("Ngoài cổng", "Outside the gates"),
    screens: [
      {
        scene: "nets", cam: "nets",
        vi: { big: "2,85 tỷ USD", head: "Một phần tiền bị khoá ngay trên đường chạy.", line: "Đô la số như USDT, USDC có nhà phát hành giữ nút khoá. Tether khoá hơn 1,5 tỷ USDT chỉ trong 30 phút đầu.", tags: [T("Khoá được", "Khoảng 94% số tiền bị chặn là đô la số (Elliptic)."), T("Không khoá được", "BTC và ETH không có ai giữ nút khoá. Kẻ trộm vội đổi phần còn lại sang ETH.")] },
        en: { big: "$2.85 billion", head: "Some of the money is locked mid-escape.", line: "Digital dollars like USDT and USDC have issuers who hold a freeze button. Tether froze over 1.5 billion USDT within the first 30 minutes.", tags: [T("Freezable", "About 94% of what was stopped was digital dollars (Elliptic)."), T("Not freezable", "BTC and ETH have no freeze button. The thieves rushed to swap the rest into ETH.")] },
      },
      {
        scene: "refill", cam: "safu", portrait: "cz",
        vi: { big: "98%", head: "Binance tự bỏ tiền ra bù vào két.", line: "Đến 31/10, sàn đã bù 98% số tài sản bị lấy, bằng quỹ dự phòng SAFU, quỹ bảo hiểm và tiền của công ty. Tổng số cam kết hơn 6,34 tỷ USD.", tags: [T("Chị Thảo thấy", "Số dư 2.000 USDT của chị không bị trừ đồng nào."), T("CZ nói", "Binance không vay, không bán tài sản, không gọi vốn bên ngoài để bù.")] },
        en: { big: "98%", head: "Binance refills the vault with its own money.", line: "By 31 October the exchange had replaced 98% of the stolen assets from its SAFU reserve, insurance fund and company money, committing over $6.34 billion in all.", tags: [T("Thảo sees", "Her 2,000 USDT balance untouched."), T("CZ says", "Binance didn't borrow, sell assets or raise outside money to cover it.")] },
      },
      {
        scene: "gates", cam: "gates",
        vi: { big: "4 tuần", head: "Cửa rút tiền đóng lại, rồi mở dần từng cánh.", line: "Binance dừng rút tiền từ 30/10, mở lại từng mạng từ 1/11 (Bitcoin trước), 87 mạng chạy lại đến 14/11 và gần như toàn bộ vào 26/11.", tags: [T("Khi cửa mở", "Đến 2/11, khách rút ròng khoảng 4,72 tỷ USD, cỡ 3% tài sản trên sàn."), T("Giá cả", "Ngày xảy ra vụ trộm, BNB giảm khoảng 7–8%, Bitcoin xuống dưới 77.000 USD.")] },
        en: { big: "4 weeks", head: "The withdrawal doors close, then reopen one by one.", line: "Binance paused withdrawals on 30 October, reopened network by network from 1 November (Bitcoin first), had 87 networks running by 14 November and nearly all by 26 November.", tags: [T("When the doors opened", "By 2 November customers had withdrawn a net $4.72 billion, about 3% of assets."), T("Prices", "On the day of the theft, BNB fell about 7–8% and Bitcoin dipped below $77,000.")] },
      },
    ],
  },
  {
    vi: "Bóng đen là ai?", en: "Who is the shadow?", date: W("31/10 – 12/2026", "31 Oct – Dec 2026"), room: W("Bảng truy nã", "The wanted board"),
    screens: [
      {
        scene: "fbi", cam: "wanted",
        vi: { big: "TraderTraitor", head: "FBI gọi tên: tin tặc của Triều Tiên.", line: "Ngày 31/10, FBI kết luận Triều Tiên đứng sau vụ trộm, cùng nhóm đã lấy 1,5 tỷ USD của Bybit năm 2025. Ngày 2/11, Triều Tiên bác bỏ.", tags: [T("Trước đó", "TRM Labs và Chainalysis đã lần ra cùng nhóm này nhờ dấu vết dòng tiền."), T("Binance cho biết", "Từ đầu năm 2026, sàn đã chặn 57 đợt tấn công nghi của Triều Tiên. Lần này thì không chặn được.")] },
        en: { big: "TraderTraitor", head: "The FBI names them: North Korean hackers.", line: "On 31 October the FBI said North Korea was behind the theft, the same group that took $1.5 billion from Bybit in 2025. North Korea denied it on 2 November.", tags: [T("Before that", "TRM Labs and Chainalysis had traced the money to the same group."), T("Binance says", "It had stopped 57 suspected North Korean attacks since early 2026. This one got through.")] },
      },
      {
        scene: "fog", cam: "fog",
        vi: { big: "Sương mù", head: "Tiền được đổi, chia nhỏ rồi trộn lẫn cho mất dấu.", line: "Kẻ trộm đổi ETH và các đồng khác sang Bitcoin qua dịch vụ hoán đổi THORChain (hơn 600 triệu USD), rồi đưa một phần qua dịch vụ trộn tiền (khoảng 342 triệu).", tags: [T("Vẫn nằm im", "18.270 BTC lấy được ban đầu chưa hề nhúc nhích, ở 19 địa chỉ (1/12/2026)."), T("Vẫn đang chạy", "Ngày 7–8/12, các ví của kẻ trộm còn chuyển thêm hàng nghìn ETH.")], name: "Tên gọi: trộn tiền (coinjoin)" },
        en: { big: "Fog", head: "The money is swapped, split and mixed to lose the trail.", line: "The thieves swapped ETH and other coins into Bitcoin through the THORChain swap service (over $600 million), then put some through mixing services (about $342 million).", tags: [T("Still parked", "The 18,270 BTC taken at the start hadn't moved, across 19 addresses (1 Dec 2026)."), T("Still moving", "On 7–8 December, the thieves' wallets moved thousands more ETH.")], name: "Name: coin mixing (coinjoin)" },
      },
      {
        scene: "back", cam: "back",
        vi: { big: "≈ 28 triệu USD", head: "Bị khoá chưa có nghĩa là đã lấy lại.", line: "Ngày 2/12, Binance nhận khoản đầu tiên: 27,8 triệu USD1 do BitGo trả về theo lệnh toà án ở Abu Dhabi. Chưa tới 0,5% số bị lấy.", tags: [T("Đang chờ toà", "Bộ Tư pháp Mỹ đã khởi kiện để tịch thu hơn 1,1 tỷ USDC bị khoá."), T("Trong ví kẻ trộm", "Vẫn còn khoảng 1,74 tỷ USD tiền số (Bitquery, 1/12/2026).")] },
        en: { big: "≈ $28 million", head: "Frozen doesn't mean recovered.", line: "On 2 December Binance received its first return: 27.8 million USD1 sent back by BitGo under an Abu Dhabi court order. Less than 0.5% of what was taken.", tags: [T("Awaiting court", "The US Justice Department has sued to seize over 1.1 billion frozen USDC."), T("In the thieves' wallets", "About $1.74 billion in crypto remained (Bitquery, 1 Dec 2026).")] },
      },
    ],
  },
  {
    vi: "Sau đêm đó", en: "After that night", date: W("Tháng 12/2026", "December 2026"), room: W("Toàn bộ toà nhà", "The whole building"),
    screens: [
      {
        scene: "safuHalf", cam: "safu", portrait: "teng",
        vi: { big: "500 triệu USD", head: "Quỹ dự phòng cho khách giờ chỉ còn một nửa.", line: "Quỹ SAFU còn 500 triệu USDC so với mục tiêu 1 tỷ USD. Binance hứa nạp lại nhưng chưa nói khi nào.", tags: [T("Richard Teng nói", "Vụ hack lẽ ra không được xảy ra. Ông xin lỗi người dùng vì sự gián đoạn."), T("Đã làm", "Dựng lại hệ thống ví và công cụ AI, thay máy, thu hồi mọi quyền, thuê công ty bên ngoài kiểm tra bảo mật.")] },
        en: { big: "$500 million", head: "The customer safety fund is now half full.", line: "SAFU holds $500 million in USDC against a $1 billion target. Binance has promised to refill it but has given no date.", tags: [T("Richard Teng says", "The hack shouldn't have happened; he apologised to users for the disruption."), T("Done since", "Rebuilt the wallet systems and the AI tool, replaced devices, revoked all access, hired outside security firms.")] },
      },
      {
        scene: "lesson", cam: "people",
        vi: { big: "4 tháng", head: "Két chắc đến đâu cũng có thể thua một cửa sau kiên nhẫn.", line: "Kẻ trộm cần bốn tháng chuẩn bị và vài giờ ra tay. Bất kỳ ai có quyền trong hệ thống cũng có thể trở thành lối vào.", tags: [T("Nếu bạn để tiền trên sàn", "Sàn lớn có thể tự bù tiền, nhưng việc rút có thể bị dừng nhiều tuần. Chia tiền ra nhiều nơi giúp bớt rủi ro."), T("Nếu bạn đi làm", "Cảnh giác với lời mời việc bắt tải code hay cài phần mềm lạ, nhất là khi bạn có quyền vào hệ thống công ty.")] },
        en: { big: "4 months", head: "However strong the vault, a patient back door can beat it.", line: "The thieves needed four months of preparation and a few hours to strike. Anyone with access to the systems can become the way in.", tags: [T("If you keep money on an exchange", "A big exchange may cover losses, but withdrawals can pause for weeks. Spreading money out lowers the risk."), T("If you work in tech", "Be wary of job offers that ask you to download code or install software, especially if you can access company systems.")] },
      },
      {
        scene: "summary", cam: "all",
        vi: { big: "Tóm lại", head: "Khách được trả đủ, nhưng tiền bị trộm gần như chưa về.", line: "Binance bù tiền nhanh và công khai cách mình bị tấn công. Nhưng kẻ trộm đã ở trong nhà bốn tháng, và phần lớn số tiền vẫn nằm ngoài tầm với.", tags: [T("Làm tốt", "Bù 98% chỉ sau hai ngày, chặn được 2,85 tỷ USD, báo cáo chi tiết từng bước bị tấn công."), T("Chưa tốt", "Để lọt kẻ trộm suốt bốn tháng, quyền nội bộ quá rộng, mới lấy lại chưa tới 0,5%, quỹ SAFU còn một nửa.")] },
        en: { big: "In short", head: "Customers were paid in full, but the stolen money has barely come back.", line: "Binance covered losses fast and disclosed how it was attacked. But the thieves were inside for four months, and most of the money is still out of reach.", tags: [T("Done well", "98% replaced within two days, $2.85 billion stopped, a detailed account of each step of the attack."), T("Not so well", "Thieves inside for four months, internal access too broad, under 0.5% recovered, SAFU at half.")] },
      },
    ],
  },
];

/** the case board in the corner of the map, filled in as the story goes (by flat screen index; 0 = cover) */
export type Board = { thief: boolean; taken: number; frozen: boolean; back: number };
export const boardAt = (flat: number): Board => {
  // flat index: cover 0, then chapters of 3 screens each → ch(c) s(s) = 1 + 3c + s
  const at = (c: number, s: number) => 1 + 3 * c + s;
  return {
    thief: flat >= at(7, 0),
    taken: flat < at(5, 0) ? 0 : flat < at(5, 2) ? 1 : 2,
    frozen: flat >= at(6, 0),
    back: flat < at(6, 0) ? 0 : flat < at(7, 2) ? 1 : 2,
  };
};

export const ui = {
  vi: {
    menu: "Hồ sơ vụ án",
    close: "Đóng",
    cover: "Trang bìa",
    file: "Hồ sơ",
    board: "Bảng hồ sơ",
    thief: "Thủ phạm",
    unknown: "chưa lộ mặt",
    named: "Triều Tiên (theo FBI)",
    namedShort: "Triều Tiên",
    taken: "Đã lấy",
    counting: "đang đếm…",
    takenVal: "≈ 6,3 tỷ $",
    takenShort: "6,3 tỷ $",
    frozen: "Đã khoá",
    frozenVal: "2,85 tỷ $",
    back: "Lấy lại",
    backVal: "≈ 28 tr $",
    backShort: "28 tr $",
    none: "—",
    zero: "0 $",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote: "Giờ giấc ghi theo giờ Việt Nam (Binance công bố theo giờ UTC+8, sớm hơn 1 tiếng). Con số nào thay đổi theo thời gian đều ghi kèm mốc. Những gì là ví dụ minh hoạ được ghi rõ.",
    accessed: "truy cập",
    disclaimerTitle: "Lưu ý",
    disclaimer: "Đây là nội dung giáo dục, không phải lời khuyên đầu tư. Trang không dự đoán giá và không khuyên mua, bán hay dùng sàn nào. Chị Thảo là nhân vật minh hoạ. Các kỹ sư A, B, C được gọi theo cách Binance gọi trong báo cáo, không phải tên thật.",
    reduced: "Bạn đang bật chế độ giảm chuyển động, nên đèn pin đứng yên và các hình hiện thẳng ở trạng thái cuối.",
    credits: "Logo Binance, hình minh hoạ CZ và Richard Teng do người biên tập cung cấp. Bản vẽ toà nhà là hình minh hoạ, không phải sơ đồ thật của Binance.",
    backToTop: "Về đầu trang",
    closing: "Chúng không phá cửa. Chúng được mời vào.",
    caption: { cz: "CZ, nhà sáng lập Binance", teng: "Richard Teng, đồng CEO Binance" },
  },
  en: {
    menu: "Case file",
    close: "Close",
    cover: "Cover",
    file: "File",
    board: "Case board",
    thief: "Suspect",
    unknown: "unknown",
    named: "North Korea (per FBI)",
    namedShort: "N. Korea",
    taken: "Taken",
    counting: "counting…",
    takenVal: "≈ $6.3bn",
    takenShort: "$6.3bn",
    frozen: "Frozen",
    frozenVal: "$2.85bn",
    back: "Recovered",
    backVal: "≈ $28m",
    backShort: "$28m",
    none: "—",
    zero: "$0",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Times are Vietnam time (Binance reported in UTC+8, one hour ahead). Any number that changes over time carries a date. Illustrative examples are marked as such.",
    accessed: "accessed",
    disclaimerTitle: "Note",
    disclaimer: "This is educational content, not investment advice. The page makes no price predictions and doesn't recommend buying, selling or using any exchange. Thảo is an illustrative character. Engineers A, B and C are named the way Binance's report names them, not their real names.",
    reduced: "Reduced motion is on, so the flashlight stays still and pictures appear in their final state.",
    credits: "The Binance logo and the illustrations of CZ and Richard Teng were supplied by the editor. The building plan is an illustration, not Binance's real floor plan.",
    backToTop: "Back to top",
    closing: "They didn't break in. They were let in.",
    caption: { cz: "CZ, Binance founder", teng: "Richard Teng, Binance co-CEO" },
  },
};
