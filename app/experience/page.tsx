import Header from "@/components/Header"
import KakaoFloating from "@/components/KakaoFloating"

export default function ExperiencePage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section className="pt-40 pb-32 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <p className="text-white/50 tracking-[0.3em] text-sm mb-6">
            EXPERIENCE MARKETING
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-8">
            단순 리뷰가 아닌,
            <br />
            실제 전환을 만드는 체험단 운영
          </h1>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-3xl">
            OMG 체험단은 단순 방문 리뷰 중심이 아닌
            검색 노출과 실제 고객 유입까지 고려한
            전략형 체험단 마케팅을 운영합니다.
          </p>

        </div>

      </section>

      {/* WHY */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              WHY OMG
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              왜 OMG 체험단이
              <br />
              다른가요?
            </h2>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                🔍
              </div>

              <h3 className="text-3xl font-black mb-6">
                검색 최적화 운영
              </h3>

              <p className="text-white/60 leading-relaxed">
                단순 후기 업로드가 아닌
                실제 검색 노출을 고려한 키워드 기반으로 운영합니다.
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                ✍️
              </div>

              <h3 className="text-3xl font-black mb-6">
                고퀄리티 콘텐츠
              </h3>

              <p className="text-white/60 leading-relaxed">
                브랜드 분위기에 맞는
                자연스럽고 신뢰감 있는 콘텐츠를 제작합니다.
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <div className="text-5xl mb-8">
                📈
              </div>

              <h3 className="text-3xl font-black mb-6">
                실제 유입 중심
              </h3>

              <p className="text-white/60 leading-relaxed">
                단순 조회수가 아닌
                실제 문의와 방문 전환 중심으로 운영합니다.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* PROCESS */}
      <section className="py-24 lg:py-32 border-t border-white/10 border-b border-white/10">

        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <div className="mb-20">

            <p className="text-white/40 mb-4">
              PROCESS
            </p>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              OMG 체험단 진행 프로세스
            </h2>

          </div>

          <div className="space-y-10">

            {/* STEP */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 01
              </div>

              <h3 className="text-3xl font-black mb-6">
                업종 분석 및 전략 설계
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                업종 특성과 경쟁 강도를 분석한 뒤
                가장 효율적인 키워드 및 콘텐츠 방향을 설계합니다.
              </p>

            </div>

            {/* STEP */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 02
              </div>

              <h3 className="text-3xl font-black mb-6">
                체험단 섭외 및 매칭
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                브랜드와 잘 어울리는 체험단을 선별하고
                업종에 맞는 방향으로 체험을 진행합니다.
              </p>

            </div>

            {/* STEP */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 03
              </div>

              <h3 className="text-3xl font-black mb-6">
                콘텐츠 제작 및 업로드
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                검색 노출에 최적화된 콘텐츠를 제작하고
                자연스러운 후기 형태로 업로드를 진행합니다.
              </p>

            </div>

            {/* STEP */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-12">

              <div className="text-white/30 text-sm mb-4">
                STEP 04
              </div>

              <h3 className="text-3xl font-black mb-6">
                결과 분석 및 유지 관리
              </h3>

              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                검색 노출 흐름과 유입 데이터를 분석하고
                지속적인 유지 및 개선 작업을 진행합니다.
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
                ✔ 신규 오픈 매장
              </h3>

              <p className="text-white/60 leading-relaxed">
                초기 검색 노출과 브랜드 인지도를 빠르게 확보하고 싶은 브랜드
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ 플레이스 유입이 필요한 브랜드
              </h3>

              <p className="text-white/60 leading-relaxed">
                네이버 플레이스 및 지역 검색 노출을 강화하고 싶은 업종
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ 리뷰 신뢰도가 필요한 브랜드
              </h3>

              <p className="text-white/60 leading-relaxed">
                실제 고객 반응과 후기 기반 신뢰도를 높이고 싶은 브랜드
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">

              <h3 className="text-2xl font-black mb-6">
                ✔ SNS 브랜딩이 필요한 브랜드
              </h3>

              <p className="text-white/60 leading-relaxed">
                감성 콘텐츠와 바이럴 중심 운영이 필요한 브랜드
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 border-t border-white/10">

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-8">
            보여주기식 리뷰가 아닌
            <br />
            실제 결과를 경험해보세요
          </h2>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-12">
            업종 맞춤 전략형 체험단 운영으로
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