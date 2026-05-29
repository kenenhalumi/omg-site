import PremiumStats from "./PremiumStats"

export default function Hero() {
  return (
    <section className="bg-black text-white min-h-screen flex items-center overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}
          <div>

            <p className="text-sm tracking-[0.3em] text-white/70 mb-6">
              ONLINE MARKETING GROUP
            </p>

            <h1 className="text-5xl lg:text-7xl font-black leading-[1.05] tracking-[-0.04em] mb-8">
              결과로 증명하는
              <br />
              온라인 마케팅
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-10">
              브랜드 성장에 필요한 전략 중심 마케팅.
              <br />
              데이터 기반 분석과 콘텐츠 제작으로
              <br />
              실질적인 성과를 만듭니다.
            </p>

            <div className="flex gap-4">

              <button className="bg-white text-black px-8 py-4 rounded-full font-semibold">
                견적 문의
              </button>

              <button className="border border-white/20 px-8 py-4 rounded-full font-semibold">
                포트폴리오
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="hidden lg:flex justify-center">
            <PremiumStats />
          </div>

        </div>

      </div>

    </section>
  )
}