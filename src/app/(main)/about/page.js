"use client";

import Link from "next/link";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function GameHubPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 pb-20 pt-32 text-slate-100 transition-colors duration-300 dark:bg-[#050b14]">
      <div className="mx-auto max-w-6xl">

        {/* HERO SECTION */}
        <section className="mb-20 text-center">
          <span className="mb-4 inline-block rounded-full bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-400 border border-purple-500/20">
            WELCOME TO PP GAME SHOP
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            ศูนย์รวมความบันเทิงและเกมออนไลน์
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-400 md:text-lg">
            ค้นพบเกมสุดมันส์ ไอเทมระดับตำนาน และคอมมูนิตี้สำหรับเกมเมอร์ตัวจริง 
            คัดสรรเกมคุณภาพ อัปเดตใหม่ทุกสัปดาห์ พร้อมระบบที่รวดเร็วและปลอดภัย
          </p>
        </section>

        {/* FEATURED GAME STORY */}
        <section className="mb-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <span className="text-sm font-semibold text-purple-400">
              OUR MISSION
            </span>

            <h2 className="mt-3 text-3xl font-bold text-white">
              ยกระดับประสบการณ์เล่นเกม <br />
              ให้ไร้ขีดจำกัด
            </h2>

            <p className="mt-5 leading-relaxed text-slate-400">
              เรามุ่งมั่นที่จะเป็นแพลตฟอร์มศูนย์รวมเกมที่เข้าถึงง่ายที่สุด 
              ไม่ว่าคุณจะเป็นสาย Casual เล่นชิลๆ หรือสาย Competitive ระดับโปร 
              PP GAME SHOP มีทุกอย่างที่คุณต้องการ
            </p>

            <p className="mt-4 leading-relaxed text-slate-400">
              พร้อมระบบเติมเกมอัตโนมัติ รวดเร็วภายในไม่กี่วินาที 
              และทีมงานคอยดูแลตลอด 24 ชั่วโมง
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-800 p-8 shadow-2xl shadow-purple-500/20 border border-purple-500/30">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-pink-500/20 blur-xl" />
            <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/20 blur-xl" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-bold text-white backdrop-blur border border-white/20">
                🎮
              </div>

              <h3 className="mt-8 text-3xl font-bold text-white">
                PP GAME ZONE
              </h3>

              <p className="mt-4 leading-relaxed text-purple-100">
                Level Up Your Experience. <br />
                เล่นง่าย ได้ของไว ปลอดภัย 100%
              </p>
            </div>
          </div>
        </section>

        {/* CATEGORIES / FEATURES */}
        <section className="mb-20">
          <div className="mb-10 text-center">
            <span className="text-sm font-semibold text-purple-400">
              WHAT WE OFFER
            </span>

            <h2 className="mt-2 text-3xl font-bold text-white">
              บริการระดับพรีเมียมสำหรับคุณ
            </h2>

            <p className="mt-3 text-slate-400">
              ครบจบในที่เดียวเรื่องเกมออนไลน์
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl border border-purple-500/20">
                🕹️
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                เกมฮิตติดเทรนด์
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                รวมเกม PC, Mobile และ Console ที่กำลังมาแรง พร้อมสิทธิ์พิเศษมากมาย
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl border border-purple-500/20">
                💎
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                เติมเกมคุ้มค่า
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                บริการเติมเงินไอเทมและส่วนลดพิเศษ ปลอดภัย ได้รับของทันที
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl border border-purple-500/20">
                ⚡
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                ระบบอัตโนมัติ 24 ชม.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                ทรานแซกชันรวดเร็วทันใจ ไร้สะดุดด้วยระบบประมวลผลอัจฉริยะ
              </p>
            </div>
          </div>
        </section>

        {/* HIGHLIGHT BOX */}
        <section className="mb-20 overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 to-indigo-950/40 p-8 md:p-12">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-semibold text-purple-400">
              COMMUNITY
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white">
              “รวมพลสายปั่น มันส์ทุกแมตช์”
            </h2>
            <p className="mt-5 leading-relaxed text-slate-300">
              ไม่เพียงแต่เป็นร้านค้า เรายังสร้าง Community 
              พูดคุย แลกเปลี่ยนเทคนิค และจัดกิจกรรมแจกรางวัลให้สมาชิกเป็นประจำ
            </p>
          </div>
        </section>

        {/* ADVANTAGES */}
        <section className="mb-20">
          <div className="mb-8">
            <span className="text-sm font-semibold text-purple-400">
              WHY CHOOSE US
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              ทำไมต้องเลือก BB GAME SHOP?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              "คีย์เกมแท้ 100% มีการรับประกัน",
              "ระบบเติมเงินอัตโนมัติ รวดเร็วในไม่กี่วินาที",
              "รองรับการชำระเงินหลากหลายช่องทาง",
              "กิจกรรมแจกไอเทมฟรีทุกสัปดาห์",
              "มีทีมงานคอยช่วยเหลือตลอด 24 ชั่วโมง",
              "ระบบสะสมแต้มแลกของรางวัลสุดพิเศษ",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:border-purple-500/30 transition"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-sm font-bold text-purple-400">
                  ✓
                </div>
                <p className="text-sm font-medium text-slate-200">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 px-6 py-12 text-center shadow-xl shadow-purple-500/20 md:px-12">
          <h2 className="text-3xl font-bold text-white">
            พร้อมเริ่มความสนุกแล้วหรือยัง?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-purple-100">
            เลือกชมเกมและไอเทมเด็ดๆ ได้ที่ PP GAME SHOP วันนี้
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/games"
              className="rounded-full bg-white px-7 py-3 text-sm font-bold text-purple-700 transition hover:bg-slate-100 shadow-lg"
            >
              คลังเกมทั้งหมด
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              ติดต่อทีมงาน
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}