import Link from "next/link";

// 1. Static Data for Gaming Platform
const GAMING_SERVICES = [
  {
    icon: "🎮",
    title: "จำหน่าย Game Key แท้",
    description: "คีย์เกมแท้จาก Steam, Epic Games, Origin ในราคาสุดพิเศษ พร้อมเปิดใช้งานได้ทันที",
  },
  {
    icon: "💎",
    title: "บริการเติมเงินเกม",
    description: "เติม Games Currency, Battle Pass และแพ็กเกจในเกมมือถือ/PC สะดวกรวดเร็ว ปลอดภัย 100%",
  },
  {
    icon: "🖥️",
    title: "เช่า Game Server",
    description: "เซิร์ฟเวอร์เกมความเร็วสูง Ping ต่ำ สำหรับ Minecraft, Palworld, ARK และเกม Multiplayer อื่นๆ",
  },
  {
    icon: "⚔️",
    title: "ซื้อ-ขาย ไอเทม & ไอดี",
    description: "ตลาดกลางซื้อขายไอเทมหายากและบัญชีเกมที่มีระบบการันตีความปลอดภัย",
  },
  {
    icon: "⚡",
    title: "ระบบส่งโค้ดอัตโนมัติ",
    description: "ทำรายการเสร็จรับ Redeem Code หรือ Key ผ่านระบบอัตโนมัติภายใน 1 นาที",
  },
  {
    icon: "🛡️",
    title: "การันตีคืนเงิน / ประกันไอดี",
    description: "มีระบบรับประกันสินค้า คีย์ใช้งานไม่ได้หรือพบปัญหายินดีคืนเงินหรือเปลี่ยนสินค้าทันที",
  },
];

const FEATURED_GAMES = [
  {
    title: "VALORANT",
    category: "Game Points",
    price: "เริ่มต้น 150 บาท",
    badge: "HOT",
    tagColor: "border-red-500/30 bg-red-500/10 text-red-400",
  },
  {
    title: "Genshin Impact",
    category: "Genesis Crystals",
    price: "เริ่มต้น 99 บาท",
    badge: "POPULAR",
    tagColor: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
  },
  {
    title: "ROBLOX",
    category: "Robux Auto",
    price: "เริ่มต้น 50 บาท",
    badge: "FAST",
    tagColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  },
  {
    title: "Steam Wallet",
    category: "Gift Card",
    price: "เริ่มต้น 200 บาท",
    badge: "SALE",
    tagColor: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  },
];

const HOW_TO_BUY = [
  {
    number: "01",
    title: "เลือกเกมหรือบริการ",
    description: "เลือกเกมที่ต้องการเติม หรือ Game Key ที่ต้องการซื้อ",
  },
  {
    number: "02",
    title: "กรอกข้อมูลบัญชี/UID",
    description: "ระบุ UID, Username หรือ Email ตามที่ระบบร้องขอ",
  },
  {
    number: "03",
    title: "ชำระเงิน",
    description: "สแกน QR Code ชำระเงินผ่าน Mobile Banking สะดวก รวดเร็ว",
  },
  {
    number: "04",
    title: "รับของทันที",
    description: "ระบบอัตโนมัติจะทำการเติมเงินหรือส่ง Key เข้าบัญชีของคุณ",
  },
];

const FAQS = [
  {
    q: "เติมเงินเกมใช้เวลานานไหม?",
    a: "ระบบส่วนใหญ่เป็นระบบอัตโนมัติ สินค้าจะเข้าบัญชีภายใน 1-5 นาทีหลังจากชำระเงินสำเร็จ",
  },
  {
    q: "Game Key สามารถนำไปเปิดใช้งานที่ไหนได้บ้าง?",
    a: "สามารถนำไป Redeem บนแพลตฟอร์มตามที่ระบุในรายละเอียดสินค้า เช่น Steam, Epic Games Store, EA App หรือ Ubisoft Connect",
  },
  {
    q: "ชำระเงินแล้วแต่ไม่ได้รับสินค้าต้องทำอย่างไร?",
    a: "สามารถติดต่อทีมงานผ่าน Live Chat หรือ Discord พร้อมแนบหลักฐานการชำระเงินและ Order ID เพื่อให้ทีมงานตรวจสอบได้ทันที",
  },
];

export default function GameStorePage() {
  return (
    <main className="min-h-screen bg-[#090d16] px-4 pb-20 pt-32 text-gray-100 selection:bg-cyan-500 selection:text-black">
      <div className="mx-auto max-w-6xl">
        
        {/* HERO SECTION */}
        <section className="relative mb-20 text-center">
          {/* Neon Glow Effects */}
          <div className="absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute left-1/3 top-1/3 -z-10 h-48 w-48 rounded-full bg-cyan-500/20 blur-[100px]" />

          <span className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 backdrop-blur-md">
            🎮 NEXT-GEN GAMING STORE
          </span>
          <h1 className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
            เติมเกม คีย์แท้ บริการไว <br />
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              ครบจบในที่เดียว
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-gray-400 md:text-lg">
            ยกระดับประสบการณ์การเล่นเกมของคุณ ด้วยบริการเติมเงินเกมออนไลน์ ซื้อคีย์เกมแท้ และเช่าเซิร์ฟเวอร์ด้วยระบบอัตโนมัติ ตลอด 24 ชั่วโมง
          </p>

          {/* Quick Stats */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur md:grid-cols-4">
            <div>
              <p className="text-2xl font-bold text-cyan-400">100K+</p>
              <p className="text-xs text-gray-400">ผู้ใช้งานทั้งหมด</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-violet-400">&lt; 1 Min</p>
              <p className="text-xs text-gray-400">เวลาทำรายการเฉลี่ย</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400">24/7</p>
              <p className="text-xs text-gray-400">ระบบอัตโนมัติ</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-400">4.9/5</p>
              <p className="text-xs text-gray-400">คะแนนรีวิวจากลูกค้า</p>
            </div>
          </div>
        </section>

        {/* FEATURED GAMES SECTION */}
        <section className="mb-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                TOP TRENDING
              </span>
              <h2 className="mt-1 text-3xl font-bold text-white">เกมยอดนิยม</h2>
            </div>
            <Link
              href="/games"
              className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 hover:underline"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_GAMES.map((game, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/60 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10"
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${game.tagColor}`}>
                    {game.badge}
                  </span>
                  <span className="text-xs text-gray-500">{game.category}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white group-hover:text-cyan-400">
                  {game.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-400">{game.price}</p>
                <button className="mt-6 w-full rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:bg-violet-500 group-hover:shadow-md group-hover:shadow-violet-600/30">
                  เติมเงิน / ซื้อสินค้า
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="mb-20">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              OUR SERVICES
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              บริการทั้งหมดของเรา
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GAMING_SERVICES.map((service, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-gray-800 bg-gray-900/40 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-gray-900/80 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 text-2xl transition-transform duration-300 group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white group-hover:text-cyan-400">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="mb-20 rounded-3xl border border-gray-800 bg-gray-950/60 p-8 backdrop-blur md:p-12">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              EASY STEPS
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              ขั้นตอนการสั่งซื้อชำระเงิน
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_TO_BUY.map((step, index) => (
              <div key={index} className="relative rounded-xl border border-gray-800/80 bg-gray-900/50 p-6">
                <span className="text-3xl font-black text-gray-700">
                  {step.number}
                </span>
                <h3 className="mt-2 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="mb-20">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
              GOT QUESTIONS?
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              คำถามที่พบบ่อย
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {FAQS.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-gray-800 bg-gray-900/40 p-5 transition-all hover:border-gray-700"
              >
                <summary className="cursor-pointer list-none font-medium text-gray-200">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA COMMUNITY SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-900/40 via-purple-900/20 to-cyan-900/40 p-10 text-center border border-violet-500/20">
          <h2 className="text-3xl font-extrabold text-white">
            ร่วมคอมมูนิตี้เกมเมอร์กับเรา
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300">
            รับการแจ้งเตือนโปรโมชันส่วนลดพิเศษ โค้ดส่วนลดประจำเดือน และพูดคุยกับทีมงานได้ตลอด 24 ชั่วโมง
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/discord"
              className="rounded-full bg-indigo-600 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-600/30"
            >
              เข้าสู่ Discord
            </Link>
            <Link
              href="/support"
              className="rounded-full border border-gray-700 bg-gray-900/80 px-8 py-3 text-sm font-bold text-gray-300 hover:border-gray-500 hover:text-white"
            >
              ติดต่อฝ่ายซัพพอร์ต
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}