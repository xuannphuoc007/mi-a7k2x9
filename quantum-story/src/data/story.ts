import type { L } from "@/lib/i18n";

const v = (vi: string, en: string): L => ({ vi, en });

/* ------------------------------------------------------------------ */
/* Two lanes running along one time axis, 2019 → 2035.                 */
/* Upper lane = the attack getting cheaper. Lower lane = the defence   */
/* being built. Every screen is a marker pinned to one of the lanes.   */
/* ------------------------------------------------------------------ */

export type Lane = "attack" | "defense" | "both";

/** The drawing that sits on the lane for this screen. */
export type Art =
  | "lock"
  | "maze"
  | "fingerprint"
  | "bars"
  | "falling"
  | "robot"
  | "wallets"
  | "harvest"
  | "bridge"
  | "patchwork"
  | "faces"
  | "funnel"
  | "spider"
  | "scales"
  | "verdict"
  | "molecule"
  | "fragile"
  | "world"
  | "deadline";

/** A measured number clipped onto the lane. Replaces the old 01–03 list. */
export type Pill = { k: L; v: L; hot?: boolean };

export type Screen = {
  id: string;
  /** label on the time axis */
  when: L;
  lane: Lane;
  /** the one thing you look at first */
  big: L;
  /** small word under the big thing */
  bigSub?: L;
  title: L;
  explain: L;
  pills: Pill[];
  /** "on a wallet this is called…" — only where a reader will really meet the word */
  term?: L;
  /** source tag shown on the card */
  src?: L;
  art: Art;
};

export type Chapter = {
  id: string;
  num: string;
  name: L;
  period: L;
  lane: Lane;
  /** one line tying this chapter to the one before it */
  bridge: L;
  screens: Screen[];
};

export const cover = {
  kicker: v("SỰ KIỆN LỚN · 2019–2035", "BIG EVENT · 2019–2035"),
  title: v("Hai làn chạy", "Two Lanes Running"),
  sub: v("Máy lượng tử, AI và cuộc đua giành lấy chìa khoá ví của bạn.", "Quantum machines, AI, and the race for the key to your wallet."),
  why: v(
    "Người ta bảo máy tính lượng tử sẽ phá vỡ Bitcoin. Thật ra nó không phá két — nó tính ngược ra chìa. Trang này đặt hai đường chạy cạnh nhau: bên tấn công đang rẻ đi, bên phòng thủ đang xây. Cuộn để xem khoảng cách giữa chúng.",
    "People say quantum computers will break Bitcoin. They won't crack the vault — they work backwards to the key. This page puts two lines side by side: the attack getting cheaper, the defence being built. Scroll to watch the gap.",
  ),
  laneA: v("Làn tấn công", "Attack lane"),
  laneB: v("Làn phòng thủ", "Defence lane"),
  scroll: v("Lăn chuột để chạy dọc hai làn", "Scroll to run along both lanes"),
  guide: v(
    "Anh Duy giữ một ít Bitcoin từ 2017. Cả trang này là chuyện của anh: chìa của anh có an toàn không, và nếu không thì khi nào.",
    "Duy has held a little Bitcoin since 2017. This whole page is his question: is his key safe, and if not, when.",
  ),
};

export const chapters: Chapter[] = [
  /* 01 ------------------------------------------------------------- */
  {
    id: "whatis",
    num: "01",
    name: v("Máy lượng tử là gì", "What a quantum machine is"),
    period: v("Nền tảng", "Groundwork"),
    lane: "attack",
    bridge: v("Trước hết: cái máy người ta đang nói tới là máy gì.", "First: what kind of machine people are talking about."),
    screens: [
      {
        id: "mach-1",
        when: v("Nền tảng", "Groundwork"),
        lane: "attack",
        big: v("Mọi lối", "Every path"),
        bigSub: v("cùng một lúc", "at the same time"),
        title: v("Máy thường đi từng lối, máy này đi cả mê cung", "One path at a time, or the whole maze"),
        explain: v(
          "Máy thường dò mê cung từng ngã một. Máy lượng tử giữ mọi ngã cùng lúc rồi để các lối sai triệt tiêu nhau, chỉ còn lối đúng.",
          "An ordinary machine tries one turn at a time. A quantum machine holds all turns at once and lets the wrong ones cancel out, leaving the right one.",
        ),
        pills: [
          { k: v("Không phải", "It is not"), v: v("Máy thường nhưng nhanh hơn", "An ordinary machine, only faster") },
          { k: v("Giỏi", "Good at"), v: v("Vài bài toán có cấu trúc riêng", "A few problems with the right structure") },
          { k: v("Dở", "Bad at"), v: v("Gần như mọi việc còn lại", "Almost everything else") },
        ],
        art: "maze",
      },
      {
        id: "what-2",
        when: v("Nền tảng", "Groundwork"),
        lane: "attack",
        big: v("Phân tử", "Molecules"),
        bigSub: v("mới là việc nó sinh ra để làm", "are what it was built for"),
        title: v("Nó được làm ra để mô phỏng thế giới rất nhỏ", "It was built to simulate the very small"),
        explain: v(
          "Thuốc, pin, phân bón đều là chuyện của phân tử. Máy thường chỉ tính gần đúng rồi sai dần. Máy này tính thẳng, vì nó cũng chạy theo cùng quy luật.",
          "Medicines, batteries and fertiliser are all molecule problems. Ordinary machines only approximate, and drift. This one computes directly, because it runs on the same rules.",
        ),
        pills: [
          { k: v("Hứa hẹn nhất", "Most promising"), v: v("Tìm thuốc, vật liệu, chất xúc tác", "Drugs, materials, catalysts") },
          { k: v("Hiện làm được", "Done so far"), v: v("Chỉ những phân tử nhỏ, mang tính thí nghiệm", "Only small, model molecules") },
          { k: v("Còn bao lâu", "How long"), v: v("Ước tính 5–10 năm nữa mới dùng thật được", "An estimated 5–10 years before real use"), hot: true },
        ],
        src: v("The Quantum Insider · WEF, 2026", "The Quantum Insider · WEF, 2026"),
        art: "molecule",
      },
      {
        id: "what-3",
        when: v("Nền tảng", "Groundwork"),
        lane: "attack",
        big: v("Rất mong manh", "Very fragile"),
        bigSub: v("nên máy to mãi chưa có", "which is why big machines are slow to come"),
        title: v("Một chút rung hay ấm là hỏng cả phép tính", "A shiver or a little warmth ruins the sum"),
        explain: v(
          "Trạng thái \u201cở mọi lối cùng lúc\u201d vỡ gần như tức thì. Người ta phải gộp hàng chục tới hàng trăm mẩu phần cứng lại mới được một đơn vị tính chạy đủ lâu.",
          "The \u201call paths at once\u201d state collapses almost immediately. Dozens to hundreds of hardware scraps must be bundled to make one unit that lasts long enough.",
        ),
        pills: [
          { k: v("Mẩu phần cứng", "Hardware scrap"), v: v("Hỏng quá nhanh để tính xong việc gì", "Fails too fast to finish a job") },
          { k: v("Đơn vị tính", "A computing unit"), v: v("Là nhiều mẩu gộp lại, sửa lỗi cho nhau liên tục", "Many scraps bundled, correcting each other") },
          { k: v("Mốc 2024", "2024 marker"), v: v("Chip Willow của Google cho thấy gộp càng to càng ít lỗi", "Google\u2019s Willow showed bigger bundles err less") },
        ],
        term: v("Đơn vị tính này tên thật là logical qubit; mẩu phần cứng là physical qubit.", "A computing unit is a logical qubit; a scrap is a physical qubit."),
        src: v("Google, Nature, 12/2024", "Google, Nature, Dec 2024"),
        art: "fragile",
      },
    ],
  },

  /* 02 ------------------------------------------------------------- */
  {
    id: "key",
    num: "02",
    name: v("Chìa và ổ", "The key and the lock"),
    period: v("Nền tảng", "Groundwork"),
    lane: "both",
    bridge: v("Bắt đầu từ thứ bị nhắm tới.", "Start with the thing being aimed at."),
    screens: [
      {
        id: "key-1",
        when: v("Nền tảng", "Groundwork"),
        lane: "both",
        big: v("1 chìa", "1 key"),
        bigSub: v("mở được ví của anh Duy", "opens Duy's wallet"),
        title: v("Tiền của bạn là một cái ổ khoá", "Your money is a lock"),
        explain: v(
          "Trên cuốn sổ chung của Bitcoin, không ai giữ tiền hộ bạn. Chỉ có một ổ khoá, và ai cầm chìa thì mở được.",
          "On Bitcoin's shared ledger nobody holds your money for you. There is only a lock, and whoever holds the key can open it.",
        ),
        pills: [
          { k: v("Chìa riêng", "Private key"), v: v("Chỉ mình anh Duy có", "Duy alone has it") },
          { k: v("Ổ khoá", "The lock"), v: v("Ai cũng nhìn thấy trên sổ", "Visible to everyone on the ledger") },
          { k: v("Mất chìa", "Lose the key"), v: v("Không ai cấp lại được", "Nobody can reissue it") },
        ],
        term: v("Trên ví, chìa riêng hiện ra dưới dạng 12 hoặc 24 từ.", "In a wallet the private key appears as 12 or 24 words."),
        art: "lock",
      },
      {
        id: "key-2",
        when: v("Nền tảng", "Groundwork"),
        lane: "both",
        big: v("Mỗi lần gửi", "Every send"),
        bigSub: v("là một lần ký tên", "is a signature"),
        title: v("Gửi tiền là ký tên, không phải mở két", "Sending is signing, not opening a vault"),
        explain: v(
          "Anh Duy không đưa chìa cho ai. Anh dùng chìa ký lên lệnh gửi, rồi cả mạng kiểm tra chữ ký đó có khớp với ổ khoá không.",
          "Duy never hands the key over. He uses it to sign the instruction, and the whole network checks that the signature matches the lock.",
        ),
        pills: [
          { k: v("Anh Duy làm", "Duy does"), v: v("Ký lên lệnh gửi bằng chìa", "Signs the instruction with his key") },
          { k: v("Mạng làm", "The network does"), v: v("Đối chiếu chữ ký với ổ khoá", "Checks the signature against the lock") },
          { k: v("Không ai thấy", "Nobody sees"), v: v("Bản thân cái chìa", "The key itself") },
        ],
        art: "fingerprint",
      },
      {
        id: "key-3",
        when: v("Nền tảng", "Groundwork"),
        lane: "attack",
        big: v("Tính ngược", "Work backwards"),
        bigSub: v("từ ổ ra chìa", "from lock to key"),
        title: v("Nỗi lo không phải trộm chìa", "The worry is not a stolen key"),
        explain: v(
          "Ổ khoá sinh ra từ chìa bằng một phép tính một chiều. Máy thường không làm ngược được. Máy lượng tử thì có thể.",
          "The lock is made from the key by a one-way sum. Ordinary machines cannot run it backwards. A quantum machine could.",
        ),
        pills: [
          { k: v("Máy thường", "Ordinary machine"), v: v("Thử hết số chìa thì lâu hơn tuổi vũ trụ", "Trying every key outlasts the universe") },
          { k: v("Máy lượng tử", "Quantum machine"), v: v("Có cách đi tắt, nếu đủ to", "Has a shortcut, if big enough"), hot: true },
          { k: v("Điều kiện", "The condition"), v: v("Phải nhìn thấy ổ khoá trước đã", "It must see the lock first") },
        ],
        term: v("Kiểu chữ ký Bitcoin đang dùng tên là secp256k1.", "Bitcoin's signature scheme is called secp256k1."),
        art: "maze",
      },
      {
        id: "mach-2",
        when: v("Nền tảng", "Groundwork"),
        lane: "attack",
        big: v("2 cách", "2 methods"),
        bigSub: v("một nguy, một không", "one dangerous, one not"),
        title: v("Một cách phá chữ ký, một cách chỉ làm yếu", "One breaks signatures, one only weakens"),
        explain: v(
          "Cách tính ngược của Shor là cái đáng sợ: nó lấy chìa ra từ ổ. Cách dò nhanh của Grover chỉ rút ngắn việc dò một nửa, nên không đủ để phá.",
          "Shor's method is the dangerous one: it recovers the key from the lock. Grover's method only halves a search, which is not enough to break anything.",
        ),
        pills: [
          { k: v("Shor", "Shor"), v: v("Phá được chữ ký — đây là vấn đề", "Breaks signatures — this is the problem"), hot: true },
          { k: v("Grover", "Grover"), v: v("Dấu vân tay 256 còn như 128, vẫn thừa an toàn", "A 256-bit fingerprint acts like 128, still ample") },
          { k: v("Việc đào", "Mining"), v: v("Không bị ảnh hưởng theo cách này", "Not threatened this way") },
        ],
        art: "fingerprint",
      },
    ],
  },

  /* 03 ------------------------------------------------------------- */
  {
    id: "gap",
    num: "03",
    name: v("Cần máy to cỡ nào", "How big a machine"),
    period: v("3/2026", "Mar 2026"),
    lane: "attack",
    bridge: v("Biết đơn vị đếm rồi, giờ đo khoảng cách.", "With the unit in hand, measure the gap."),
    screens: [
      {
        id: "gap-1",
        when: v("3/2026", "Mar 2026"),
        lane: "attack",
        big: v("1.200", "1,200"),
        bigSub: v("đơn vị tính, theo tính toán của Google", "computing units, by Google's reckoning"),
        title: v("Đây là cái giá để phá một chữ ký Bitcoin", "This is the price of breaking one Bitcoin signature"),
        explain: v(
          "Tháng 3 năm 2026, nhóm của Google đưa ra con số: dưới 1.200 đơn vị tính và 90 triệu phép tính là về nguyên tắc đủ.",
          "In March 2026 Google's team put a number on it: fewer than 1,200 computing units and 90 million steps would in principle be enough.",
        ),
        pills: [
          { k: v("Cách một", "Option one"), v: v("Dưới 1.200 ô và 90 triệu phép tính", "Under 1,200 cells and 90m steps") },
          { k: v("Cách hai", "Option two"), v: v("Dưới 1.450 ô nhưng chỉ 70 triệu bước", "Under 1,450 cells but only 70m steps") },
          { k: v("Về nguyên tắc", "In principle"), v: v("Là tính trên giấy, chưa ai làm được", "On paper; nobody has done it") },
        ],
        src: v("Google Quantum AI, 3/2026", "Google Quantum AI, Mar 2026"),
        art: "bars",
      },
      {
        id: "gap-2",
        when: v("1/2026", "Jan 2026"),
        lane: "defense",
        big: v("96", "96"),
        bigSub: v("đơn vị tính — kỷ lục thế giới", "computing units — the world record"),
        title: v("Còn thực tế thì mới tới đây", "And reality has reached here"),
        explain: v(
          "Tháng 1 năm 2026, QuEra cùng Harvard lập kỷ lục 96 đơn vị tính. Cần hơn 1.200. Khoảng cách vẫn còn hơn mười lần.",
          "In January 2026 QuEra and Harvard set a record of 96 computing units. Over 1,200 are needed. The gap is still more than tenfold.",
        ),
        pills: [
          { k: v("Kỷ lục hiện nay", "Today's record"), v: v("96 đơn vị tính", "96 computing units") },
          { k: v("Cần cho Bitcoin", "Needed for Bitcoin"), v: v("Hơn 1.200 ô", "More than 1,200 cells") },
          { k: v("Tháng 12/2026", "December 2026"), v: v("Chưa máy nào công bố đạt ngưỡng này", "No machine has announced reaching it") },
        ],
        src: v("QuEra & Harvard, 1/2026", "QuEra & Harvard, Jan 2026"),
        art: "bars",
      },
      {
        id: "gap-3",
        when: v("2029 → 2033", "2029 → 2033"),
        lane: "defense",
        big: v("200 → 2.000", "200 → 2,000"),
        bigSub: v("lộ trình IBM công bố", "IBM's published roadmap"),
        title: v("Các hãng hẹn ngày, nhưng là hẹn", "The makers name dates, but they are promises"),
        explain: v(
          "IBM đặt mục tiêu 200 đơn vị tính vào 2029 và 2.000 vào 2033. Đó là kế hoạch, không phải máy đang chạy.",
          "IBM targets 200 computing units in 2029 and 2,000 in 2033. That is a plan, not a running machine.",
        ),
        pills: [
          { k: v("2029", "2029"), v: v("IBM Starling, mục tiêu 200 ô", "IBM Starling, target 200 cells") },
          { k: v("2033", "2033"), v: v("IBM Blue Jay, mục tiêu 2.000 ô", "IBM Blue Jay, target 2,000 cells") },
          { k: v("Lưu ý", "Caveat"), v: v("Lộ trình lượng tử hay trượt hẹn", "Quantum roadmaps slip often") },
        ],
        src: v("Lộ trình IBM, 2026", "IBM roadmap, 2026"),
        art: "bridge",
      },
    ],
  },

  /* 04 ------------------------------------------------------------- */
  {
    id: "ai-pull",
    num: "04",
    name: v("AI kéo đích lại gần", "AI drags the finish line closer"),
    period: v("2025 → 2026", "2025 → 2026"),
    lane: "attack",
    bridge: v("Khoảng cách mười lần nghe yên tâm — cho tới khi cái đích tự dịch.", "A tenfold gap sounds safe — until the finish line moves."),
    screens: [
      {
        id: "ai-1",
        when: v("2019 → 2026", "2019 → 2026"),
        lane: "attack",
        big: v("−95%", "−95%"),
        bigSub: v("số máy cần, sau vài năm tính lại", "hardware needed, after a few years of re-reckoning"),
        title: v("Phần cứng tiến chậm, phép tính tiến nhanh", "Hardware creeps, the sums sprint"),
        explain: v(
          "Để phá một khoá RSA-2048, ước tính số mẩu phần cứng cần thiết đã giảm từ khoảng 20 triệu xuống dưới 1 triệu. Không máy nào mạnh lên; chỉ là người ta tìm được cách tính gọn hơn.",
          "To break an RSA-2048 key the estimated hardware scraps needed fell from about 20 million to under 1 million. No machine got stronger; the sums just got leaner.",
        ),
        pills: [
          { k: v("Trước", "Before"), v: v("Khoảng 20 triệu mẩu phần cứng", "About 20 million hardware scraps") },
          { k: v("Nay", "Now"), v: v("Dưới 1 triệu mẩu phần cứng", "Under 1 million hardware scraps"), hot: true },
          { k: v("Nghĩa là", "Meaning"), v: v("Cái đích chạy về phía người tấn công", "The finish line moves toward the attacker") },
        ],
        art: "falling",
      },
      {
        id: "ai-2",
        when: v("11/2026", "Nov 2026"),
        lane: "attack",
        big: v("−24%", "−24%"),
        bigSub: v("số phép tính, do AI tìm ra", "steps, found by AI"),
        title: v("AI được giao đi tối ưu chính các phép tính đó", "AI was set to work optimising those very sums"),
        explain: v(
          "Ba nhóm dùng AI để rút gọn mạch tấn công. Cuối tháng 11 năm 2026, hai nhà nghiên cứu ở Singapore hạ xuống còn 2,99 tỷ phép tính, ít hơn 24% so với bản đối chiếu.",
          "Three groups used AI to trim the attack circuits. In late November 2026 two Singapore researchers got down to 2.99 billion steps, 24% fewer than the reference.",
        ),
        pills: [
          { k: v("Ai làm", "Who"), v: v("Sharma và Lau, Singapore Management University", "Sharma and Lau, Singapore Management University") },
          { k: v("Kết quả", "Result"), v: v("2,99 tỷ phép tính trên 1.450 đơn vị tính", "2.99bn steps on 1,450 computing units") },
          { k: v("Trạng thái", "Status"), v: v("Bản thảo chưa phản biện, là ước tính chứ chưa phải tấn công thật", "Unreviewed preprint; an estimate, not an attack"), hot: true },
        ],
        src: v("Sharma & Lau, bản thảo 27/11/2026", "Sharma & Lau, preprint 27 Nov 2026"),
        art: "robot",
      },
      {
        id: "ai-3",
        when: v("11/2026", "Nov 2026"),
        lane: "attack",
        big: v("Gemini", "Gemini"),
        bigSub: v("tự viết chương trình lượng tử", "writing quantum programs itself"),
        title: v("Không chỉ tối ưu — AI đã tự tìm ra cách mới", "Beyond trimming — AI now finds new methods"),
        explain: v(
          "Giữa tháng 11 năm 2026, Google DeepMind công bố việc để các tác tử Gemini 4 tự viết chương trình lượng tử rồi tự chứng minh là đúng, có bài đạt mức cải thiện gấp nhiều lần.",
          "In mid-November 2026 Google DeepMind published work letting Gemini 4 agents write quantum programs and prove them correct, with order-of-magnitude gains on some problems.",
        ),
        pills: [
          { k: v("Cách làm", "How"), v: v("Tác tử viết chương trình, máy tự kiểm chứng tính đúng", "Agents write, a prover checks correctness") },
          { k: v("Vì sao đáng chú ý", "Why it matters"), v: v("Ngày phá được phụ thuộc vào phép tính ngang với phần cứng", "The date depends on the sums as much as the hardware"), hot: true },
          { k: v("Mới nhất", "Latest"), v: v("18/12/2026, Alice & Bob tiếp tục hạ yêu cầu cho RSA-2048", "18 Dec 2026, Alice & Bob cut RSA-2048 needs again") },
        ],
        src: v("Google DeepMind, 17/11/2026", "Google DeepMind, 17 Nov 2026"),
        art: "robot",
      },
    ],
  },

  /* 05 ------------------------------------------------------------- */
  {
    id: "exposed",
    num: "05",
    name: v("Ví nào đang hở chìa", "Which wallets are showing"),
    period: v("11/2026", "Nov 2026"),
    lane: "attack",
    bridge: v("Nếu ngày đó tới, nó tới với ai trước.", "If that day comes, whom does it reach first."),
    screens: [
      {
        id: "exp-1",
        when: v("Nền tảng", "Groundwork"),
        lane: "attack",
        big: v("Chỉ khi hở", "Only when shown"),
        bigSub: v("ổ khoá mới bị tính ngược", "can a lock be reversed"),
        title: v("Nhiều ví giấu kín ổ khoá cho tới lúc tiêu", "Many wallets hide the lock until they spend"),
        explain: v(
          "Địa chỉ kiểu mới chỉ đăng một dấu vân tay của ổ khoá. Ổ khoá thật chỉ lộ ra khi bạn gửi tiền lần đầu — và lộ rồi thì lộ mãi.",
          "Newer addresses publish only a fingerprint of the lock. The real lock appears only when you first spend — and once shown, it stays shown.",
        ),
        pills: [
          { k: v("Chưa tiêu bao giờ", "Never spent"), v: v("Ổ khoá còn giấu sau dấu vân tay", "Lock still hidden behind a fingerprint") },
          { k: v("Đã tiêu một lần", "Spent once"), v: v("Ổ khoá nằm công khai vĩnh viễn", "Lock is public forever"), hot: true },
          { k: v("Dùng lại địa chỉ cũ", "Reusing an address"), v: v("Là tự để ổ khoá ngoài trời", "Leaves the lock out in the open") },
        ],
        art: "wallets",
      },
      {
        id: "exp-2",
        when: v("11/2026", "Nov 2026"),
        lane: "attack",
        big: v("6,9 triệu", "6.9 million"),
        bigSub: v("BTC đang để hở ổ khoá", "BTC with locks on show"),
        title: v("Gần một phần ba số Bitcoin đang hở", "Close to a third of all Bitcoin is exposed"),
        explain: v(
          "Báo cáo tháng 11 năm 2026 của IOSCO ước tính 6,5 đến 6,9 triệu BTC nằm ở những địa chỉ đã lộ ổ khoá. Phần lớn là ví đời đầu và ví của các sàn.",
          "IOSCO's November 2026 report estimates 6.5 to 6.9 million BTC sit at addresses with exposed locks. Mostly early wallets and exchange wallets.",
        ),
        pills: [
          { k: v("Ví đời đầu", "Early wallets"), v: v("Chủ có thể đã mất chìa hoặc không còn sống", "Owners may have lost the key, or died") },
          { k: v("Ví sàn", "Exchange wallets"), v: v("Tiền của hàng triệu người gom một chỗ", "Millions of people's coins in one place"), hot: true },
          { k: v("Không dời được", "Cannot be moved"), v: v("Không ai có quyền dời ví của người khác", "Nobody may move another's wallet") },
        ],
        src: v("IOSCO, 21/11/2026", "IOSCO, 21 Nov 2026"),
        art: "wallets",
      },
      {
        id: "exp-3",
        when: v("Đang diễn ra", "Under way"),
        lane: "attack",
        big: v("Gom trước", "Collect now"),
        bigSub: v("mở sau", "open later"),
        title: v("Kẻ kiên nhẫn không cần máy ngay hôm nay", "A patient thief needs no machine today"),
        explain: v(
          "Ổ khoá đã lộ thì nằm công khai mãi mãi. Người ta có thể chép lại từ bây giờ và chờ ngày có máy. Đây là lý do hạn chót không phải là ngày máy xuất hiện.",
          "An exposed lock stays public forever. Anyone can copy it today and wait for a machine. This is why the deadline is not the day the machine arrives.",
        ),
        pills: [
          { k: v("Hôm nay", "Today"), v: v("Chép lại ổ khoá, không tốn gì", "Copy the lock, costs nothing") },
          { k: v("Ngày nào đó", "Some day"), v: v("Có máy thì mở dần", "With a machine, open them one by one"), hot: true },
          { k: v("Hệ quả", "Consequence"), v: v("Phải dời tiền trước khi có máy, không phải sau", "Move coins before the machine, not after") },
        ],
        term: v("Giới bảo mật gọi cách này là thu hoạch bây giờ, giải mã sau.", "Security people call this harvest now, decrypt later."),
        art: "harvest",
      },
    ],
  },

  /* 06 ------------------------------------------------------------- */
  {
    id: "defence",
    num: "06",
    name: v("Cuộc di cư chưa khởi hành", "The migration that has not left"),
    period: v("2/2026 → nay", "Feb 2026 → now"),
    lane: "defense",
    bridge: v("Vậy làn phòng thủ chạy tới đâu rồi.", "So how far has the defence lane run."),
    screens: [
      {
        id: "def-1",
        when: v("11/2/2026", "11 Feb 2026"),
        lane: "defense",
        big: v("Bước 1", "Step 1"),
        bigSub: v("Bitcoin mới đi được bước thứ nhất", "Bitcoin has taken only the first step"),
        title: v("Bitcoin có đề xuất đầu tiên chống lượng tử", "Bitcoin gets its first quantum-resistant proposal"),
        explain: v(
          "Tháng 2 năm 2026, một đề xuất tên BIP-360 được ghi vào sổ đề xuất chính thức của Bitcoin. Nó vẽ ra một kiểu địa chỉ không bao giờ để lộ ổ khoá.",
          "In February 2026 a proposal called BIP-360 was written into Bitcoin's official list. It sets out an address type that never exposes the lock.",
        ),
        pills: [
          { k: v("Được gì", "What it gives"), v: v("Địa chỉ kiểu mới, bắt đầu bằng bc1z", "A new address type, starting bc1z") },
          { k: v("Nghĩa là", "Which means"), v: v("Mới là bản viết ra cho mọi người xem, chưa ai bật lên cả", "Only a written proposal; nobody has switched it on"), hot: true },
          { k: v("Chưa làm được", "What it lacks"), v: v("Chưa chọn kiểu chữ ký mới nào", "No new signature scheme chosen yet") },
        ],
        src: v("Kho BIP của Bitcoin, 2/2026", "Bitcoin BIP repository, Feb 2026"),
        art: "patchwork",
      },
      {
        id: "def-2",
        when: v("21/11/2026", "21 Nov 2026"),
        lane: "defense",
        big: v("Chưa bật", "Not switched on"),
        bigSub: v("sau 10 tháng vẫn chưa ai bật", "ten months on, still nobody has"),
        title: v("Chưa có ngày bật, chưa chọn xong cách ký", "No activation date, no signature scheme picked"),
        explain: v(
          "Tháng 11 năm 2026, cơ quan quản lý chứng khoán quốc tế ghi nhận hai đề xuất này vẫn nằm trên giấy: chưa chọn xong cách ký mới, chưa có ngày bật.",
          "In November 2026 the international securities regulator noted both proposals are still on paper: no signing method chosen, no date to switch them on.",
        ),
        pills: [
          { k: v("BIP-360", "BIP-360"), v: v("Đề xuất địa chỉ giấu ổ khoá, chưa bật", "A lock-hiding address, not switched on") },
          { k: v("BIP-361", "BIP-361"), v: v("Đề xuất khai tử chữ ký cũ, chưa bật", "Retiring the old signature, not switched on") },
          { k: v("Ước tính di cư", "Migration estimate"), v: v("Khoảng 7 năm, theo đồng tác giả BIP-360", "About 7 years, per a BIP-360 co-author"), hot: true },
        ],
        src: v("IOSCO 11/2026 · Ethan Heilman", "IOSCO Nov 2026 · Ethan Heilman"),
        art: "bridge",
      },
      {
        id: "def-3",
        when: v("2026", "2026"),
        lane: "defense",
        big: v("Vài nơi", "A few chains"),
        bigSub: v("đã lắp đồ mới vào máy thật", "already shipping it"),
        title: v("Có mạng đi trước, có mạng còn bàn", "Some networks moved, some are still debating"),
        explain: v(
          "Solana đã đưa một cách ký chống lượng tử tên Falcon vào hai phần mềm chạy mạng. TRON khởi động chương trình nâng cấp từ tháng 4 năm 2026.",
          "Solana put a quantum-resistant scheme called Falcon into two of its node clients. TRON launched an upgrade initiative in April 2026.",
        ),
        pills: [
          { k: v("Solana", "Solana"), v: v("Falcon, trong hai phần mềm chạy mạng", "Falcon, in two node clients") },
          { k: v("TRON", "TRON"), v: v("Khởi động nâng cấp, 4/2026", "Upgrade initiative, Apr 2026") },
          { k: v("Bitcoin", "Bitcoin"), v: v("Chậm nhất, vì đổi gì cũng cần cả mạng đồng ý", "Slowest, since any change needs the whole network to agree") },
        ],
        src: v("Anza & Firedancer · Cryptopolitan 4/2026", "Anza & Firedancer · Cryptopolitan Apr 2026"),
        art: "patchwork",
      },
    ],
  },

  /* 07 ------------------------------------------------------------- */
  {
    id: "beyond",
    num: "07",
    name: v("Không chỉ crypto", "Not just crypto"),
    period: v("2026 → 2035", "2026 → 2035"),
    lane: "both",
    bridge: v("Và đây là phần ít người nói tới: crypto chỉ là một góc nhỏ.", "And here is the part few people mention: crypto is only one corner."),
    screens: [
      {
        id: "bey-1",
        when: v("Khắp nơi", "Everywhere"),
        lane: "both",
        big: v("Cùng một khoá", "One kind of lock"),
        bigSub: v("đang giữ gần như mọi thứ", "holds almost everything"),
        title: v("Ngân hàng, trang web, chữ ký số đều dùng kiểu khoá này", "Banks, websites and e-signatures all use this lock"),
        explain: v(
          "Cái ổ khoá nhỏ trên thanh địa chỉ trình duyệt, lệnh chuyển tiền liên ngân hàng, bản cập nhật phần mềm — tất cả đều dựa trên cùng kiểu khoá mà Bitcoin dùng để ký.",
          "The little padlock in your browser bar, interbank transfers, software updates — all rest on the same kind of lock Bitcoin uses to sign.",
        ),
        pills: [
          { k: v("Trang web", "The web"), v: v("Mọi kết nối có ổ khoá nhỏ trên thanh địa chỉ", "Every connection with that padlock") },
          { k: v("Chuyển tiền", "Payments"), v: v("Thẻ, chuyển khoản, hệ thống liên ngân hàng", "Cards, transfers, interbank systems") },
          { k: v("Cập nhật máy", "Software updates"), v: v("Ký giả được thì cài mã độc lên hàng triệu máy", "A forged update reaches millions of machines"), hot: true },
        ],
        art: "world",
      },
      {
        id: "bey-2",
        when: v("Đang diễn ra", "Under way"),
        lane: "attack",
        big: v("15 năm", "15 years"),
        bigSub: v("là thứ bí mật vẫn còn giá trị", "is how long a secret still matters"),
        title: v("Hồ sơ y tế và bí mật quốc gia đáng lo hơn ví Bitcoin", "Health records and state secrets matter more than a wallet"),
        explain: v(
          "Dữ liệu mã hoá bị chặn lại hôm nay có thể cất đi chờ ngày có máy. Bệnh án hay hồ sơ ngoại giao sau 15 năm vẫn còn giá trị; một giao dịch Bitcoin năm 2017 thì không.",
          "Encrypted data intercepted today can be stored until a machine exists. A medical file or a diplomatic cable still matters in 15 years; a 2017 Bitcoin transaction does not.",
        ),
        pills: [
          { k: v("Bị chép hôm nay", "Copied today"), v: v("Không ai biết, vì chẳng có gì bị mở cả", "Unnoticed, because nothing is opened") },
          { k: v("Mở ra sau", "Opened later"), v: v("Khi nào có máy đủ lớn", "Whenever a big enough machine exists") },
          { k: v("Vì thế", "So"), v: v("Hạn chót tính theo tuổi thọ của bí mật, không theo ngày có máy", "The deadline follows the secret\u2019s lifetime, not the machine\u2019s"), hot: true },
        ],
        art: "harvest",
      },
      {
        id: "bey-3",
        when: v("2030 → 2035", "2030 → 2035"),
        lane: "defense",
        big: v("2035", "2035"),
        bigSub: v("là hạn chót đã viết thành văn bản", "is the deadline in writing"),
        title: v("Thế giới đã có lịch, còn Bitcoin thì chưa", "The world has a schedule, Bitcoin does not"),
        explain: v(
          "Tháng 10 năm 2026, cơ quan tiêu chuẩn Mỹ chốt lịch: khoá kiểu cũ thôi được khuyến nghị sau 2030 và bị cấm hẳn sau 2035. Các nước khác đi theo mốc tương tự.",
          "In October 2026 the US standards body set the schedule: the old locks are deprecated after 2030 and banned after 2035. Other countries follow similar dates.",
        ),
        pills: [
          { k: v("31/12/2030", "31 Dec 2030"), v: v("Hệ thống trọng yếu của Mỹ phải xong phần trao khoá", "US critical systems done on key exchange") },
          { k: v("31/12/2031", "31 Dec 2031"), v: v("Và xong phần chữ ký số", "And done on digital signatures") },
          { k: v("Khác nhau ở đâu", "The difference"), v: v("Ngân hàng có người ra lệnh đổi; Bitcoin phải cả mạng đồng ý", "A bank can order the change; Bitcoin needs the whole network to agree"), hot: true },
        ],
        src: v("NIST IR 8547, 10/2026", "NIST IR 8547, Oct 2026"),
        art: "deadline",
      },
    ],
  },

  /* 08 ------------------------------------------------------------- */
  {
    id: "today",
    num: "08",
    name: v("Kẻ trộm đang đứng ngay đây", "The thief already in the room"),
    period: v("2026", "2026"),
    lane: "attack",
    bridge: v("Trong lúc cả hai làn còn chạy về phía 2030, tiền đã mất theo một đường khác.", "While both lanes run toward 2030, money is leaving by another road."),
    screens: [
      {
        id: "now-1",
        when: v("8/2026", "Aug 2026"),
        lane: "attack",
        big: v("+263%", "+263%"),
        bigSub: v("thiệt hại do video giả, so với cả năm 2025", "deepfake losses, against all of 2025"),
        title: v("Không cần phá chữ ký nếu lừa được bạn tự ký", "No need to break a signature if you can be talked into signing"),
        explain: v(
          "TRM Labs cho biết mức dùng AI trong tội phạm crypto tăng 40% trong một năm, và riêng thiệt hại báo cáo từ video giả trong 2026 đã vượt cả năm 2025 tới 263%.",
          "TRM Labs says AI use in crypto crime rose 40% in a year, and reported deepfake losses in 2026 alone exceeded all of 2025 by 263%.",
        ),
        pills: [
          { k: v("Chỉ số dùng AI", "AI adoption index"), v: v("54 trên 100, so với khoảng 28 năm 2024", "54 of 100, against about 28 in 2024") },
          { k: v("Từ 2022", "Since 2022"), v: v("Tỷ lệ vụ lừa có dính AI tăng tới 13 lần", "AI-linked scam reports up as much as 13×"), hot: true },
          { k: v("Ca điển hình", "Reference case"), v: v("Hãng Arup mất 25,6 triệu đô sau một cuộc họp video toàn người giả", "Arup lost $25.6m after a video call of fakes") },
        ],
        src: v("TRM Labs, 8/2026", "TRM Labs, Aug 2026"),
        art: "faces",
      },
      {
        id: "now-2",
        when: v("1/2026", "Jan 2026"),
        lane: "attack",
        big: v("+207%", "+207%"),
        bigSub: v("tiền mất vì ký nhầm, dù ít nạn nhân hơn", "losses from bad signatures, with fewer victims"),
        title: v("Ít người sập bẫy hơn, nhưng mỗi người mất nhiều hơn", "Fewer people fall in, each loses more"),
        explain: v(
          "Riêng tháng 1 năm 2026, tiền mất vì bị dụ ký nhầm tăng 207% so với tháng trước đó, trong khi số nạn nhân lại giảm 11%.",
          "In January 2026 alone, losses from being tricked into signing rose 207% on the month before, while victim numbers fell 11%.",
        ),
        pills: [
          { k: v("Vì sao", "Why"), v: v("Lừa đảo có AI sinh lời khoảng 4,5 lần loại thường", "AI-assisted scams earn about 4.5× the old kind") },
          { k: v("Năm 2025", "In 2025"), v: v("Doanh thu lừa đảo crypto đạt kỷ lục 17 tỷ đô", "Crypto scam revenue hit a record $17bn"), hot: true },
          { k: v("Nghịch lý", "The paradox"), v: v("Công cụ rút ví tự động lại giảm 83%", "Automated wallet drainers fell 83%") },
        ],
        src: v("Chainalysis, Báo cáo tội phạm 2026", "Chainalysis, 2026 Crime Report"),
        art: "funnel",
      },
      {
        id: "now-3",
        when: v("5 → 7/2026", "May → Jul 2026"),
        lane: "attack",
        big: v("1.596", "1,596"),
        bigSub: v("BTC bị quét sau một lỗi do AI tìm ra", "BTC swept after an AI-found bug"),
        title: v("AI đã tự tìm được lỗ hổng, không cần chạm vào thiết bị", "AI found the hole itself, no device touched"),
        explain: v(
          "Coinkite tin rằng AI đã phát hiện một lỗi tồn tại 5 năm trong ví cứng Coldcard. Sau đó ít nhất 15 kẻ tấn công quét khoảng 1.596 BTC từ 7.300 địa chỉ.",
          "Coinkite believes AI found a five-year-old bug in the Coldcard hardware wallet. At least 15 attackers then swept about 1,596 BTC from 7,300 addresses.",
        ),
        pills: [
          { k: v("Cách vào", "Way in"), v: v("Lỗi ở cách sinh ra bộ từ khôi phục", "A flaw in how the recovery words were made") },
          { k: v("Không cần", "Not needed"), v: v("Chạm tay vào máy của nạn nhân", "Any contact with the victim's device"), hot: true },
          { k: v("5/2026", "May 2026"), v: v("Google xác nhận lỗ hổng đầu tiên do tội phạm viết bằng AI", "Google confirmed the first criminal AI-written zero-day") },
        ],
        src: v("Coinkite · Google, 2026", "Coinkite · Google, 2026"),
        art: "spider",
      },
      {
        id: "now-4",
        when: v("2026", "2026"),
        lane: "defense",
        big: v("74%", "74%"),
        bigSub: v("thiệt hại vẫn do nguyên nhân rất cũ", "of losses still from very old causes"),
        title: v("Đừng thổi phồng: phần lớn vụ mất tiền không phải do AI", "Don't oversell it: most losses are not AI's doing"),
        explain: v(
          "Blockaid quy khoảng 74% thiệt hại nửa đầu 2026 cho việc bị xâm nhập hạ tầng và lộ mật khẩu. Chỉ hai vụ trong năm được quy trực tiếp cho tác tử AI, và cả hai đều nhỏ.",
          "Blockaid attributes about 74% of first-half 2026 losses to infrastructure and credential compromise. Only two of the year's losses are pinned directly on AI agents, and both are small.",
        ),
        pills: [
          { k: v("Hai vụ đó", "Those two"), v: v("Bankr khoảng 216 nghìn đô, Zerion khoảng 100 nghìn đô", "Bankr about $216k, Zerion about $100k") },
          { k: v("Mandiant", "Mandiant"), v: v("Nêu một chiến dịch video giả nhưng không xác minh được có dùng AI", "Flagged a deepfake campaign but could not verify AI was used") },
          { k: v("Kết luận công bằng", "The fair reading"), v: v("AI khuếch đại lừa đảo rõ rệt; vai trò trong hack kỹ thuật còn là dự báo", "AI clearly scales scams; its role in technical hacks remains a forecast"), hot: true },
        ],
        src: v("Blockaid · Mandiant, 2026", "Blockaid · Mandiant, 2026"),
        art: "scales",
      },
    ],
  },

  /* 08 ------------------------------------------------------------- */
  {
    id: "verdict",
    num: "09",
    name: v("Tóm lại một câu", "In one line"),
    period: v("12/2026", "Dec 2026"),
    lane: "both",
    bridge: v("Đặt hai làn cạnh nhau lần cuối.", "Put the two lanes side by side one last time."),
    screens: [
      {
        id: "end-1",
        when: v("12/2026", "Dec 2026"),
        lane: "both",
        big: v("Cùng một thứ", "The same thing"),
        bigSub: v("hai cách lấy", "two ways to take it"),
        title: v("Lượng tử tính ra chìa, AI dụ bạn đưa chìa", "Quantum computes the key, AI talks you out of it"),
        explain: v(
          "Hai mối nguy trên trang này nhắm vào đúng một thứ: quyền ký tên. Khác nhau ở chỗ một cái còn đang được tính trên giấy, một cái đang lấy tiền hôm nay.",
          "Both threats on this page aim at one thing: the right to sign. The difference is that one is still being worked out on paper, the other is taking money today.",
        ),
        pills: [
          { k: v("Xa", "Far off"), v: v("Máy lượng tử — thập niên 2030, không ai định được ngày", "Quantum machines — the 2030s, nobody can date it") },
          { k: v("Gần", "Close in"), v: v("Video giả và ký nhầm — đang diễn ra", "Deepfakes and bad signatures — happening now"), hot: true },
          { k: v("Chung", "Shared"), v: v("Ai cầm được chữ ký thì cầm được tiền", "Whoever holds the signature holds the coins") },
        ],
        art: "verdict",
      },
      {
        id: "end-2",
        when: v("12/2026", "Dec 2026"),
        lane: "both",
        big: v("Mặt mạnh", "Strengths"),
        bigSub: v("và mặt yếu, nói thẳng", "and weaknesses, plainly"),
        title: v("Cái đáng yên tâm và cái đáng lo", "What is reassuring and what is not"),
        explain: v(
          "Khoảng cách phần cứng còn hơn mười lần và việc đào không bị đe doạ. Nhưng cái đích đang tự chạy về phía người tấn công, còn bản vá của Bitcoin vẫn nằm trên giấy.",
          "The hardware gap is still more than tenfold and mining is not threatened. But the finish line is moving toward the attacker, while Bitcoin's patch is still on paper.",
        ),
        pills: [
          { k: v("Yên tâm", "Reassuring"), v: v("96 ô so với hơn 1.200 ô cần có", "96 cells against the 1,200-plus needed") },
          { k: v("Đáng lo", "Worrying"), v: v("Yêu cầu đã giảm 95% mà không cần máy mạnh hơn", "Requirements fell 95% with no stronger machine"), hot: true },
          { k: v("Chưa rõ", "Unknown"), v: v("Ai sẽ dời giúp 6,9 triệu BTC đang hở", "Who will move the 6.9m exposed BTC") },
        ],
        art: "scales",
      },
      {
        id: "end-3",
        when: v("12/2026", "Dec 2026"),
        lane: "defense",
        big: v("Việc nên làm", "What to do"),
        bigSub: v("theo thứ tự rủi ro thật", "in order of real risk"),
        title: v("Lo cái gần trước, theo dõi cái xa", "Handle the near one, watch the far one"),
        explain: v(
          "Với anh Duy, việc đáng làm tuần này không liên quan gì tới lượng tử: đừng duyệt lệnh qua cuộc gọi video, đừng dùng lại địa chỉ cũ, kiểm tra các quyền đã cấp cho ứng dụng.",
          "For Duy, this week's useful work has nothing to do with quantum: don't approve anything over a video call, don't reuse old addresses, review the permissions you granted to apps.",
        ),
        pills: [
          { k: v("Hôm nay", "Today"), v: v("Xác nhận lệnh chuyển tiền qua kênh thứ hai", "Confirm transfers on a second channel") },
          { k: v("Hôm nay", "Today"), v: v("Mỗi lần nhận dùng một địa chỉ mới", "Use a fresh address for each receipt") },
          { k: v("Nhiều năm tới", "Over years"), v: v("Theo dõi BIP-360 có được bật hay không", "Watch whether BIP-360 is ever activated") },
        ],
        art: "verdict",
      },
    ],
  },
];

export const ui = {
  vi: {
    toc: "Mục lục",
    close: "Đóng",
    cover: "Bìa",
    attack: "Tấn công",
    defense: "Phòng thủ",
    sources: "Số liệu lấy từ đâu",
    disclaimer:
      "Nội dung giáo dục, không phải lời khuyên đầu tư. Các con số về máy lượng tử là ước tính trên giấy, không phải tấn công đã xảy ra; các bản thảo chưa phản biện được ghi rõ.",
    icons: "Biểu tượng coin: bộ nguồn mở cryptocurrency-icons (CC0).",
    top: "Về đầu trang",
    accessed: "Truy cập 18/12/2026",
    term: "Tên gọi",
  },
  en: {
    toc: "Contents",
    close: "Close",
    cover: "Cover",
    attack: "Attack",
    defense: "Defence",
    sources: "Where the numbers come from",
    disclaimer:
      "Educational content, not investment advice. The quantum figures are paper estimates, not attacks that have happened; unreviewed preprints are marked as such.",
    icons: "Coin icons: the open-source cryptocurrency-icons set (CC0).",
    top: "Back to top",
    accessed: "Accessed 18 Dec 2026",
    term: "Also called",
  },
} as const;
