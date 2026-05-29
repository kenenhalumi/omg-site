import Header from "@/components/Header"
import KakaoFloating from "@/components/KakaoFloating"

export default function ProcessPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section className="pt-40 pb-32 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <p className="text-white/50 tracking-[0.3em] text-sm mb-6">
            PROCESS
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-8">
            단순 운영이 아닌,
            <br />
            전략 중심으로 진행합니다
          </h1>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-3xl">
            OMG는 단순 업로드 중심의 운영이 아닌
            업종 분석부터 콘텐츠 설계,
            검색 최적화와 성과 개선까지
            전체 흐름을 전략적으로 관리합니다.
          </p>

        </div>

      </section>

      {/* WHY PROCESS */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              WHY PROCESS
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              왜 프로세스가
              <br />
              중요한가요?
            </h2>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                📊
              </div>

              <h3 className="text-3xl font-black mb-6">
                업종별 전략 차이
              </h3>

              <p className="text-white/60 leading-relaxed">
                병원, 음식점, 뷰티 브랜드 등
                업종마다 검색 흐름과 고객 행동은 모두 다릅니다.
                OMG는 업종 특성에 맞춰 전략을 설계합니다.
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                🔍
              </div>

              <h3 className="text-3xl font-black mb-6">
                검색 최적화 중심
              </h3>

              <p className="text-white/60 leading-relaxed">
                단순 콘텐츠 업로드가 아닌
                실제 검색 노출과 유입 흐름을 고려해
                SEO 중심으로 운영합니다.
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                📈
              </div>

              <h3 className="text-3xl font-black mb-6">
                성과 분석 및 개선
              </h3>

              <p className="text-white/60 leading-relaxed">
                단기성 운영으로 끝나는 것이 아니라
                데이터를 기반으로 지속적인 성과 개선을 진행합니다.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* PROCESS FLOW */}
      <section className="py-24 lg:py-32 border-t border-white/10 border-b border-white/10">

        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              PROCESS FLOW
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              OMG 마케팅 진행 프로세스
            </h2>

          </div>

          <div className="space-y-10">

            {/* STEP 1 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 01
              </div>

              <h3 className="text-3xl lg:text-4xl font-black mb-6">
                업종 및 경쟁 분석
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                현재 시장 흐름과 경쟁 업체 운영 방식을 분석하고
                검색 데이터를 기반으로 핵심 키워드를 도출합니다.
                <br />
                <br />
                단순 조회수가 아닌
                실제 전환 가능성이 높은 키워드를 중심으로
                전략 방향을 설계합니다.
              </p>

            </div>

            {/* STEP 2 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 02
              </div>

              <h3 className="text-3xl lg:text-4xl font-black mb-6">
                브랜드 방향성 설계
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                브랜드 이미지와 타겟 고객층을 분석한 뒤
                콘텐츠 방향성과 운영 전략을 설계합니다.
                <br />
                <br />
                업종 특성에 맞는 분위기와 톤앤매너를 정리해
                브랜드의 일관성을 강화합니다.
              </p>

            </div>

            {/* STEP 3 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 03
              </div>

              <h3 className="text-3xl lg:text-4xl font-black mb-6">
                콘텐츠 제작 및 운영
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                검색 최적화 기반 콘텐츠를 제작하고
                블로그, 플레이스, SNS 등 다양한 채널 운영을 진행합니다.
                <br />
                <br />
                단순 광고성 콘텐츠가 아닌
                실제 고객 반응을 이끌어낼 수 있는 방향으로 운영합니다.
              </p>

            </div>

            {/* STEP 4 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 04
              </div>

              <h3 className="text-3xl lg:text-4xl font-black mb-6">
                체험단 및 바이럴 운영
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                브랜드와 잘 어울리는 체험단을 매칭하고
                자연스러운 후기 중심의 바이럴 콘텐츠를 운영합니다.
                <br />
                <br />
                단순 방문 리뷰가 아닌
                검색 노출과 브랜드 신뢰도까지 고려해 진행합니다.
              </p>

            </div>

            {/* STEP 5 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 05
              </div>

              <h3 className="text-3xl lg:text-4xl font-black mb-6">
                성과 분석 및 개선
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                유입 데이터와 검색 흐름을 분석해
                지속적인 성과 개선 작업을 진행합니다.
                <br />
                <br />
                단기 노출이 아닌
                장기적인 브랜드 성장 구조를 만드는 것을 목표로 합니다.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* BENEFIT */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              BENEFIT
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              이런 브랜드에 추천합니다
            </h2>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ 신규 브랜드 및 매장
              </h3>

              <p className="text-white/60 leading-relaxed">
                초기 검색 노출과 브랜드 인지도를 빠르게 확보하고 싶은 브랜드
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ 플레이스 유입이 필요한 업종
              </h3>

              <p className="text-white/60 leading-relaxed">
                네이버 플레이스 및 지역 검색 상위 노출이 필요한 브랜드
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ 검색 기반 마케팅이 필요한 브랜드
              </h3>

              <p className="text-white/60 leading-relaxed">
                단순 광고보다 검색 유입 중심 운영이 필요한 업종
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ 장기적인 브랜드 성장이 필요한 업체
              </h3>

              <p className="text-white/60 leading-relaxed">
                단기 노출이 아닌 장기적인 브랜드 운영이 필요한 기업
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 border-t border-white/10">

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-8">
            전략 중심 마케팅의 차이를
            <br />
            직접 경험해보세요
          </h2>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-12">
            업종 맞춤 전략과 검색 기반 운영으로
            실제 성과를 만들어드립니다.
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