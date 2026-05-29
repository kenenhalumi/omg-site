"use client"

import Link from "next/link"

export default function Header() {
  return (
    <header
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        backdrop-blur-xl
        bg-black/70
        border-b
        border-white/10
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          lg:px-8
          h-20
          flex
          items-center
          justify-between
        "
      >

        {/* LOGO */}
        <Link
          href="/"
          className="
            text-2xl
            lg:text-3xl
            font-black
            tracking-tight
          "
        >
          OMG
        </Link>

        {/* NAV */}
        <nav
          className="
            flex
            items-center
            gap-5
            lg:gap-10
            text-xs
            lg:text-sm
            font-medium
            overflow-x-auto
            whitespace-nowrap
            scrollbar-hide
          "
        >

          <Link
            href="/about"
            className="
              text-white/70
              hover:text-white
              transition-all
              duration-300
            "
          >
            회사소개
          </Link>

          <Link
            href="/process"
            className="
              text-white/70
              hover:text-white
              transition-all
              duration-300
            "
          >
            프로세스
          </Link>

          <Link
            href="/portfolio"
            className="
              text-white/70
              hover:text-white
              transition-all
              duration-300
            "
          >
            포트폴리오
          </Link>

          <Link
            href="/experience"
            className="
              text-white/70
              hover:text-white
              transition-all
              duration-300
            "
          >
            체험단
          </Link>

          <Link
            href="/reviews"
            className="
              text-white/70
              hover:text-white
              transition-all
              duration-300
            "
          >
            후기
          </Link>

        </nav>

        {/* KAKAO BUTTON */}
        <a
          href="http://pf.kakao.com/_KxhDxjX/chat"
          target="_blank"
          rel="noopener noreferrer"
          className="
            hidden
            sm:flex
            items-center
            justify-center
            px-5
            h-11
            rounded-full
            bg-[#FEE500]
            text-black
            text-sm
            font-black
            hover:scale-105
            hover:shadow-[0_0_25px_rgba(254,229,0,0.35)]
            transition-all
            duration-300
          "
        >
          카카오 상담
        </a>

      </div>

    </header>
  )
}