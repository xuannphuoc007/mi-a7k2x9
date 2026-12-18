import type { L } from "@/lib/i18n";

const v = (vi: string, en: string): L => ({ vi, en });

export type Ref = { t: L; who: string; when: L; url: string };

export const refs: Ref[] = [
  {
    who: "Google Quantum AI",
    when: v("3/2026", "Mar 2026"),
    t: v(
      "Ước tính tài nguyên để phá khoá đường cong 256 bit: dưới 1.200 ô dùng được và 90 triệu bước tính.",
      "Resource estimate for breaking a 256-bit elliptic-curve key: under 1,200 usable cells and 90m steps.",
    ),
    url: "https://quantumai.google/",
  },
  {
    who: "QuEra, Harvard, MIT",
    when: v("1/2026", "Jan 2026"),
    t: v("Kỷ lục 96 ô dùng được trên kiến trúc chịu lỗi.", "A record 96 logical qubits on a fault-tolerant architecture."),
    url: "https://www.quera.com/",
  },
  {
    who: "IBM",
    when: v("2026", "2026"),
    t: v("Lộ trình: Starling 200 ô dùng được năm 2029, Blue Jay 2.000 ô năm 2033.", "Roadmap: Starling 200 logical qubits in 2029, Blue Jay 2,000 in 2033."),
    url: "https://www.ibm.com/quantum/technology",
  },
  {
    who: "Bitcoin BIP repository",
    when: v("11/2/2026", "11 Feb 2026"),
    t: v("BIP-360 (Pay-to-Merkle-Root) được đưa vào kho chính thức; địa chỉ bc1z.", "BIP-360 (Pay-to-Merkle-Root) merged into the official repository; bc1z addresses."),
    url: "https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki",
  },
  {
    who: "IOSCO",
    when: v("21/11/2026", "21 Nov 2026"),
    t: v(
      "Báo cáo của nhóm công tác lượng tử: BIP-360 và BIP-361 vẫn là bản nháp; ước tính 6,5–6,9 triệu BTC ở địa chỉ đã lộ khoá công khai.",
      "Quantum working-group report: BIP-360 and BIP-361 remain drafts; an estimated 6.5–6.9m BTC at addresses with exposed public keys.",
    ),
    url: "https://www.iosco.org/",
  },
  {
    who: "Sharma & Lau, Singapore Management University",
    when: v("27/11/2026", "27 Nov 2026"),
    t: v(
      "Bản thảo chưa phản biện: mạch phá RSA-2048 còn 2,99 tỷ bước tính trên 1.450 ô dùng được, ít hơn 24%.",
      "Unreviewed preprint: an RSA-2048 circuit at 2.99bn Toffoli gates on 1,450 logical qubits, 24% fewer.",
    ),
    url: "https://arxiv.org/",
  },
  {
    who: "Google DeepMind & Google Quantum AI",
    when: v("17/11/2026", "17 Nov 2026"),
    t: v(
      "Tác tử Gemini 4 tự viết và tự chứng minh chương trình lượng tử trong Lean, có bài cải thiện gấp nhiều lần.",
      "Gemini 4 agents synthesising and formally verifying quantum programs in Lean, with order-of-magnitude gains.",
    ),
    url: "https://arxiv.org/abs/2611.09822",
  },
  {
    who: "Alice & Bob",
    when: v("18/12/2026", "18 Dec 2026"),
    t: v("\u201cShor Cuts\u201d: hạ tiếp số ô dùng được cần để phá RSA-2048.", "\u201cShor Cuts\u201d: a further cut in the logical qubits needed to factor RSA-2048."),
    url: "https://thequantuminsider.com/2026/12/18/alice-bob-reduces-logical-qubits-rsa-2048-factoring/",
  },
  {
    who: "Ethan Heilman",
    when: v("2026", "2026"),
    t: v("Đồng tác giả BIP-360 ước tính khoảng 7 năm để Bitcoin di cư xong.", "A BIP-360 co-author estimates about seven years for a full Bitcoin migration."),
    url: "https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki",
  },
  {
    who: "Anza & Firedancer",
    when: v("2026", "2026"),
    t: v("Solana đưa cách ký chống lượng tử Falcon vào hai phần mềm chạy mạng.", "Solana ships the post-quantum signature scheme Falcon in two validator clients."),
    url: "https://cointelegraph.com/news/solana-introduces-post-quantum-solution-falcon-on-two-validator-clients",
  },
  {
    who: "TRM Labs",
    when: v("8/2026", "Aug 2026"),
    t: v(
      "Mức dùng AI trong tội phạm crypto tăng 40%; chỉ số 54/100; thiệt hại video giả 2026 vượt cả năm 2025 tới 263%; 201 vụ hack nửa đầu 2026.",
      "AI use in crypto crime up 40%; adoption index 54/100; 2026 deepfake losses exceed all of 2025 by 263%; 201 hacks in H1 2026.",
    ),
    url: "https://www.theblock.co/news/web3/2026-08-21-ai-adoption-in-crypto-crime-trm-412297",
  },
  {
    who: "Chainalysis",
    when: v("2026", "2026"),
    t: v(
      "Lừa đảo có AI sinh lời khoảng 4,5 lần; doanh thu lừa đảo crypto kỷ lục 17 tỷ đô năm 2025; tiền mất vì ký nhầm tháng 1/2026 tăng 207%.",
      "AI-enabled scams about 4.5× more profitable; a record $17bn in 2025 scam revenue; signature-phishing losses up 207% in January 2026.",
    ),
    url: "https://www.chainalysis.com/",
  },
  {
    who: "Coinkite",
    when: v("2026", "2026"),
    t: v(
      "Lỗi sinh bộ từ khôi phục của Coldcard, nghi do AI phát hiện; khoảng 1.596 BTC bị quét từ 7.300 địa chỉ.",
      "A Coldcard seed-generation bug, believed AI-found; about 1,596 BTC swept from 7,300 addresses.",
    ),
    url: "https://coldcard.com/",
  },
  {
    who: "Blockaid",
    when: v("2026", "2026"),
    t: v("Khoảng 74% thiệt hại nửa đầu 2026 đến từ xâm nhập hạ tầng và lộ thông tin đăng nhập.", "About 74% of H1 2026 losses came from infrastructure and credential compromise."),
    url: "https://www.blockaid.io/",
  },
  {
    who: "Mandiant, Google",
    when: v("2026", "2026"),
    t: v("Nêu chiến dịch video giả của nhóm UNC1069 nhưng không xác minh được AI có thực sự được dùng.", "Flagged the UNC1069 deepfake campaign but could not verify AI was actually used."),
    url: "https://cloud.google.com/security/mandiant",
  },
];
