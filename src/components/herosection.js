import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gamepad2, Users, Trophy, Sparkles } from "lucide-react";

const STATS = [
  {
    icon: Trophy,
    value: "500+",
    label: "การแข่งขันที่จบแล้ว",
  },
  {
    icon: Users,
    value: "50K+",
    label: "ผู้เล่นออนไลน์",
  },
  {
    icon: Gamepad2,
    value: "100+",
    label: "เกมยอดนิยม",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Neon/Cyber Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent" />
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-900/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-300 shadow-sm backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-amber-400" /> Welcome to Gaming World
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl lg:leading-tight">
              ปลดล็อกขีดจำกัด{" "}
              <span className="block bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
                สู่โลกแห่งการเล่นเกม
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 lg:mx-0">
              รวมสุดยอดเกมออนไลน์ มินิเกมเล่นบนเว็บ และคอมมูนิตี้สำหรับเกมเมอร์
              สัมผัสประสบการณ์ความสนุกไร้ขีดจำกัดได้ทุกวัน
            </p>

            {/* Gaming Buttons */}
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                href="/play"
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-purple-900/50 transition-all duration-200 hover:-translate-y-0.5 hover:from-purple-500 hover:to-indigo-500"
              >
                <span>เริ่มเล่นเกมเลย</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/community"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-7 py-3.5 font-bold text-slate-200 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-500 hover:text-white"
              >
                <Gamepad2 className="h-5 w-5 text-purple-400" />
                <span>ดูอันดับผู้เล่น</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-800/80 pt-8 text-left">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-purple-900/30 bg-slate-900/60 p-4 backdrop-blur-md transition hover:border-purple-500/50"
                >
                  <div className="mb-1 flex items-center gap-2 text-cyan-400">
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-xl font-extrabold text-white">{value}</span>
                  </div>
                  <p className="text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Banner Image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-lg">
              <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600 blur-xl opacity-50" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-purple-500/30 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900"
                  alt="Gaming Arena"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}