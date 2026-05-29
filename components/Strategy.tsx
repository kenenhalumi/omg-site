export default function Strategy() {
  return (
    <section className="bg-white text-black py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-20 items-start">

        {/* LEFT */}
        <div>

          <p className="text-gray-500 mb-5 text-sm">
            OMG는 다르게 접근합니다
          </p>

          <h2 className="text-5xl lg:text-[55px] font-black leading-[1.15] mb-10 tracking-[-0.03em]">
  전략부터 실행까지,
  <br />
  성과로 증명하는 마케팅
</h2>

          <img
            src="/office.png"
            alt="오피스"
            className="rounded-[32px] w-full"
          />

        </div>

        {/* RIGHT */}
        <div className="space-y-12">

          {/* ITEM */}
          <div className="border-b border-gray-200 pb-10">

            <h3 className="text-4xl font-black mb-5">
              데이터 기반 전략 수립
            </h3>

            <p className="text-gray-500 leading-relaxed text-[17px] whitespace-nowrap">
              시장·경쟁사·키워드 분석을 기반으로 성과 가능한 전략만 제안합니다.
            </p>

          </div>

          {/* ITEM */}
          <div className="border-b border-gray-200 pb-10">

            <h3 className="text-4xl font-black mb-5">
              전담 마케터 체계적 운영
            </h3>

            <p className="text-gray-500 leading-relaxed text-[17px] whitespace-nowrap">
              100% 전담 마케터가 배정되며 기획·제작·배포·관리까지 직접 실행합니다.
            </p>

          </div>

          {/* ITEM */}
          <div className="border-b border-gray-200 pb-10">

            <h3 className="text-4xl font-black mb-5">
              고품질 콘텐츠 제작
            </h3>

            <p className="text-gray-500 leading-relaxed text-[17px] whitespace-nowrap">
              업종 전문가가 직접 작성하는 고퀄리티 콘텐츠로 신뢰와 노출을 동시에 잡습니다.
            </p>

          </div>

          {/* ITEM */}
          <div className="border-b border-gray-200 pb-10">

            <h3 className="text-4xl font-black mb-5">
              투명한 리포트 & 소통
            </h3>

            <p className="text-gray-500 leading-relaxed text-[17px] whitespace-nowrap">
              주간 리포트와 정기 미팅으로 성과를 투명하게 공유하고 함께 개선합니다.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}