export default function PremiumStats() {
  return (
    <div className="bg-[#0b0b0b] border border-white/10 rounded-[32px] p-5">

      <div className="grid grid-cols-2 gap-4">

        <div className="bg-black rounded-[20px] px-5 py-5 w-[170px]">
          <h3 className="text-4xl font-black">
            1,200+
          </h3>

          <p className="text-gray-400 text-sm">
            진행 프로젝트
          </p>
        </div>

        <div className="bg-black rounded-[20px] px-5 py-5 w-[170px]">
          <h3 className="text-4xl font-black">
            92%
          </h3>

          <p className="text-gray-400 text-sm">
            고객 재계약률
          </p>
        </div>

        <div className="bg-black rounded-[20px] px-5 py-5 w-[170px]">
          <h3 className="text-4xl font-black">
            8,600+
          </h3>

          <p className="text-gray-400 text-sm">
            누적 키워드
          </p>
        </div>

        <div className="bg-black rounded-[20px] px-5 py-5 w-[170px]">
          <h3 className="text-4xl font-black">
            24/7
          </h3>

          <p className="text-gray-400 text-sm">
            실시간 모니터링
          </p>
        </div>

      </div>

    </div>
  )
}