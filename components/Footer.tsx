export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-20 text-gray-400">
      
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-4 gap-16">

        <div>
          <h2 className="text-4xl font-black text-white mb-4">
            OMG
          </h2>

          <p>
            Online Marketing Group
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold mb-5">
            회사
          </h3>

          <ul className="space-y-3">
            <li>회사소개</li>
            <li>오시는 길</li>
            <li>채용</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-5">
            서비스
          </h3>

          <ul className="space-y-3">
            <li>블로그 마케팅</li>
            <li>SEO 최적화</li>
            <li>SNS 마케팅</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-5">
            연락처
          </h3>

          <ul className="space-y-3">
            <li>010-7655-7355</li>
            <li>kenenhalumi@gmail.com</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-white/10 text-sm text-gray-500">
        © 2025 OMG. All Rights Reserved.
      </div>

    </footer>
  )
}