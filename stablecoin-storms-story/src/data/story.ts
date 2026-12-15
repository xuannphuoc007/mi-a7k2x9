/**
 * Bản tin bão — Tether & Circle, 2018–2026.
 * Each crisis is a storm on a radar map. The price of 1 USDT / USDC is the "pressure": 1,00 = clear sky.
 */
export type L = "vi" | "en";
export type W = { vi: string; en: string };
const W = (vi: string, en: string): W => ({ vi, en });

export type Tone = "usdt" | "usdc" | "red" | "orange" | "yellow" | "green" | "ice" | "plain";
export type Icon = "storm" | "bolt" | "sun" | "cloud" | "ice" | "rain" | "court" | "lock" | "bank" | "eye";

export type Widget =
  | { kind: "gauge"; value: number; caption: W }
  | { kind: "forecast"; days: { day: W; icon: Icon; text: W; tone: Tone }[] }
  | { kind: "stations"; items: { label: W; value: W; sub?: W; tone: Tone }[] }
  | { kind: "calendar"; pct: number; a: W; b: W }
  | { kind: "supply"; from: number; to: number; a: W; b: W; unit: W }
  | { kind: "duo"; items: { title: W; text: W; tone: Tone; icon: Icon }[] }
  | { kind: "questions"; items: { icon: Icon; text: W }[] }
  | { kind: "freeze"; items: { label: W; value: W; tone: Tone }[]; caption: W }
  | { kind: "route" }
  | { kind: "verdict"; cols: { name: string; tone: Tone; good: W; bad: W }[]; both: W };

export type PlaceKey = "world" | "globe" | "hk" | "panama" | "ny" | "dc" | "seoul" | "svb" | "abudhabi" | "atlantic";
export type Place = { lon: number; lat: number; label?: W };

export const places: Record<PlaceKey, Place> = {
  world: { lon: 15, lat: 22 },
  globe: { lon: 2, lat: 24 },
  atlantic: { lon: -30, lat: 30 },
  hk: { lon: 114.17, lat: 22.3, label: W("Hồng Kông · Bitfinex & Tether", "Hong Kong · Bitfinex & Tether") },
  panama: { lon: -79.52, lat: 8.98, label: W("Panama · Crypto Capital", "Panama · Crypto Capital") },
  ny: { lon: -74.0, lat: 40.71, label: W("New York", "New York") },
  dc: { lon: -77.04, lat: 38.9, label: W("Washington", "Washington") },
  seoul: { lon: 126.98, lat: 37.57, label: W("Seoul · Terra", "Seoul · Terra") },
  svb: { lon: -121.96, lat: 37.35, label: W("California · ngân hàng SVB", "California · SVB bank") },
  abudhabi: { lon: 54.37, lat: 24.45, label: W("Binance", "Binance") },
};

export type StormKind = "storm" | "hail" | "ice" | "calm";
/** what the radar shows on one screen */
export type Radar = {
  at: PlaceKey; // camera target
  zoom: number; // 1 = whole world fits, 6 = a region
  storm?: { at: PlaceKey; size: number; power: number; kind: StormKind; label: W }; // size in degrees, power 0..1
  pins?: PlaceKey[];
  all?: boolean; // show every storm of the series, small (overview)
  track?: [PlaceKey, PlaceKey];
};

export type Copy = { big: string; head: string; line: string; note?: string };
export type Screen = { radar: Radar; vi: Copy; en: Copy; widget: Widget; link?: { href: string; label: W } };
export type Q = "enough" | "where" | "freeze";
export const QUESTIONS: Record<Q, { text: W; color: string; icon: Icon }> = {
  enough: { text: W("Có đủ tiền không?", "Is there enough money?"), color: "#ff8a1f", icon: "eye" },
  where: { text: W("Tiền gửi ở đâu?", "Where is the money kept?"), color: "#ff3b30", icon: "bank" },
  freeze: { text: W("Ai có quyền khoá tiền?", "Who can freeze it?"), color: "#3d95dc", icon: "lock" },
};
export type Chapter = { title: W; date: W; who: "usdt" | "usdc" | "both"; ticker: W[]; screens: Screen[]; short: W; year: string; q?: Q; bridge?: W };

export const ui = {
  vi: {
    channel: "ĐÔ LA SỐ 24H",
    live: "TRỰC TIẾP",
    bulletin: "BẢN TIN",
    breaking: "TIN KHẨN",
    menu: "Mục lục",
    close: "Đóng",
    cover: "Mở đầu",
    scroll: "Cuộn xuống để xem bản tin",
    pressure: "Áp suất",
    dollar: "đô",
    sources: "Nguồn",
    sourcesHead: "Số liệu lấy từ đâu",
    sourcesNote: "Mỗi con số trong bài đều có nguồn dưới đây. Ngày giờ theo giờ địa phương nơi xảy ra sự việc.",
    accessed: "truy cập",
    disclaimerTitle: "Lưu ý",
    disclaimer: "Đây là nội dung giáo dục, không phải lời khuyên đầu tư. Bài không dự đoán giá và không khuyên mua hay bán đồng nào.",
    credits: "Bản đồ: Natural Earth (qua world-atlas). Biểu tượng USDT và USDC thuộc Tether và Circle, dùng để nhận diện. Anh Tuấn là nhân vật minh hoạ.",
    reduced: "Bạn đang bật chế độ giảm chuyển động, nên các hiệu ứng đã được tắt.",
    backToTop: "Về đầu trang",
    closing: "Đô la số chỉ vững khi lời hứa 1 đổi 1 được giữ, kể cả lúc trời bão.",
    pressureZones: ["Bão lớn", "Bão", "Gió mạnh", "Trời quang"],
  },
  en: {
    channel: "DIGITAL DOLLAR 24H",
    live: "LIVE",
    bulletin: "BULLETIN",
    breaking: "BREAKING",
    menu: "Contents",
    close: "Close",
    cover: "Opening",
    scroll: "Scroll down for the bulletin",
    pressure: "Pressure",
    dollar: "dollar",
    sources: "Sources",
    sourcesHead: "Where the numbers come from",
    sourcesNote: "Every number in this story comes from the sources below. Dates are local to where things happened.",
    accessed: "accessed",
    disclaimerTitle: "Note",
    disclaimer: "This is educational content, not investment advice. It makes no price predictions and does not suggest buying or selling anything.",
    credits: "Map: Natural Earth (via world-atlas). The USDT and USDC symbols belong to Tether and Circle and are used to identify them. Tuấn is an illustrative character.",
    reduced: "Reduced motion is on, so the effects are switched off.",
    backToTop: "Back to top",
    closing: "A digital dollar is only as steady as its one-for-one promise, storms included.",
    pressureZones: ["Severe storm", "Storm", "Strong wind", "Clear sky"],
  },
};

export const cover = {
  vi: {
    kicker: "DỰ BÁO ĐẶC BIỆT · TETHER & CIRCLE",
    head: "Bão quét qua đồng 1 đô",
    line: "USDT và USDC hứa luôn đổi được 1 đô thật. Từ 2018 đến 2026, lời hứa ấy đã đi qua nhiều cơn bão. Đây là bản tin về từng cơn.",
  },
  en: {
    kicker: "SPECIAL FORECAST · TETHER & CIRCLE",
    head: "Storms over the one-dollar coin",
    line: "USDT and USDC promise you can always swap them for a real dollar. From 2018 to 2026 that promise sailed through storm after storm. This is the bulletin, one storm at a time.",
  },
  ticker: [
    W("USDT rớt còn 0,92 đô (10/2018)", "USDT drops to $0.92 (Oct 2018)"),
    W("Tether nộp phạt 41 triệu đô (10/2021)", "Tether fined $41 million (Oct 2021)"),
    W("USDC rớt còn 0,87 đô (3/2023)", "USDC drops to $0.87 (Mar 2023)"),
    W("Khoảng 2,4 tỷ đô của kẻ trộm bị khoá (10/2026)", "About $2.4 billion of stolen coins frozen (Oct 2026)"),
  ],
};

export const chapters: Chapter[] = [
  {
    title: W("Trước cơn bão", "Before the storms"),
    short: W("Mở đầu", "Opening"), year: "",
    date: W("2014 – 2026", "2014 – 2026"),
    who: "both",
    ticker: [W("Trời quang: USDT 1,00 · USDC 1,00", "Clear skies: USDT 1.00 · USDC 1.00"), W("Bản tin gồm 8 cơn bão, 2018–2026", "Tonight: 8 storms, 2018–2026")],
    screens: [
      {
        radar: { at: "globe", zoom: 0.85 },
        vi: { big: "1 = 1", head: "Mỗi đồng đô la số hứa đổi được đúng 1 đô.", line: "Bạn đưa công ty 1 đô thật, nhận về 1 đồng. Khi trả lại đồng đó, bạn nhận lại 1 đô. Người ta dùng nó để mua bán tiền số mà không phải rời khỏi sàn." },
        en: { big: "1 = 1", head: "Every digital dollar promises exactly one real dollar.", line: "You hand the company a real dollar and get one coin. Hand the coin back and you get the dollar back. People use them to trade crypto without leaving the exchange." },
        widget: {
          kind: "stations",
          items: [
            { label: W("USDT · công ty Tether", "USDT · Tether"), value: W("Từ 2014", "Since 2014"), sub: W("Lớn nhất thế giới", "The biggest"), tone: "usdt" },
            { label: W("USDC · công ty Circle", "USDC · Circle"), value: W("Từ 2018", "Since 2018"), sub: W("Lớn thứ hai", "Second biggest"), tone: "usdc" },
          ],
        },
      },
      {
        radar: { at: "globe", zoom: 0.9 },
        vi: { big: "1,00", head: "Giá 1 đô là “áp suất” của bản tin này.", line: "Khi mọi người tin công ty giữ đủ tiền, giá đứng yên ở 1 đô. Khi nghi ngờ, họ bán rẻ cho nhanh và giá tụt xuống dưới 1 đô." },
        en: { big: "1.00", head: "The one-dollar price is this bulletin’s “pressure”.", line: "While people trust the company holds enough money, the price sits at one dollar. When they doubt it, they sell cheap to get out, and the price sinks below a dollar." },
        widget: { kind: "gauge", value: 1.0, caption: W("Trời quang: đúng 1 đô", "Clear sky: exactly $1") },
      },
      {
        radar: { at: "globe", zoom: 0.85, all: true },
        vi: { big: "8 cơn bão", head: "Lộ trình của bản tin này.", line: "Ta đi lần lượt từ 2018 đến 2026. Mỗi cơn bão chạm vào một trong ba câu hỏi: có đủ tiền không, tiền gửi ở đâu, ai có quyền khoá tiền." },
        en: { big: "8 storms", head: "Tonight’s route.", line: "We go in order from 2018 to 2026. Each storm hits one of three questions: is there enough money, where is it kept, who can freeze it." },
        widget: { kind: "route" },
      },
    ],
  },
  {
    title: W("Gió giật: USDT rớt 0,92", "Gusts: USDT falls to 0.92"),
    short: W("USDT 0,92", "USDT 0.92"), year: "2018", q: "enough",
    bridge: W("Mọi chuyện bắt đầu ở Hồng Kông, nơi đặt sàn Bitfinex, công ty chị em của Tether.", "It starts in Hong Kong, home of Bitfinex, Tether’s sister company."),
    date: W("Tháng 10/2018", "October 2018"),
    who: "usdt",
    ticker: [W("USDT chạm 0,92 đô, thấp nhất 18 tháng", "USDT touches $0.92, an 18-month low"), W("Bitcoin ở Bitfinex đắt hơn sàn khác", "Bitcoin on Bitfinex costs more than elsewhere")],
    screens: [
      {
        radar: { at: "hk", zoom: 4, pins: ["hk"], storm: { at: "hk", size: 14, power: 0.7, kind: "storm", label: W("GIÓ GIẬT · 10/2018", "GUSTS · OCT 2018") } },
        vi: { big: "0,92 đô", head: "USDT rớt xuống 92 xu.", line: "Ngày 15/10/2018, tin đồn sàn Bitfinex gặp khó về tiền lan nhanh. Bitfinex và Tether chung một nhóm lãnh đạo, nên người giữ USDT đổ xô bán ra." },
        en: { big: "$0.92", head: "USDT slips to 92 cents.", line: "On 15 October 2018 rumours spread that the Bitfinex exchange was short of money. Bitfinex and Tether are run by the same people, so USDT holders rushed to sell." },
        widget: { kind: "gauge", value: 0.92, caption: W("Bão: thấp nhất trong 18 tháng", "Storm: lowest in 18 months") },
      },
      {
        radar: { at: "hk", zoom: 4.5, pins: ["hk"], storm: { at: "hk", size: 15, power: 0.8, kind: "storm", label: W("GIÓ GIẬT · 10/2018", "GUSTS · OCT 2018") } },
        vi: { big: "Chênh 500 đô", head: "Bitcoin ở Bitfinex bỗng đắt hơn nơi khác.", line: "Không ai muốn cầm USDT nên vội đổi sang Bitcoin, đẩy giá Bitcoin trên Bitfinex lên. Cùng một lúc, hai sàn báo hai giá rất khác nhau." },
        en: { big: "$500 gap", head: "Bitcoin on Bitfinex suddenly cost more.", line: "Nobody wanted to hold USDT, so people swapped it for Bitcoin, pushing Bitfinex’s Bitcoin price up. At the same moment, two exchanges showed very different prices." },
        widget: {
          kind: "stations",
          items: [
            { label: W("1 Bitcoin ở Bitfinex", "1 Bitcoin on Bitfinex"), value: W("≈ 6.890 đô", "≈ $6,890"), sub: W("trả bằng USDT", "paid in USDT"), tone: "red" },
            { label: W("1 Bitcoin ở Bitstamp", "1 Bitcoin on Bitstamp"), value: W("≈ 6.380 đô", "≈ $6,380"), sub: W("trả bằng đô thật", "paid in real dollars"), tone: "plain" },
          ],
        },
      },
      {
        radar: { at: "hk", zoom: 3.2, pins: ["hk"], storm: { at: "hk", size: 12, power: 0.35, kind: "storm", label: W("GIÓ GIẬT · 10/2018", "GUSTS · OCT 2018") } },
        vi: { big: "Vài ngày", head: "Giá hồi lại, nhưng mối nghi thì ở lại.", line: "Sau vài ngày, USDT về gần 1 đô. Câu hỏi “Tether có thật sự giữ đủ tiền không” thì kéo dài nhiều năm sau." },
        en: { big: "A few days", head: "The price came back. The doubt stayed.", line: "Within days USDT was back near a dollar. The question “does Tether really hold enough money?” lingered for years." },
        widget: {
          kind: "forecast",
          days: [
            { day: W("15/10", "15 Oct"), icon: "storm", text: W("Chạm 0,92", "Hits 0.92"), tone: "red" },
            { day: W("Vài ngày sau", "Days later"), icon: "sun", text: W("Về gần 1 đô", "Back near $1"), tone: "green" },
            { day: W("Nhiều năm", "For years"), icon: "cloud", text: W("Mối nghi còn đó", "Doubt lingers"), tone: "yellow" },
          ],
        },
      },
    ],
  },
  {
    title: W("Bão Bitfinex: lỗ hổng 850 triệu", "Storm Bitfinex: an $850m hole"),
    short: W("Lỗ 850 triệu", "$850m hole"), year: "2019", q: "enough",
    bridge: W("Tin đồn tháng 10/2018 không phải vô cớ. Năm 2019, New York công bố chuyện thật đằng sau.", "The October 2018 rumours weren’t baseless. In 2019 New York revealed what was really going on."),
    date: W("2018 – 2019", "2018 – 2019"),
    who: "usdt",
    ticker: [W("New York: Bitfinex lấy ít nhất 700 triệu đô từ quỹ của Tether", "New York: Bitfinex took at least $700m from Tether’s reserves"), W("Bitfinex gọi cáo buộc là “sai sự thật”", "Bitfinex calls the claims “false”")],
    screens: [
      {
        radar: { at: "panama", zoom: 4.5, pins: ["panama"], storm: { at: "panama", size: 13, power: 0.75, kind: "storm", label: W("BÃO BITFINEX", "STORM BITFINEX") } },
        vi: { big: "850 triệu đô", head: "Sàn chị em của Tether không lấy lại được tiền.", line: "Bitfinex gửi tiền của khách và của mình qua Crypto Capital, một công ty trung gian ở Panama. Năm 2018, khoảng 850 triệu đô ở đó không rút ra được.", note: "Bitfinex và Tether thuộc cùng một nhóm chủ và lãnh đạo." },
        en: { big: "$850m", head: "Tether’s sister exchange couldn’t get its money back.", line: "Bitfinex moved customer and company money through Crypto Capital, a payment firm in Panama. In 2018 about $850 million held there could not be withdrawn.", note: "Bitfinex and Tether have the same owners and managers." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Bitfinex", "Bitfinex"), value: W("Sàn mua bán", "An exchange"), sub: W("Kẹt ≈ 850 triệu đô", "≈ $850m stuck"), tone: "red" },
            { label: W("Tether", "Tether"), value: W("Phát hành USDT", "Issues USDT"), sub: W("Giữ tiền dự trữ", "Holds the reserves"), tone: "usdt" },
          ],
        },
      },
      {
        radar: { at: "hk", zoom: 4.2, pins: ["hk"], track: ["panama", "hk"], storm: { at: "hk", size: 15, power: 0.85, kind: "storm", label: W("BÃO BITFINEX", "STORM BITFINEX") } },
        vi: { big: "700 triệu đô", head: "Tiền đứng sau USDT bị lấy ra lấp lỗ.", line: "Để vẫn trả được tiền cho khách, Bitfinex mở một hạn mức vay từ quỹ dự trữ của Tether. Cả hai không báo cho người dùng." },
        en: { big: "$700m", head: "The money behind USDT was used to plug the hole.", line: "To keep paying customers, Bitfinex gave itself a credit line drawn on Tether’s reserves. Neither company told its users." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Hạn mức vay", "Credit line"), value: W("Tới 900 triệu đô", "Up to $900m"), sub: W("từ quỹ dự trữ của USDT", "from USDT’s reserves"), tone: "orange" },
            { label: W("Đã lấy", "Already taken"), value: W("Ít nhất 700 triệu đô", "At least $700m"), sub: W("theo New York", "according to New York"), tone: "red" },
          ],
        },
      },
      {
        radar: { at: "ny", zoom: 4.5, pins: ["ny"], storm: { at: "ny", size: 12, power: 0.6, kind: "storm", label: W("BÃO BITFINEX", "STORM BITFINEX") } },
        vi: { big: "4/2019", head: "New York đưa mọi chuyện ra ánh sáng.", line: "Văn phòng Tổng chưởng lý New York trình toà toàn bộ khoản vay. Vài tháng sau, nhà đầu tư cũng kiện hai công ty. Tether và Bitfinex bác bỏ các cáo buộc." },
        en: { big: "Apr 2019", head: "New York drags it all into the light.", line: "New York’s Attorney General laid out the whole loan in court. Months later, investors sued the two companies too. Tether and Bitfinex deny the claims." },
        widget: {
          kind: "forecast",
          days: [
            { day: W("4/2019", "Apr 2019"), icon: "court", text: W("New York phanh phui khoản vay", "New York exposes the loan"), tone: "orange" },
            { day: W("10/2019", "Oct 2019"), icon: "court", text: W("Nhà đầu tư kiện: in USDT để đẩy giá Bitcoin", "Investors sue: USDT printed to pump Bitcoin"), tone: "red" },
            { day: W("3/2026", "Mar 2026"), icon: "cloud", text: W("Toà cho kiện tập thể, vụ án còn chạy", "Court allows a class action; still running"), tone: "yellow" },
          ],
        },
      },
    ],
  },
  {
    title: W("Mưa phiếu phạt", "A hail of fines"),
    short: W("Án phạt", "Fines"), year: "2021", q: "enough",
    bridge: W("Sau khi bị phanh phui, các cơ quan Mỹ tính sổ với Tether.", "Once it was exposed, US authorities settled the score with Tether."),
    date: W("Năm 2021", "2021"),
    who: "usdt",
    ticker: [W("Tether, Bitfinex nộp 18,5 triệu đô cho New York", "Tether, Bitfinex pay New York $18.5m"), W("CFTC phạt Tether 41 triệu đô", "CFTC fines Tether $41m")],
    screens: [
      {
        radar: { at: "ny", zoom: 5, pins: ["ny"], storm: { at: "ny", size: 10, power: 0.55, kind: "hail", label: W("MƯA PHIẾU PHẠT", "HAIL OF FINES") } },
        vi: { big: "18,5 triệu đô", head: "Tether và Bitfinex nộp phạt cho New York.", line: "Tháng 2/2021, hai công ty dàn xếp: nộp 18,5 triệu đô, ngừng phục vụ khách ở New York, và phải công khai quỹ dự trữ đều đặn." },
        en: { big: "$18.5m", head: "Tether and Bitfinex pay New York a penalty.", line: "In February 2021 the two companies settled: $18.5 million, no more customers in New York, and regular public reports on the reserves." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Tiền phạt", "Penalty"), value: W("18,5 triệu đô", "$18.5m"), sub: W("cho bang New York", "to New York State"), tone: "orange" },
            { label: W("Báo cáo dự trữ", "Reserve reports"), value: W("Mỗi quý", "Every quarter"), sub: W("trong 2 năm", "for two years"), tone: "usdt" },
          ],
        },
      },
      {
        radar: { at: "dc", zoom: 5, pins: ["dc"], storm: { at: "dc", size: 11, power: 0.7, kind: "hail", label: W("MƯA PHIẾU PHẠT", "HAIL OF FINES") } },
        vi: { big: "27,6%", head: "Chỉ hơn 1/4 số ngày là đủ tiền.", line: "Tháng 10/2021, CFTC, cơ quan quản lý thị trường hàng hoá Mỹ, phạt Tether 41 triệu đô. Họ tính rằng trong 26 tháng từ 2016 đến 2018, Tether chỉ đủ tiền dự trữ 27,6% số ngày." },
        en: { big: "27.6%", head: "Fully backed on barely a quarter of days.", line: "In October 2021 the CFTC, a US markets regulator, fined Tether $41 million. It found that over 26 months in 2016–2018, Tether held enough reserves on only 27.6% of days." },
        widget: { kind: "calendar", pct: 27.6, a: W("Ngày đủ tiền", "Days fully backed"), b: W("Ngày thiếu", "Days short") },
      },
      {
        radar: { at: "dc", zoom: 5.5, pins: ["dc"], storm: { at: "dc", size: 12, power: 0.8, kind: "hail", label: W("MƯA PHIẾU PHẠT", "HAIL OF FINES") } },
        vi: { big: "382 triệu đô", head: "Tiền được dồn vào ngay trước giờ kiểm tra.", line: "Theo CFTC, Tether thuê một công ty kế toán xem quỹ dự trữ vào một ngày tự chọn trước. Ngay trước ngày đó, Bitfinex chuyển hơn 382 triệu đô sang tài khoản của Tether." },
        en: { big: "$382m", head: "Money was moved in just before the check.", line: "According to the CFTC, Tether had an accounting firm review its reserves on a date it picked in advance. Just before that date, Bitfinex moved over $382 million into Tether’s account." },
        widget: {
          kind: "duo",
          items: [
            { title: W("Ngày được xem", "On review day"), text: W("Sổ sách trông đủ, nhờ tiền vừa chuyển sang.", "The books looked complete, thanks to the fresh transfer."), tone: "yellow", icon: "eye" },
            { title: W("Còn lại phần lớn thời gian", "Most other days"), text: W("Không đủ tiền dự trữ cho mọi USDT đang lưu hành.", "Not enough reserves for every USDT in circulation."), tone: "red", icon: "cloud" },
          ],
        },
      },
    ],
  },
  {
    title: W("Bão Terra", "Storm Terra"),
    short: W("Terra", "Terra"), year: "2022", q: "enough",
    bridge: W("Một năm sau án phạt, lời hứa của Tether bị thử thật sự: người ta ồ ạt đòi tiền.", "A year after the fines, Tether’s promise was truly tested: people rushed to cash out."),
    date: W("Tháng 5/2022", "May 2022"),
    who: "usdt",
    ticker: [W("UST của Terra sụp, USDT chạm 0,95 đô", "Terra’s UST collapses, USDT touches $0.95"), W("Tether: hơn 10 tỷ đô đã được trả lại", "Tether: over $10bn paid out")],
    screens: [
      {
        radar: { at: "seoul", zoom: 4, pins: ["seoul"], storm: { at: "seoul", size: 16, power: 1, kind: "storm", label: W("BÃO TERRA", "STORM TERRA") } },
        vi: { big: "0,95 đô", head: "Một đồng đô la số khác sụp, USDT bị vạ lây.", line: "Tháng 5/2022, đồng UST của Terra mất neo rồi rơi gần về 0. Người ta sợ USDT là đồng tiếp theo. Ngày 12/5, USDT chạm khoảng 0,95 đô." },
        en: { big: "$0.95", head: "Another digital dollar collapsed and USDT got caught.", line: "In May 2022 Terra’s UST lost its peg and fell almost to zero. People feared USDT was next. On 12 May USDT touched about $0.95." },
        widget: { kind: "gauge", value: 0.95, caption: W("Bão: USDT dưới 0,99 đô khoảng 6 giờ", "Storm: USDT under $0.99 for about 6 hours") },
        link: { href: "/mi-a7k2x9/luna/", label: W("Xem bài Terra / Luna →", "Read the Terra / Luna story →") },
      },
      {
        radar: { at: "hk", zoom: 3.2, pins: ["seoul", "hk"], track: ["seoul", "hk"], storm: { at: "hk", size: 15, power: 0.85, kind: "storm", label: W("BÃO TERRA", "STORM TERRA") } },
        vi: { big: "Hơn 3 tỷ đô", head: "Người giữ đòi tiền ồ ạt, Tether vẫn trả.", line: "Chỉ trong một ngày, hơn 3 tỷ đô USDT được đổi ngược ra đô thật. Tether không dừng việc trả tiền, và USDT về lại 1 đô.", note: "Anh Tuấn giữ USDT trên sàn. Hôm ấy anh thấy giá 0,95, rồi về lại 1 đô trước khi kịp quyết bán." },
        en: { big: "Over $3bn", head: "Holders demanded cash. Tether kept paying.", line: "In a single day, more than $3 billion of USDT was swapped back into real dollars. Tether kept paying out, and USDT returned to $1.", note: "Tuấn holds USDT on an exchange. He saw 0.95 that day, then $1 again before he’d decided to sell." },
        widget: {
          kind: "forecast",
          days: [
            { day: W("11/5", "11 May"), icon: "storm", text: W("UST sụp", "UST collapses"), tone: "red" },
            { day: W("12/5", "12 May"), icon: "bolt", text: W("USDT chạm 0,95", "USDT hits 0.95"), tone: "orange" },
            { day: W("13/5", "13 May"), icon: "sun", text: W("Về lại 1 đô", "Back to $1"), tone: "green" },
          ],
        },
      },
      {
        radar: { at: "hk", zoom: 3, pins: ["hk"], storm: { at: "hk", size: 12, power: 0.4, kind: "storm", label: W("BÃO TERRA", "STORM TERRA") } },
        vi: { big: "10 tỷ đô", head: "Hai tuần, hơn 10 tỷ đô được trả lại.", line: "Số USDT đang lưu hành giảm từ hơn 83 tỷ xuống khoảng 73 tỷ. Tether nói chưa từng từ chối yêu cầu đổi tiền nào của khách đã xác minh." },
        en: { big: "$10bn", head: "In two weeks, over $10 billion paid back.", line: "USDT in circulation fell from over $83 billion to about $73 billion. Tether says it has never refused a redemption from a verified customer." },
        widget: { kind: "supply", from: 83, to: 73, a: W("11/5/2022", "11 May 2022"), b: W("23/5/2022", "23 May 2022"), unit: W("tỷ đô USDT", "bn USDT") },
      },
    ],
  },
  {
    title: W("Đợt sương giá đầu tiên", "The first frost"),
    short: W("Khoá ví", "First freeze"), year: "2022", q: "freeze",
    bridge: W("Cũng năm 2022, một kiểu bão mới xuất hiện: tiền không thiếu, mà bị khoá. Nhân vật chính giờ là Circle.", "Also in 2022 a new kind of storm appeared: not missing money but frozen money. Now Circle takes centre stage."),
    date: W("Tháng 8/2022", "August 2022"),
    who: "usdc",
    ticker: [W("Mỹ trừng phạt Tornado Cash", "US sanctions Tornado Cash"), W("Circle khoá USDC ở các địa chỉ bị cấm", "Circle freezes USDC at banned addresses")],
    screens: [
      {
        radar: { at: "dc", zoom: 5, pins: ["dc"], storm: { at: "dc", size: 11, power: 0.6, kind: "ice", label: W("SƯƠNG GIÁ · 8/2022", "FROST · AUG 2022") } },
        vi: { big: "75.000 USDC", head: "Circle khoá tiền theo lệnh trừng phạt của Mỹ.", line: "Ngày 8/8/2022, Mỹ cấm Tornado Cash, một dịch vụ trộn tiền giúp giấu dấu vết. Ngay hôm đó, Circle khoá hơn 75.000 USDC ở các địa chỉ bị cấm." },
        en: { big: "75,000 USDC", head: "Circle froze coins under a US sanctions order.", line: "On 8 August 2022 the US banned Tornado Cash, a mixing service that hides where money came from. That day, Circle froze over 75,000 USDC at the banned addresses." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Lệnh từ", "Order from"), value: W("Bộ Tài chính Mỹ", "US Treasury"), sub: W("danh sách trừng phạt", "sanctions list"), tone: "plain" },
            { label: W("Bị khoá", "Frozen"), value: W("> 75.000 USDC", "> 75,000 USDC"), sub: W("trong vài giờ", "within hours"), tone: "ice" },
          ],
        },
      },
      {
        radar: { at: "dc", zoom: 3.2, pins: ["dc"], storm: { at: "dc", size: 13, power: 0.75, kind: "ice", label: W("SƯƠNG GIÁ · 8/2022", "FROST · AUG 2022") } },
        vi: { big: "653 địa chỉ", head: "Cả Tether lẫn Circle đều có nút khoá.", line: "USDT và USDC đều có sẵn một danh sách đen. Địa chỉ nào bị ghi tên thì tiền trong đó đứng im. Đến 8/2022, Tether đã khoá 653 địa chỉ trên mạng Ethereum." },
        en: { big: "653 addresses", head: "Tether and Circle both have a freeze button.", line: "USDT and USDC both come with a blacklist. Once an address is on it, the coins there can’t move. By August 2022, Tether had frozen 653 addresses on Ethereum." },
        widget: {
          kind: "freeze",
          items: [
            { label: W("Địa chỉ bình thường", "Normal address"), value: W("Gửi, nhận tự do", "Sends and receives"), tone: "green" },
            { label: W("Địa chỉ bị ghi tên", "Blacklisted address"), value: W("Tiền đứng im", "Coins can’t move"), tone: "ice" },
          ],
          caption: W("Người khoá: chính công ty phát hành", "Who presses it: the issuer itself"),
        },
      },
      {
        radar: { at: "dc", zoom: 4, pins: ["dc"], storm: { at: "dc", size: 10, power: 0.5, kind: "ice", label: W("SƯƠNG GIÁ · 8/2022", "FROST · AUG 2022") } },
        vi: { big: "2 mặt", head: "Khoá được kẻ xấu, cũng khoá được người thường.", line: "Người dùng bình thường có tiền trong Tornado Cash cũng bị kẹt. Từ đây, câu hỏi “ai có quyền khoá tiền” bắt đầu nóng." },
        en: { big: "2 sides", head: "It stops criminals. It can stop ordinary people too.", line: "Ordinary users with money in Tornado Cash were stuck as well. From here on, “who can freeze your money?” became a hot question." },
        widget: {
          kind: "duo",
          items: [
            { title: W("Mặt tốt", "The upside"), text: W("Chặn được tiền bẩn và tiền bị trộm trước khi biến mất.", "Dirty or stolen money can be stopped before it vanishes."), tone: "green", icon: "lock" },
            { title: W("Mặt đáng lo", "The worry"), text: W("Tiền của bạn có thể bị khoá mà không ai hỏi bạn trước.", "Your coins can be frozen without anyone asking you first."), tone: "red", icon: "ice" },
          ],
        },
      },
    ],
  },
  {
    title: W("Bão SVB", "Storm SVB"),
    short: W("SVB", "SVB"), year: "2023", q: "where",
    bridge: W("Circle minh bạch hơn Tether, nhưng tiền dự trữ vẫn phải gửi ở ngân hàng. Và ngân hàng có thể sập.", "Circle is more open than Tether, but its reserves still sit in banks. And banks can fail."),
    date: W("Tháng 3/2023", "March 2023"),
    who: "usdc",
    ticker: [W("Ngân hàng SVB bị đóng cửa", "SVB bank shut down"), W("3,3 tỷ đô của USDC kẹt ở SVB", "$3.3bn of USDC reserves stuck at SVB"), W("USDT không có tiền ở SVB", "Tether: no exposure to SVB")],
    screens: [
      {
        radar: { at: "svb", zoom: 4.5, pins: ["svb"], storm: { at: "svb", size: 14, power: 0.8, kind: "storm", label: W("BÃO SVB", "STORM SVB") } },
        vi: { big: "3,3 tỷ đô", head: "Ngân hàng giữ tiền của USDC bị đóng cửa.", line: "Ngày 10/3/2023, ngân hàng SVB ở California sụp. Circle có 3,3 tỷ đô tiền dự trữ của USDC nằm ở đó, khoảng 8% tổng số." },
        en: { big: "$3.3bn", head: "A bank holding USDC’s money was shut down.", line: "On 10 March 2023 SVB, a bank in California, collapsed. Circle had $3.3 billion of USDC’s reserves there, about 8% of the total." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Tổng dự trữ USDC", "All USDC reserves"), value: W("≈ 40 tỷ đô", "≈ $40bn"), sub: W("ở nhiều nơi", "spread out"), tone: "usdc" },
            { label: W("Kẹt ở SVB", "Stuck at SVB"), value: W("3,3 tỷ đô", "$3.3bn"), sub: W("cứ 100 đô thì 8 đô", "8 of every 100 dollars"), tone: "red" },
          ],
        },
      },
      {
        radar: { at: "svb", zoom: 5.2, pins: ["svb"], storm: { at: "svb", size: 16, power: 1, kind: "storm", label: W("BÃO SVB", "STORM SVB") } },
        vi: { big: "0,87 đô", head: "USDC tụt sâu nhất từ khi ra đời.", line: "Cuối tuần, người giữ USDC sợ phần tiền kẹt bị mất nên bán rẻ. Giá có lúc chỉ còn khoảng 0,87–0,88 đô.", note: "Anh Tuấn giữ 1.000 USDC. Nếu hoảng bán đúng lúc đó, anh chỉ nhận về khoảng 870 đô." },
        en: { big: "$0.87", head: "USDC sank to its lowest ever.", line: "Over the weekend, USDC holders feared the stuck money was lost and sold cheap. At one point the price was only about $0.87–0.88.", note: "Tuấn holds 1,000 USDC. Had he panic-sold at that moment, he’d have got about $870." },
        widget: { kind: "gauge", value: 0.87, caption: W("Bão lớn: mất neo sâu nhất của USDC", "Severe storm: USDC’s deepest drop") },
      },
      {
        radar: { at: "svb", zoom: 3.5, pins: ["svb"], storm: { at: "svb", size: 12, power: 0.3, kind: "storm", label: W("BÃO SVB", "STORM SVB") } },
        vi: { big: "13/3", head: "Mỹ bảo vệ tiền gửi, bão tan.", line: "Tối 12/3, chính phủ Mỹ tuyên bố bảo vệ toàn bộ tiền gửi ở SVB. Sáng thứ Hai 13/3, USDC về lại gần 1 đô." },
        en: { big: "13 Mar", head: "Washington backed the deposits. The storm broke.", line: "On the evening of 12 March, the US government said every SVB deposit was protected. By Monday 13 March, USDC was back near $1." },
        widget: {
          kind: "forecast",
          days: [
            { day: W("T.Sáu 10/3", "Fri 10 Mar"), icon: "bank", text: W("SVB đóng cửa", "SVB shut"), tone: "orange" },
            { day: W("T.Bảy 11/3", "Sat 11 Mar"), icon: "storm", text: W("Tâm bão 0,87", "Eye: 0.87"), tone: "red" },
            { day: W("T.Hai 13/3", "Mon 13 Mar"), icon: "sun", text: W("Về gần 1 đô", "Back near $1"), tone: "green" },
          ],
        },
      },
    ],
  },
  {
    title: W("Đợt rét đầu 2026", "The early-2026 cold snap"),
    short: W("Khoá nhầm", "Freeze rows"), year: "2026", q: "freeze",
    bridge: W("Ba năm sau, quyền khoá tiền của Circle bị chê từ cả hai phía: khoá nhầm, rồi lại không khoá.", "Three years on, Circle’s freeze power drew fire from both sides: wrong freezes, then no freeze."),
    date: W("Tháng 3–4/2026", "March–April 2026"),
    who: "usdc",
    ticker: [W("Circle khoá 16 ví, mở lại 1", "Circle freezes 16 wallets, unfreezes 1"), W("232 triệu USDC bị trộm đi qua cầu của Circle", "232m stolen USDC crossed Circle’s bridge")],
    screens: [
      {
        radar: { at: "ny", zoom: 5, pins: ["ny"], storm: { at: "ny", size: 11, power: 0.7, kind: "ice", label: W("ĐỢT RÉT · 3/2026", "COLD SNAP · MAR 2026") } },
        vi: { big: "16 ví", head: "Circle khoá cả ví của doanh nghiệp.", line: "Tháng 3/2026, Circle khoá USDC ở 16 ví theo một vụ kiện dân sự được giữ kín. Nhiều ví là ví hoạt động hằng ngày của sàn và doanh nghiệp." },
        en: { big: "16 wallets", head: "Circle froze business wallets too.", line: "In March 2026 Circle froze USDC in 16 wallets over a sealed civil lawsuit. Many were the everyday wallets of exchanges and businesses." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Bị khoá", "Frozen"), value: W("16 ví", "16 wallets"), sub: W("theo vụ kiện giữ kín", "over a sealed case"), tone: "ice" },
            { label: W("Mở lại", "Unfrozen"), value: W("1 ví", "1 wallet"), sub: W("sau khi bị phản đối", "after the backlash"), tone: "green" },
          ],
        },
      },
      {
        radar: { at: "ny", zoom: 4, pins: ["ny"], storm: { at: "ny", size: 13, power: 0.85, kind: "ice", label: W("ĐỢT RÉT · 4/2026", "COLD SNAP · APR 2026") } },
        vi: { big: "232 triệu USDC", head: "Rồi lại không khoá tiền bị trộm.", line: "Ngày 1/4/2026, kẻ tấn công Drift chuyển 232 triệu USDC qua cầu nối của chính Circle trong nhiều giờ. Không lệnh khoá nào được đưa ra." },
        en: { big: "232m USDC", head: "Then stolen money went unfrozen.", line: "On 1 April 2026 the Drift attacker moved 232 million USDC through Circle’s own bridge over several hours. No freeze came." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Drift bị lấy", "Taken from Drift"), value: W("≈ 280 triệu đô", "≈ $280m"), sub: W("một ứng dụng giao dịch", "a trading app"), tone: "red" },
            { label: W("Đi qua cầu Circle", "Crossed Circle’s bridge"), value: W("232 triệu USDC", "232m USDC"), sub: W("không bị khoá", "not frozen"), tone: "orange" },
          ],
        },
      },
      {
        radar: { at: "ny", zoom: 4.5, pins: ["ny"], storm: { at: "ny", size: 10, power: 0.55, kind: "ice", label: W("ĐỢT RÉT · 4/2026", "COLD SNAP · APR 2026") } },
        vi: { big: "Cần lệnh toà", head: "Circle: chỉ khoá khi pháp luật yêu cầu.", line: "Tháng 4/2026, CEO Circle nói công ty không khoá USDC nếu không có lệnh toà hoặc yêu cầu của cơ quan thực thi pháp luật." },
        en: { big: "Court order first", head: "Circle: we freeze only when the law says so.", line: "In April 2026 Circle’s CEO said the company won’t freeze USDC without a court order or a request from law enforcement." },
        widget: {
          kind: "duo",
          items: [
            { title: W("Người ủng hộ", "Supporters"), text: W("Không ai bị khoá tiền chỉ vì một lời tố cáo.", "Nobody gets frozen on an accusation alone."), tone: "green", icon: "court" },
            { title: W("Người phản đối", "Critics"), text: W("Kẻ trộm kịp chạy xa trước khi toà ra lệnh.", "Thieves get away before a court can act."), tone: "red", icon: "bolt" },
          ],
        },
      },
    ],
  },
  {
    title: W("Đêm Binance và sau bão", "The Binance night, and after"),
    short: W("Binance", "Binance"), year: "2026", q: "freeze",
    bridge: W("Rồi đêm 29/10/2026, nút khoá được dùng ở quy mô lớn nhất từ trước tới nay.", "Then on the night of 29 October 2026, the freeze button was used on the biggest scale ever."),
    date: W("Tháng 10/2026", "October 2026"),
    who: "both",
    ticker: [W("Binance mất khoảng 6,3 tỷ đô", "Binance loses about $6.3bn"), W("Tether khoá ≈ 1,57 tỷ USDT · Circle khoá ≈ 823 triệu USDC", "Tether freezes ≈ 1.57bn USDT · Circle ≈ 823m USDC")],
    screens: [
      {
        radar: { at: "abudhabi", zoom: 3.5, pins: ["abudhabi"], storm: { at: "abudhabi", size: 18, power: 1, kind: "ice", label: W("ĐÊM 29/10/2026", "NIGHT OF 29 OCT 2026") } },
        vi: { big: "6,3 tỷ đô", head: "Binance bị trộm vụ lớn nhất lịch sử.", line: "Đêm 29/10/2026, kẻ trộm rút khoảng 6,3 tỷ đô khỏi ví của Binance, sàn lớn nhất thế giới. Trong số đó có hàng tỷ đô USDT và USDC." },
        en: { big: "$6.3bn", head: "Binance suffered the biggest theft ever.", line: "On the night of 29 October 2026, thieves drained about $6.3 billion from Binance, the world’s biggest exchange. Billions of it were USDT and USDC." },
        widget: {
          kind: "stations",
          items: [
            { label: W("Bị lấy", "Taken"), value: W("≈ 6,3 tỷ đô", "≈ $6.3bn"), sub: W("trong một đêm", "in one night"), tone: "red" },
            { label: W("Thủ phạm, theo FBI", "Culprit, per the FBI"), value: W("Hacker Triều Tiên", "North Korean hackers"), sub: W("nhóm TraderTraitor", "the TraderTraitor group"), tone: "plain" },
          ],
        },
        link: { href: "/mi-a7k2x9/binance-hack/", label: W("Xem bài Vụ hack Binance 2026 →", "Read the 2026 Binance hack story →") },
      },
      {
        radar: { at: "abudhabi", zoom: 2.6, pins: ["abudhabi"], storm: { at: "abudhabi", size: 22, power: 1, kind: "ice", label: W("ĐÓNG BĂNG", "DEEP FREEZE") } },
        vi: { big: "2,4 tỷ đô", head: "Chỉ vài giờ, hai công ty khoá tiền của kẻ trộm.", line: "Tether khoá khoảng 1,57 tỷ USDT, Circle khoảng 823 triệu USDC. Tính cả các bên khác, gần 3 tỷ đô bị chặn lại. Nhưng chuyên gia hỏi: nạn nhân nhỏ có được khoá nhanh như vậy không?" },
        en: { big: "$2.4bn", head: "Within hours, both companies froze the thief’s coins.", line: "Tether froze about 1.57 billion USDT, Circle about 823 million USDC. With others, nearly $3 billion was stopped. But experts asked: would small victims get such a fast freeze?" },
        widget: {
          kind: "freeze",
          items: [
            { label: W("Tether khoá", "Tether froze"), value: W("≈ 1,57 tỷ USDT", "≈ 1.57bn USDT"), tone: "usdt" },
            { label: W("Circle khoá", "Circle froze"), value: W("≈ 823 triệu USDC", "≈ 823m USDC"), tone: "usdc" },
          ],
          caption: W("Khoá trong vài giờ, không cần chờ toà", "Frozen within hours, no court needed"),
        },
      },
      {
        radar: { at: "globe", zoom: 0.85, all: true },
        vi: { big: "Tóm lại", head: "Hai công ty, hai kiểu chịu bão.", line: "Cả hai đều qua được mọi cơn bão và đều về lại 1 đô. Nhưng đô la số không giống tiền mặt trong túi: nó dựa vào lời hứa của một công ty, và công ty đó có thể khoá tiền." },
        en: { big: "In short", head: "Two companies, two ways of riding out storms.", line: "Both came through every storm and returned to $1. But a digital dollar isn’t cash in your pocket: it rests on a company’s promise, and that company can freeze it." },
        widget: {
          kind: "verdict",
          cols: [
            { name: "Tether · USDT", tone: "usdt", good: W("Trả tiền đều đặn kể cả khi bị rút hàng tỷ đô.", "Kept paying out even through multi-billion runs."), bad: W("Nhiều năm thiếu minh bạch, bị phạt vì quỹ dự trữ.", "Years of opacity; fined over its reserves.") },
            { name: "Circle · USDC", tone: "usdc", good: W("Báo cáo đều, theo luật Mỹ, nhìn rõ quỹ dự trữ.", "Regular reports under US rules; reserves in view."), bad: W("Phụ thuộc ngân hàng; khoá và không khoá chưa nhất quán.", "Depends on banks; freezes applied unevenly.") },
          ],
          both: W("Chung: cả hai đều có nút khoá tiền của bạn.", "Both: each can freeze your coins."),
        },
      },
    ],
  },
];
