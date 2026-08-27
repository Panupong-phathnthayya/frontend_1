"use client";

import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";

// 1. ปรับช่องทางการติดต่อให้เหมาะกับชาวเกมเมอร์
const CONTACT_INFO = [
  {
    icon: "🎧",
    title: "Discord Community",
    detail: "discord.gg/yourstore",
    subDetail: "ทีมงานออนไลน์ตอบคำถาม 24/7",
  },
  {
    icon: "✉️",
    title: "อีเมลซัพพอร์ต",
    detail: "support@gamestore.com",
    subDetail: "ตอบกลับภายใน 1-3 ชั่วโมง",
  },
  {
    icon: "📍",
    title: "Game HQ",
    detail: "99 อาคาร E-Sports ชั้น 10 เขตปทุมวัน กทม. 10330",
    subDetail: null,
  },
];

// 2. ปรับหัวข้อปัญหาให้ตรงกับบริการเกม
const TOPICS = [
  "แจ้งปัญหาการเติมเงินไม่เข้า",
  "สอบถามวิธีเปิดใช้งาน Game Key",
  "แจ้งปัญหาไอดีเกม / เซิร์ฟเวอร์",
  "ติดต่อเป็นสปอนเซอร์ / สตรีมเมอร์",
  "ข้อเสนอแนะเกี่ยวกับเว็บไซต์",
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      await Swal.fire({
        icon: "warning",
        title: "ข้อมูลไม่ครบถ้วน",
        text: "กรุณาระบุ ชื่อ อีเมล และข้อความก่อนทำรายการ",
        confirmButtonColor: "#8b5cf6", // Violet 500
        background: "#111827",
        color: "#fff",
      });
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      await Swal.fire({
        icon: "success",
        title: "ส่งตั๋วแจ้งปัญหาสำเร็จ",
        text: "ทีมงานได้รับข้อความของคุณแล้ว จะรีบตรวจสอบและติดต่อกลับโดยเร็วที่สุด",
        confirmButtonColor: "#10b981", // Emerald 500
        background: "#111827",
        color: "#fff",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ระบบไม่สามารถส่งข้อความได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง",
        confirmButtonColor: "#ef4444",
        background: "#111827",
        color: "#fff",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#090d16] px-4 pb-20 pt-32 text-gray-100 selection:bg-cyan-500 selection:text-black">
      <div className="mx-auto max-w-6xl">
        
        {/* HERO SECTION */}
        <section className="relative mb-14 text-center">
          <div className="absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
          <span className="mb-4 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-violet-400 backdrop-blur-md">
            SUPPORT CENTER
          </span>
          <h1 className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
            ติดต่อทีมงาน
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-400">
            พบปัญหาการใช้งาน เติมเงินไม่เข้า หรือต้องการสอบถามเรื่อง Game Key ติดต่อแอดมินได้ตลอด 24 ชั่วโมง
          </p>
        </section>

        {/* CONTACT INFO CARDS */}
        <section className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CONTACT_INFO.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-800 bg-gray-900/40 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-gray-900/80 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 text-xl transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="font-semibold text-white group-hover:text-cyan-400">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{item.detail}</p>
              {item.subDetail && (
                <p className="mt-1 text-xs text-gray-500">{item.subDetail}</p>
              )}
            </div>
          ))}
        </section>

        {/* CONTACT FORM SECTION */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          
          {/* LEFT PANEL */}
          <div className="rounded-3xl border border-gray-800 bg-gray-950/60 p-7 backdrop-blur md:p-9">
            <span className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              CREATE A TICKET
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              เปิดตั๋วแจ้งปัญหา (Ticket)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              กรุณาระบุรายละเอียดให้ชัดเจน (เช่น UID, อีเมล หรือ Order ID) เพื่อความรวดเร็วในการตรวจสอบจากทีมงาน
            </p>

            <div className="mt-8 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5">
              <p className="text-sm italic leading-relaxed text-violet-300">
                "การันตีความปลอดภัยและรับประกันทุกยอดการสั่งซื้อ หากคีย์หรือไอเทมมีปัญหายินดีคืนเงิน 100%"
              </p>
              <p className="mt-3 text-xs font-bold text-violet-500">
                — GAME STORE TEAM
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-white">
                ประเภทการให้บริการ
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-gray-400">
                {TOPICS.map((topic) => (
                  <li key={topic} className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT PANEL - FORM */}
          <div className="rounded-3xl border border-gray-800 bg-gray-950/60 p-7 backdrop-blur md:p-9">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  ชื่อ / Username
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="กรอกชื่อของคุณ"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  อีเมล (สำหรับติดต่อกลับ)
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  หัวข้อแจ้งปัญหา
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20"
                >
                  <option value="" className="text-gray-500">-- เลือกหมวดหมู่ปัญหา --</option>
                  <option value="topup">เติมเงินไม่เข้า</option>
                  <option value="key">ปัญหารหัส Game Key</option>
                  <option value="server">ปัญหาเซิร์ฟเวอร์</option>
                  <option value="partnership">ติดต่อสปอนเซอร์</option>
                  <option value="other">อื่นๆ</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  รายละเอียด (โปรดระบุ Order ID ถ้ามี)
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="อธิบายปัญหาที่คุณพบ..."
                  className="w-full resize-none rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-bold text-white transition-all hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    กำลังส่งข้อมูล...
                  </>
                ) : (
                  "ส่งตั๋วแจ้งปัญหา"
                )}
              </button>
            </form>
          </div>
        </section>

        {/* BACK HOME */}
        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-gray-800 bg-gray-900/50 px-6 py-3 text-sm font-medium text-gray-400 transition hover:border-cyan-500 hover:text-cyan-400"
          >
            ← กลับหน้าหลัก
          </Link>
        </div>
      </div>
    </main>
  );
}