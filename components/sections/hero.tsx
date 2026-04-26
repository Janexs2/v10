"use client"

import { CONFIG } from "@/lib/config"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-[#0D3A7A] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle radial gradient */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#1B5FBF]/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0A2D5C]/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
      </div>

      {/* Main content container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between min-h-screen py-12 lg:py-0">
          
          {/* Left column - Text content */}
          <div className="flex-1 flex flex-col justify-center pt-8 lg:pt-0 lg:pr-12 xl:pr-20 order-2 lg:order-1">
            {/* Badge - Vagas abertas */}
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A33B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C9A33B]" />
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#C9A33B] border border-[#C9A33B]/40 px-3 py-1.5 rounded-full">
                Vagas Abertas
              </span>
            </div>

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C9A33B]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#C9A33B]">
                Especialista em TEA &amp; TDAH
              </span>
            </div>

            {/* Main title */}
            <h1 className="mb-6">
              <span className="block font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[0.95] tracking-tight">
                Autismo
              </span>
              <span className="block font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#C9A33B] leading-[0.95] tracking-tight mt-1">
                &amp; Nutrição
              </span>
              <span className="block text-base sm:text-lg lg:text-xl text-white/50 font-light tracking-wide mt-4">
                Da Teoria à Prática
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-white/75 leading-relaxed mb-8 max-w-md lg:max-w-lg">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar
              e suplementação individualizada para famílias atípicas.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#C9A33B] hover:bg-[#b8922e] text-white px-8 py-4 rounded-full font-bold text-xs sm:text-sm tracking-[0.12em] uppercase transition-all duration-300 shadow-lg shadow-[#C9A33B]/30 hover:shadow-xl hover:shadow-[#C9A33B]/40 hover:-translate-y-0.5"
              >
                Agendar Consulta
              </a>
              <a
                href="#sobre"
                className="inline-flex items-center justify-center bg-transparent hover:bg-white/5 text-white/80 hover:text-[#C9A33B] px-8 py-4 rounded-full font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase border border-white/25 hover:border-[#C9A33B]/50 transition-all duration-300"
              >
                Saiba mais
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#C9A33B]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs sm:text-sm text-white/60">Atendimento Online</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#C9A33B]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs sm:text-sm text-white/60">Todo Brasil</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#C9A33B]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs sm:text-sm text-white/60">{CONFIG.crn}</span>
              </div>
            </div>
          </div>

          {/* Right column - Image */}
          <div className="flex-1 flex items-center justify-center lg:justify-end order-1 lg:order-2 mb-8 lg:mb-0">
            <div className="relative">
              {/* Decorative ring behind image */}
              <div className="absolute inset-0 -m-4 lg:-m-6 border-2 border-[#C9A33B]/20 rounded-[2rem] lg:rounded-[3rem] rotate-3" />
              <div className="absolute inset-0 -m-8 lg:-m-12 border border-white/10 rounded-[2.5rem] lg:rounded-[4rem] -rotate-2" />
              
              {/* Main image container */}
              <div className="relative w-[280px] sm:w-[320px] lg:w-[420px] xl:w-[480px]">
                {/* Glow effect behind image */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#C9A33B]/20 via-transparent to-[#1B5FBF]/20 rounded-[2rem] blur-2xl" />
                
                {/* Image wrapper with organic shape */}
                <div className="relative overflow-hidden rounded-[1.5rem] lg:rounded-[2rem] border-4 border-white/90 shadow-2xl shadow-black/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CONFIG.fotoHero}
                    alt={`${CONFIG.nome} — Nutricionista especialista em TEA e TDAH`}
                    className="w-full aspect-[3/4] object-cover object-top"
                  />
                  
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3A7A]/40 via-transparent to-transparent" />
                </div>

                {/* Floating accent card */}
                <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-8 bg-white rounded-xl lg:rounded-2xl p-3 lg:p-4 shadow-xl shadow-black/20">
                  <div className="flex items-center gap-2 lg:gap-3">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#C9A33B]/10 flex items-center justify-center">
                      <svg className="w-5 h-5 lg:w-6 lg:h-6 text-[#C9A33B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] lg:text-xs text-gray-500 font-medium uppercase tracking-wide">Famílias</p>
                      <p className="text-sm lg:text-base font-bold text-[#0D3A7A]">Atendidas</p>
                    </div>
                  </div>
                </div>

                {/* Floating badge - top right */}
                <div className="absolute -top-2 -right-2 lg:-top-4 lg:-right-4 bg-[#C9A33B] text-white rounded-full px-3 py-1.5 lg:px-4 lg:py-2 shadow-lg shadow-[#C9A33B]/30">
                  <span className="text-[10px] lg:text-xs font-bold tracking-wide uppercase">Especialista</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave/curve transition */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path 
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
