export default function Reviews() {
  return (
    <section className="bg-[#f6f6f6] text-black py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-gray-500 text-sm mb-4">
            결과로 증명합니다
          </p>

          <h2 className="text-5xl lg:text-6xl font-black">
            실제 고객사 후기와 성과
          </h2>

        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">

          {/* LEFT REVIEW */}
          <div className="bg-[#dfe4e8] rounded-[36px] p-8 flex flex-col justify-center gap-6">

            <div className="bg-white rounded-[24px] p-8 shadow-sm">
              <p className="text-[15px] leading-9">
                OMG와 함께한 후 문의가
                <br />
                3배 이상 증가했어요.
              </p>
            </div>

            <div className="bg-white rounded-[24px] p-8 shadow-sm">
              <p className="text-[15px] leading-9">
                관리도 체계적이고 속도도 빨라서
                <br />
                정말 든든합니다 👍
              </p>
            </div>

            <div className="bg-[#ffd600] rounded-[24px] p-8 shadow-sm">
              <p className="text-[15px] leading-9">
                저희 업종 이해하고 글을 써주시니
                <br />
                확실히 결과가 다르네요 🔥
              </p>
            </div>

          </div>

          {/* GRAPH */}
          <div className="bg-white rounded-[36px] border border-black/10 overflow-hidden flex items-center justify-center">

            <img
              src="/graph.png"
              alt="성과 그래프"
              className="w-full h-full object-contain"
            />

          </div>

          {/* RIGHT STATS */}
          <div className="bg-white rounded-[36px] border border-black/10 p-12 flex flex-col justify-center">

            <div className="mb-16">
              <h3 className="text-7xl font-black mb-3">
                1,200+
              </h3>

              <p className="text-gray-500 text-2xl">
                진행 프로젝트 수
              </p>
            </div>

            <div className="mb-16">
              <h3 className="text-7xl font-black mb-3">
                8,600+
              </h3>

              <p className="text-gray-500 text-2xl">
                누적 상위노출 키워드
              </p>
            </div>

            <div>
              <h3 className="text-7xl font-black mb-3">
                92%
              </h3>

              <p className="text-gray-500 text-2xl">
                재계약률
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}