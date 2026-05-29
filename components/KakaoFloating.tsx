export default function KakaoFloating() {
  return (
    <a
      href="http://pf.kakao.com/_KxhDxjX/chat"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        items-center
        gap-3
        px-6
        h-16
        rounded-full
        bg-[#FEE500]
        text-black
        font-black
        shadow-2xl
        hover:scale-105
        hover:shadow-[0_0_40px_rgba(254,229,0,0.35)]
        transition-all
        duration-300
      "
    >

      {/* ICON */}
      <div className="text-2xl">
        💬
      </div>

      {/* TEXT */}
      <div className="flex flex-col leading-tight">

        <span className="text-xs font-semibold">
          카카오톡 상담
        </span>

        <span className="text-sm">
          바로 문의하기
        </span>

      </div>

    </a>
  )
}