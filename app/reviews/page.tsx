import Header from "@/components/Header"
import KakaoFloating from "@/components/KakaoFloating"

export default function ReviewsPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section className="pt-40 pb-32 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <p className="text-white/50 tracking-[0.3em] text-sm mb-6">
            REVIEWS
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-8">
            실제 고객들이 경험한
            <br />
            OMG 마케팅 후기
          </h1>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-3xl">
            다양한 업종의 고객들이 직접 경험한
            실제 운영 후기와 성과 사례입니다.
          </p>

        </div>

      </section>

      {/* REVIEW LIST */}
      <section className="py-24 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* REVIEW 1 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                병원 플레이스 문의가
                <br />
                눈에 띄게 증가했습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                기존에는 블로그를 꾸준히 운영해도 문의 변화가 거의 없었는데,
                OMG에서 플레이스 SEO와 체험단 운영 방향을 다시 잡아준 이후
                실제 예약 문의 수가 크게 늘었습니다.
                <br />
                <br />
                검색 노출이 안정적으로 올라가면서 신규 고객 유입도
                훨씬 많아졌습니다.
              </p>

              <div className="text-white/40 text-sm">
                강남 피부과 원장
              </div>
            </div>

            {/* REVIEW 2 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                플레이스 조회수와
                <br />
                신규 방문이 증가했습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                지역 키워드 중심으로 방향을 수정한 뒤
                플레이스 조회수와 저장 수치가 빠르게 증가했습니다.
                <br />
                <br />
                실제 신규 방문 고객 비율도 이전보다 높아졌고
                재방문율까지 좋아졌습니다.
              </p>

              <div className="text-white/40 text-sm">
                성수동 카페 대표
              </div>
            </div>

            {/* REVIEW 3 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                브랜드 분위기가
                <br />
                훨씬 고급스러워졌어요
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                기존에는 단순 광고 느낌이 강했는데,
                지금은 브랜드 자체의 분위기와 콘텐츠 퀄리티가
                훨씬 정리된 느낌입니다.
                <br />
                <br />
                고객 반응도 훨씬 좋아졌고
                브랜드 신뢰도가 높아진 게 체감됩니다.
              </p>

              <div className="text-white/40 text-sm">
                뷰티 브랜드 대표
              </div>
            </div>

            {/* REVIEW 4 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                경쟁 업종에서도
                <br />
                상위 노출이 가능했습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                경쟁 업체가 많은 업종이라 기대를 크게 안 했는데,
                검색 흐름 분석과 키워드 전략을 통해
                실제 상위 노출이 가능해졌습니다.
                <br />
                <br />
                문의량도 꾸준히 유지되고 있습니다.
              </p>

              <div className="text-white/40 text-sm">
                지역 서비스 업체 대표
              </div>
            </div>

            {/* REVIEW 5 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                단순 광고가 아니라
                <br />
                전략 자체가 달랐습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                이전 업체들은 단순 업로드 위주였다면,
                OMG는 업종 분석과 검색 흐름 자체를
                자세히 설명해주면서 진행해줬습니다.
                <br />
                <br />
                왜 이런 방향으로 운영하는지 이해가 되니까
                신뢰감이 훨씬 높았습니다.
              </p>

              <div className="text-white/40 text-sm">
                병원 마케팅 담당자
              </div>
            </div>

            {/* REVIEW 6 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                체험단 퀄리티 차이가
                <br />
                확실히 느껴졌어요
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                기존 체험단은 광고 느낌이 강했는데,
                OMG는 브랜드 분위기를 고려해서
                훨씬 자연스럽고 퀄리티 있게 진행해줬습니다.
                <br />
                <br />
                리뷰 반응과 저장 수도 많이 증가했습니다.
              </p>

              <div className="text-white/40 text-sm">
                프랜차이즈 브랜드 대표
              </div>
            </div>

            {/* REVIEW 7 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                광고 느낌이 아니라
                <br />
                브랜드가 살아난 느낌입니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                브랜드 방향성과 콘텐츠 분위기를 다시 잡아주면서
                전체적인 이미지가 훨씬 프리미엄하게 바뀌었습니다.
                <br />
                <br />
                실제 고객 반응도 더 좋아졌고
                상담 전환율도 높아졌습니다.
              </p>

              <div className="text-white/40 text-sm">
                프리미엄 에스테틱 대표
              </div>
            </div>

            {/* REVIEW 8 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                검색 유입이 꾸준히
                <br />
                유지되는 게 가장 만족스럽습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                광고를 끄면 유입이 끊기던 기존 방식과 달리,
                검색 기반 구조를 만들어줘서
                꾸준한 문의 흐름이 유지되고 있습니다.
              </p>

              <div className="text-white/40 text-sm">
                지역 서비스 업체 대표
              </div>
            </div>

            {/* REVIEW 9 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                경쟁 업체보다
                <br />
                훨씬 전문적으로 보입니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                블로그와 SNS 분위기를 전체적으로 정리하면서
                브랜드 이미지 자체가 훨씬 고급스럽게 바뀌었습니다.
                <br />
                <br />
                실제 상담 고객들도 브랜드 신뢰도가 높아졌다고 이야기합니다.
              </p>

              <div className="text-white/40 text-sm">
                청담 뷰티 브랜드 대표
              </div>
            </div>

            {/* REVIEW 10 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                플레이스 노출이
                <br />
                실제 방문으로 이어졌습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                조회수만 높고 전환이 안 되던 기존 운영과 달리,
                실제 예약과 방문까지 연결되는 흐름이 만들어졌습니다.
                <br />
                <br />
                지역 키워드 노출 효과가 특히 좋았습니다.
              </p>

              <div className="text-white/40 text-sm">
                강남 레스토랑 대표
              </div>
            </div>

            {/* REVIEW 11 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                방향 자체를
                <br />
                제대로 이해하게 됐습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                단순 대행이 아니라
                브랜드를 어떻게 성장시켜야 하는지
                방향 자체를 이해할 수 있었습니다.
                <br />
                <br />
                장기적으로 운영하기에 가장 만족도가 높았습니다.
              </p>

              <div className="text-white/40 text-sm">
                스타트업 브랜드 대표
              </div>
            </div>

            {/* REVIEW 12 */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
              <div className="text-5xl mb-8">⭐⭐⭐⭐⭐</div>

              <h2 className="text-3xl font-black mb-6 leading-snug">
                콘텐츠 퀄리티 자체가
                <br />
                확실히 달라졌습니다
              </h2>

              <p className="text-white/60 leading-relaxed mb-8 text-base lg:text-lg">
                이전에는 흔한 광고 콘텐츠 느낌이었다면,
                지금은 브랜드 감성과 분위기가 훨씬 잘 살아납니다.
                <br />
                <br />
                SNS 저장 수치와 반응도 눈에 띄게 좋아졌습니다.
              </p>

              <div className="text-white/40 text-sm">
                라이프스타일 브랜드 대표
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 border-t border-white/10">

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-8">
            실제 성과 중심의 마케팅을
            <br />
            경험해보세요
          </h2>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-12">
            업종 맞춤 전략으로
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
            <span className="text-2xl">💬</span>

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