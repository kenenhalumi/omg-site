import Header from "@/components/Header"
import KakaoFloating from "@/components/KakaoFloating"

export default function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section className="pt-40 pb-32 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <p className="text-white/50 tracking-[0.3em] text-sm mb-6">
            ABOUT OMG
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-8">
            결과로 증명하는
            <br />
            전략형 마케팅 그룹
          </h1>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-3xl">
            OMG는 단순 광고 대행사가 아닙니다.
            검색 기반 데이터 분석과 브랜드 전략을 중심으로
            실제 유입과 전환을 만드는 마케팅 그룹입니다.
          </p>

        </div>

      </section>

      {/* INTRO */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>

              <p className="text-white/40 mb-4">
                WHO WE ARE
              </p>

              <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-10">
                브랜드의 성장을
                <br />
                전략적으로 설계합니다
              </h2>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg mb-8">
                OMG는 검색 노출, 콘텐츠 운영, 플레이스 SEO,
                체험단, SNS 브랜딩까지
                브랜드 성장에 필요한 전체 흐름을 설계합니다.
              </p>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                단순히 콘텐츠를 업로드하는 방식이 아닌
                실제 고객이 어떻게 검색하고,
                어떤 흐름으로 전환되는지를 분석해
                장기적인 성과를 만드는 것을 목표로 합니다.
              </p>

            </div>

            {/* RIGHT */}
            <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 lg:p-14">

              <div className="space-y-10">

                <div>
                  <div className="text-5xl font-black mb-4">
                    320%
                  </div>

                  <p className="text-white/60">
                    검색 노출 증가 사례
                  </p>
                </div>

                <div>
                  <div className="text-5xl font-black mb-4">
                    4X
                  </div>

                  <p className="text-white/60">
                    플레이스 조회수 상승
                  </p>
                </div>

                <div>
                  <div className="text-5xl font-black mb-4">
                    SEO
                  </div>

                  <p className="text-white/60">
                    검색 기반 전략 운영
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CORE VALUE */}
      <section className="py-24 lg:py-32 border-t border-white/10 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              CORE VALUE
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              OMG가 중요하게 생각하는 가치
            </h2>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* VALUE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                📊
              </div>

              <h3 className="text-3xl font-black mb-6">
                데이터 기반 운영
              </h3>

              <p className="text-white/60 leading-relaxed">
                감각적인 콘텐츠만으로는
                지속적인 성과를 만들 수 없습니다.
                검색 데이터와 고객 행동 분석을 기반으로 운영합니다.
              </p>

            </div>

            {/* VALUE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                🔍
              </div>

              <h3 className="text-3xl font-black mb-6">
                검색 최적화 중심
              </h3>

              <p className="text-white/60 leading-relaxed">
                단순 노출이 아닌
                실제 검색 유입과 전환 가능성을 고려한
                SEO 중심 전략을 설계합니다.
              </p>

            </div>

            {/* VALUE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                🚀
              </div>

              <h3 className="text-3xl font-black mb-6">
                장기적인 브랜드 성장
              </h3>

              <p className="text-white/60 leading-relaxed">
                단기 광고 효과가 아닌
                브랜드 자체의 경쟁력을 높이는 방향으로
                운영 전략을 구축합니다.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* SERVICE */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              OUR SERVICE
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              OMG의 주요 서비스
            </h2>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* SERVICE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-3xl font-black mb-6">
                플레이스 SEO 운영
              </h3>

              <p className="text-white/60 leading-relaxed">
                지역 검색 기반 최적화를 통해
                플레이스 노출과 실제 방문 전환을 강화합니다.
              </p>

            </div>

            {/* SERVICE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-3xl font-black mb-6">
                블로그 콘텐츠 마케팅
              </h3>

              <p className="text-white/60 leading-relaxed">
                검색 흐름과 키워드를 고려한 콘텐츠 전략으로
                장기적인 검색 유입을 만듭니다.
              </p>

            </div>

            {/* SERVICE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-3xl font-black mb-6">
                체험단 및 바이럴 운영
              </h3>

              <p className="text-white/60 leading-relaxed">
                브랜드 분위기에 맞는 체험단 운영으로
                신뢰도와 바이럴 효과를 동시에 확보합니다.
              </p>

            </div>

            {/* SERVICE */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-3xl font-black mb-6">
                SNS 브랜딩 전략
              </h3>

              <p className="text-white/60 leading-relaxed">
                브랜드 아이덴티티를 기반으로
                SNS 콘텐츠 방향성과 브랜딩을 설계합니다.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 border-t border-white/10">

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-8">
            브랜드 성장의 방향을
            <br />
            함께 설계해보세요
          </h2>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-12">
            검색 기반 전략 마케팅으로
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