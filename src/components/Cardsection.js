import Image from "next/image";

export default function Cardsection() {
  const products = [
    {
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&q=80",
      name: "Cyberpunk 2077: Ultimate Edition",
      description:
        "สัมผัสประสบการณ์เมือง Night City แบบสมบูรณ์แบบ รวมภาคเสริม Phantom Liberty",
      price: "฿1,490",
      tag: "HOT",
    },
    {
      image:
        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&q=80",
      name: "Elden Ring: Shadow of the Erdtree",
      description:
        "การผจญภัยครั้งใหม่ในดินแดนแห่งเงา เผชิญหน้ากับศัตรูและบอสสุดท้าทาย",
      price: "฿1,290",
      tag: "DLC",
    },
    {
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&q=80",
      name: "EA SPORTS FC 24",
      description:
        "สัมผัสความสมจริงของเกมฟุตบอลระดับโลก ด้วยเทคโนโลยี HyperMotionV",
      price: "฿1,890",
      tag: "POPULAR",
    },
    {
      image:
        "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=500&q=80",
      name: "Grand Theft Auto V: Premium Edition",
      description:
        "เข้าสู่โลกแห่ง Crime และสร้างอาณาจักรของคุณใน GTA Online พร้อมโบนัสพิเศษ",
      price: "฿690",
      tag: "BEST SELLER",
    },
    {
      image:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80",
      name: "Red Dead Redemption 2",
      description:
        "มหากาพย์เรื่องราวของคาวบอย Arthur Morgan และแก๊ง Van der Linde",
      price: "฿890",
      tag: "MUST PLAY",
    },
    {
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&q=80",
      name: "Helldivers 2",
      description:
        "ร่วมมือกับเพื่อนในทีมยิงมุมมองบุคคลที่สาม ต่อสู้เพื่ออิสรภาพทั่วกาแล็กซี",
      price: "฿1,290",
      tag: "NEW",
    },

    // ================= สินค้าเพิ่มเติม =================

    {
      image:
        "https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?w=500&q=80",
      name: "บัตรเติมเงิน Steam Wallet 1,000 THB",
      description:
        "รหัสเติมเงิน Steam Wallet สำหรับซื้อเกม ไอเทม หรือ DLC ได้ทันที",
      price: "฿1,000",
      tag: "GIFT CARD",
    },
    {
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80",
      name: "PlayStation Plus 12-Month",
      description:
        "สมาชิก PS Plus เล่นเกมออนไลน์ รับเกมฟรีทุกเดือน และส่วนลดพิเศษ",
      price: "฿2,100",
      tag: "SUBSCRIPTION",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=500&q=80",
      name: "Minecraft: Java & Bedrock Edition",
      description:
        "สร้างสรรค์และสำรวจโลกไร้ขีดจำกัด เล่นได้ทั้งเวอร์ชัน Java และ Bedrock",
      price: "฿990",
      tag: "CLASSIC",
    },
  ];

  return (
    <section className="bg-slate-950 py-16 transition-colors duration-300 dark:bg-[#050b14]">

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="mb-10 text-center">

          <span className="mb-3 inline-block rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-400">
            FEATURED GAMES & KEYS
          </span>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            เกมแนะนำและคีย์แท้
          </h2>

          <p className="mt-3 text-slate-400">
            เลือกซื้อเกมฮิต คีย์แท้ 100% พร้อมจัดส่งรวดเร็วทันใจ
          </p>

        </div>

        {/* ================================================= */}
        {/* PRODUCT GRID */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
            >

              {/* IMAGE */}

              <div className="relative h-52 w-full overflow-hidden bg-slate-950">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-slate-900/80 px-3 py-1 text-xs font-semibold text-purple-400 backdrop-blur-sm">
                  {product.tag}
                </div>

              </div>

              {/* CONTENT */}

              <div className="p-5">

                <h3 className="line-clamp-1 text-lg font-semibold text-white">
                  {product.name}
                </h3>

                <p className="mt-2 min-h-[40px] line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {product.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">

                  <div>
                    <p className="text-xs text-slate-500">
                      ราคา
                    </p>

                    <span className="text-xl font-bold text-purple-400">
                      {product.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/25"
                  >
                    🛒 สั่งซื้อเลย
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* ================================================= */}
        {/* VIEW ALL */}
        {/* ================================================= */}

        <div className="mt-10 text-center">

          <button
            type="button"
            className="rounded-full border border-purple-500/30 bg-slate-900/80 px-7 py-3 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-purple-500 hover:bg-purple-600 hover:text-white"
          >
            ดูคลังเกมทั้งหมด →
          </button>

        </div>

        {/* ================================================= */}
        {/* VIDEO REVIEW / TRAILER */}
        {/* ================================================= */}

        <div className="mt-20">

          {/* Video Header */}

          <div className="mb-8 text-center">

            <span className="mb-3 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs font-semibold text-red-400">
              GAME TRAILER & REVIEW
            </span>

            <h2 className="text-3xl font-bold text-white">
              ตัวอย่างและรีวิวเกมสัปดาห์นี้
            </h2>

            <p className="mt-3 text-slate-400">
              รับชมตัวอย่างเกมเพลย์และไฮไลต์ก่อนตัดสินใจซื้อ
            </p>

          </div>

          {/* Video Box */}

          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 p-2 shadow-2xl shadow-purple-500/10">

            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">

              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="ตัวอย่างเกม PP GAME SHOP"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />

            </div>

          </div>

          {/* Video Description */}

          <div className="mx-auto mt-6 max-w-3xl text-center">

            <h3 className="text-xl font-semibold text-white">
              พรีวิวเกมระดับ AAA ประจำเดือน
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              รับชมตัวอย่างเกมเพลย์ กราฟิก และระบบการเล่นแบบเจาะลึก 
              พร้อมรับโปรโมชันส่วนลดพิเศษเมื่อสั่งซื้อผ่าน PP GAME SHOP
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}