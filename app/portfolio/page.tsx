import Header from "@/components/Header"
import KakaoFloating from "@/components/KakaoFloating"

export default function PortfolioPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section className="pt-40 pb-32 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <p className="text-white/50 tracking-[0.3em] text-sm mb-6">
            PORTFOLIO
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-8">
            실제 성과로 증명하는
            <br />
            OMG 마케팅 포트폴리오
          </h1>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-3xl">
            단순 운영이 아닌
            검색 기반 전략과 브랜딩 설계를 통해
            실제 유입과 전환 성과를 만든 프로젝트 사례입니다.
          </p>

        </div>

      </section>

      {/* PORTFOLIO */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="space-y-16">

            {/* PROJECT 1 */}
            <div className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden">

              <div className="grid grid-cols-1 lg:grid-cols-2">

                {/* IMAGE */}
                <div className="bg-black flex items-center justify-center p-8">

                  <img
                    src="/portfolio1.png"
                    alt="병원 마케팅"
                    className="
                      w-full
                      h-[420px]
                      object-contain
                      hover:scale-105
                      transition-all
                      duration-500
                    "
                  />

                </div>

                {/* CONTENT */}
                <div className="p-10 lg:p-14">

                  {/* TAG */}
                  <div className="flex flex-wrap gap-3 mb-8">

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      병원 SEO
                    </span>

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      플레이스 최적화
                    </span>

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      콘텐츠 운영
                    </span>

                  </div>

                  {/* TITLE */}
                  <h2 className="text-4xl font-black leading-tight mb-8">
                    강남 피부과
                    <br />
                    검색 최적화 프로젝트
                  </h2>

                  {/* RESULT */}
                  <div className="grid grid-cols-2 gap-6 mb-10">

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

                      <div className="text-4xl font-black mb-3">
                        +320%
                      </div>

                      <p className="text-white/50 text-sm">
                        검색 유입 증가
                      </p>

                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

                      <div className="text-4xl font-black mb-3">
                        4.1X
                      </div>

                      <p className="text-white/50 text-sm">
                        플레이스 조회수 상승
                      </p>

                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-white/60 leading-relaxed text-base lg:text-lg mb-10">
                    경쟁 강도가 높은 병원 업종에서
                    검색 기반 SEO 전략과 콘텐츠 방향을 재설계해
                    플레이스 노출과 실제 예약 문의 전환율을 높인 프로젝트입니다.
                    <br />
                    <br />
                    단순 광고 운영이 아닌
                    검색 흐름 분석 중심으로 장기적인 유입 구조를 구축했습니다.
                  </p>

                  {/* INFO */}
                  <div className="flex flex-col gap-4 text-white/40 text-sm">

                    <div>
                      프로젝트 기간 · 2024.03 - 2024.06
                    </div>

                    <div>
                      진행 분야 · SEO / 플레이스 / 콘텐츠 마케팅
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* PROJECT 2 */}
            <div className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden">

              <div className="grid grid-cols-1 lg:grid-cols-2">

                {/* CONTENT */}
                <div className="p-10 lg:p-14 order-2 lg:order-1">

                  {/* TAG */}
                  <div className="flex flex-wrap gap-3 mb-8">

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      지역 마케팅
                    </span>

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      플레이스 SEO
                    </span>

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      브랜딩
                    </span>

                  </div>

                  {/* TITLE */}
                  <h2 className="text-4xl font-black leading-tight mb-8">
                    성수동 카페
                    <br />
                    플레이스 브랜딩 프로젝트
                  </h2>

                  {/* RESULT */}
                  <div className="grid grid-cols-2 gap-6 mb-10">

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

                      <div className="text-4xl font-black mb-3">
                        +280%
                      </div>

                      <p className="text-white/50 text-sm">
                        신규 방문 증가
                      </p>

                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

                      <div className="text-4xl font-black mb-3">
                        TOP 3
                      </div>

                      <p className="text-white/50 text-sm">
                        지역 키워드 상위 노출
                      </p>

                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-white/60 leading-relaxed text-base lg:text-lg mb-10">
                    성수동 지역 경쟁 카페 분석을 기반으로
                    플레이스 및 SNS 브랜딩 방향을 재설계했습니다.
                    <br />
                    <br />
                    감성 콘텐츠와 검색 키워드 전략을 결합해
                    신규 고객 유입과 브랜드 인지도를 동시에 강화했습니다.
                  </p>

                  {/* INFO */}
                  <div className="flex flex-col gap-4 text-white/40 text-sm">

                    <div>
                      프로젝트 기간 · 2024.01 - 2024.04
                    </div>

                    <div>
                      진행 분야 · 플레이스 / SNS / 콘텐츠 브랜딩
                    </div>

                  </div>

                </div>

                {/* IMAGE */}
                <div className="bg-black flex items-center justify-center p-8 order-1 lg:order-2">

                  <img
                    src="/portfolio2.png"
                    alt="카페 마케팅"
                    className="
                      w-full
                      h-[420px]
                      object-contain
                      hover:scale-105
                      transition-all
                      duration-500
                    "
                  />

                </div>

              </div>

            </div>

            {/* PROJECT 3 */}
            <div className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden">

              <div className="grid grid-cols-1 lg:grid-cols-2">

                {/* IMAGE */}
                <div className="bg-black flex items-center justify-center p-8">

                  <img
                    src="/portfolio3.png"
                    alt="뷰티 브랜드"
                    className="
                      w-full
                      h-[420px]
                      object-contain
                      hover:scale-105
                      transition-all
                      duration-500
                    "
                  />

                </div>

                {/* CONTENT */}
                <div className="p-10 lg:p-14">

                  {/* TAG */}
                  <div className="flex flex-wrap gap-3 mb-8">

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      SNS 브랜딩
                    </span>

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      콘텐츠 전략
                    </span>

                    <span className="px-4 py-2 rounded-full bg-white/10 text-sm">
                      바이럴 운영
                    </span>

                  </div>

                  {/* TITLE */}
                  <h2 className="text-4xl font-black leading-tight mb-8">
                    프리미엄 뷰티 브랜드
                    <br />
                    SNS 브랜딩 프로젝트
                  </h2>

                  {/* RESULT */}
                  <div className="grid grid-cols-2 gap-6 mb-10">

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

                      <div className="text-4xl font-black mb-3">
                        +210%
                      </div>

                      <p className="text-white/50 text-sm">
                        SNS 반응 증가
                      </p>

                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

                      <div className="text-4xl font-black mb-3">
                        +180%
                      </div>

                      <p className="text-white/50 text-sm">
                        브랜드 검색량 증가
                      </p>

                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-white/60 leading-relaxed text-base lg:text-lg mb-10">
                    브랜드 아이덴티티를 기반으로
                    SNS 콘텐츠 방향성과 전체 브랜딩 전략을 재정비했습니다.
                    <br />
                    <br />
                    고급스러운 비주얼과 감성 중심 콘텐츠 운영을 통해
                    브랜드 인지도와 고객 반응을 강화했습니다.
                  </p>

                  {/* INFO */}
                  <div className="flex flex-col gap-4 text-white/40 text-sm">

                    <div>
                      프로젝트 기간 · 2024.05 - 진행중
                    </div>

                    <div>
                      진행 분야 · SNS / 콘텐츠 브랜딩 / 바이럴
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 border-t border-white/10">

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-8">
            실제 성과 중심 마케팅을
            <br />
            경험해보세요
          </h2>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-12">
            검색 기반 전략과 브랜딩 설계를 통해
            브랜드 성장을 함께 만들어드립니다.
          </p>

          <a
            href="https://open.kakao.com/o/sq9hyEvi"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              px-10
              h-16
              bg-[#FEE500]
              text-black
              font-black
              text-lg
              rounded-full
              hover:scale-105
              hover:shadow-[0_0_40px_rgba(254,229,0,0.35)]
              transition-all
              duration-300
            "
          >

            <span className="text-2xl">
              💬
            </span>

            <span>
              카카오톡 상담하기
            </span>

          </a>

        </div>

      </section>

      {/* FLOATING */}
      <KakaoFloating />

    </main>
  )
}