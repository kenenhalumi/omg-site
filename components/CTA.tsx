export default function CTA() {
  return (
    <section
      className="py-32"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(0,0,0,0.92), rgba(0,0,0,0.4)), url('/cta.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto px-8">
        <p className="text-gray-300 mb-5">
          100초의 선택이 1년의 결과를 만듭니다
        </p>

        <h2 className="text-6xl font-black leading-tight mb-10">
          지금 바로 상담받고
          <br />
          정확한 진단을 받아보세요.
        </h2>

        <div className="flex gap-5">
          <button className="bg-white text-black px-8 py-5 rounded-2xl font-bold">
            카카오톡으로 문의하기
          </button>

          <button className="border border-white px-8 py-5 rounded-2xl font-bold">
            간단 문의 작성하기
          </button>
        </div>
      </div>
    </section>
  )
}