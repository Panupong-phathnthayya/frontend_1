import Link from "next/link";
import DarkModeToggle from "@/components/DarkModeToggle";
import { Gamepad2, Mail, Trophy, ShieldCheck } from "lucide-react";

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* ================= MAIN FOOTER ================= */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          
          {/* BRAND */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-600 text-sm font-black text-white shadow-lg shadow-purple-500/30">
                <Gamepad2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-wider text-white">
                  PP GAMING
                </h2>
                <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400">
                  Game Hub Center
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              ศูนย์รวมเกมออนไลน์และคอมมูนิตี้สำหรับนักเล่นเกม
              อัปเดตเกมใหม่ กิจกรรมแจกของรางวัล และตารางการแข่งขันตลอด 24 ชั่วโมง
            </p>

            <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-900/20 px-4 py-3">
              <p className="text-sm font-medium text-purple-300">
                🎮 เล่นฟรี ไม่มีค่าใช้จ่าย รองรับทุกอุปกรณ์
              </p>
            </div>
          </div>

          {/* GAMING MENU */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              หมวดหมู่เกม
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/games/action", label: "เกมแอ็กชัน / ต่อสู้" },
                { href: "/games/rpg", label: "เกมภาษา / RPG" },
                { href: "/games/strategy", label: "เกมวางแผนกลยุทธ์" },
                { href: "/leaderboard", label: "ตารางอันดับ (Leaderboard)" },
                { href: "/tournaments", label: "การแข่งขัน E-Sports" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-purple-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT & SUPPORT */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              ช่วยเหลือ & ติดต่อ
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-900/30 text-purple-400">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="text-slate-400">support@ppgaming.com</span>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-900/30 text-purple-400">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span className="text-slate-400">ระบบรักษาความปลอดภัยบัญชี</span>
              </li>
            </ul>

            {/* SOCIAL */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-white">
                ติดตามข่าวสารเกม
              </p>
              <div className="flex gap-3">
                {[
                  { label: "Discord", aria: "Discord", hoverColor: "hover:bg-indigo-600" },
                  { label: "FB", aria: "Facebook", hoverColor: "hover:bg-blue-600" },
                  { label: "YT", aria: "YouTube", hoverColor: "hover:bg-red-600" },
                ].map((social) => (
                  <a
                    key={social.aria}
                    href="#"
                    aria-label={social.aria}
                    className={`flex h-9 px-3 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:text-white ${social.hoverColor}`}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* DARK MODE TOGGLE */}
        <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 px-5 py-3">
          <span className="text-sm font-medium text-slate-400">
            🌙 โหมดการแสดงผล
          </span>
          <DarkModeToggle />
        </div>

        {/* DIVIDER */}
        <div className="mt-10 border-t border-slate-800 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500" suppressHydrationWarning>
              © {currentYear} PP GAMING. All rights reserved.
            </p>

            <div className="flex gap-5 text-sm">
              <Link href="/privacy" className="text-slate-500 transition-colors hover:text-purple-400">
                นโยบายความเป็นส่วนตัว
              </Link>
              <Link href="/terms" className="text-slate-500 transition-colors hover:text-purple-400">
                เงื่อนไขการใช้งาน
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}