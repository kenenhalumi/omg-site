export default function Process() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-center text-5xl font-black mb-20">
          OMG의 마케팅 진행 프로세스
        </h2>

        <div className="grid lg:grid-cols-6 gap-10">

          {[
            "분석 및 진단",
            "전략 수립",
            "콘텐츠 제작",
            "배포 및 운영",
            "성과 분석",
            "성장 확대",
          ].map((item, index) => (
            <div
              key={index}
              className="text-center"
            >
              <div className="w-24 h-24 mx-auto rounded-full border border-white/20 flex items-center justify-center text-2xl font-black mb-6">
                0{index + 1}
              </div>

              <h3 className="font-bold text-lg">
                {item}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}