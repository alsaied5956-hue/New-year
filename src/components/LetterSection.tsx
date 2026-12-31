export function LetterSection() {
  return (
    <section
      id="letter"
      className="reveal-stagger relative mx-auto w-full max-w-[700px] px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
      style={{'--r-delay': '0.1s'} as React.CSSProperties}
      aria-labelledby="letter-heading"
    >
      {/* Subtle chapter date lockup */}
      <div className="mb-6 flex items-center justify-center gap-3 text-sm text-[#e8cb7e]/85">
        <span className="h-px w-10 bg-gradient-to-l from-[#dfb65c]/60 to-transparent" />
        <span dir="ltr" className="tracking-[0.18em] whitespace-nowrap">
          1 . January . 2027
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-[#dfb65c]/60 to-transparent" />
      </div>

      {/* Warm heirloom parchment stationery card */}
      <article className="parchment-sheet relative overflow-hidden rounded-2xl px-6 py-10 text-[#2c1e16] sm:rounded-3xl sm:px-14 sm:py-14">
        {/* Inner fine double gold hairline frame */}
        <div
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#b89242]/35 sm:inset-4 sm:rounded-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-[18px] rounded-[10px] border border-[#b89242]/18 sm:inset-[22px] sm:rounded-[14px]"
          aria-hidden="true"
        />

        {/* Delicate corner floral flourishes */}
        <svg
          className="pointer-events-none absolute right-6 top-6 h-8 w-8 text-[#b89242]/45 sm:right-8 sm:top-8 sm:h-10 sm:w-10"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path d="M38 2H18C10 2 6 8 6 14M38 2V22C38 30 32 34 26 34" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="32" cy="8" r="2" fill="currentColor" />
        </svg>
        <svg
          className="pointer-events-none absolute bottom-6 left-6 h-8 w-8 rotate-180 text-[#b89242]/45 sm:bottom-8 sm:left-8 sm:h-10 sm:w-10"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path d="M38 2H18C10 2 6 8 6 14M38 2V22C38 30 32 34 26 34" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="32" cy="8" r="2" fill="currentColor" />
        </svg>

        <div className="relative z-10">
          {/* Small top ornament */}
          <div className="mb-5 flex items-center justify-center gap-3 text-[#9b223d]/80" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-l from-[#b89242]/60 to-transparent" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="h-px w-12 bg-gradient-to-r from-[#b89242]/60 to-transparent" />
          </div>

          {/* Salutation */}
          <h2
            id="letter-heading"
            className="mb-8 text-center text-[clamp(2rem,7vw,3rem)] leading-[1.4] text-[#6d192d]"
            style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
          >
            إلى سلمى، حبيبتي
          </h2>

          {/* Warm Egyptian Arabic prose tailored to 2 months together + fiancée promise */}
          <div className="space-y-5 text-[1.18rem] leading-[2.05] text-[#2f2017] sm:text-[1.28rem] sm:leading-[2.12]">
            <p>
              يا أم رحيم، إحنا لسه بقالنا شهرين بس مع بعض، بس والله حاسس إني أعرفك من
              سنين. دي أول راس سنة تعدي علينا وإحنا سوا، ومكنتش عايز ٢٠٢٧ تبدأ قبل ما
              أقولك إن دخولك حياتي في الشهرين دول هو أحلى حاجة حصلتلي.
            </p>
            <p>
              صوتك، ضحكتك اللي بتنسّيني تعب اليوم كله، وقلبك الطيب، خلتني أحس إني
              مرتاح ومطمئن وأنا معاكي كأني لاقي بيتي الحقيقي. كل يوم بيعدي وإحنا سوا
              بيثبتلي أكتر إنك الشخص اللي نفسي أكمل معاه عمري كله.
            </p>
            <p>
              ووعد مني ليكي يا سلمى، قدام ربنا وقدامك، إن السنة الجاية دي تكوني
              خطيبتي إن شاء الله، وأنا هحارب على قد ما أقدر وهسعى بكل طاقتي عشان
              تبقي من نصيبي، وعشان نبني بيتنا وحلمنا سوا، ويجي اليوم اللي تبقي فيه
              أحلى أم لرحيم زي ما دايمًا بحلم.
            </p>
            <p className="font-bold text-[#6d192d]">
              كل سنة وإنتي أحلى صدفة، وأغلى نعمة، وخطيبتي وحبيبتي الجاية إن شاء الله.
            </p>
          </div>

          {/* Signature */}
          <div className="mt-10 flex flex-col items-end border-t border-[#b89242]/30 pt-6">
            <span className="text-base text-[#664b39]">بحبك من قلبي..</span>
            <span
              className="mt-1 text-[clamp(2rem,6vw,2.65rem)] leading-[1.2] text-[#6d192d]"
              style={{fontFamily: 'var(--font-display)'}}
            >
              السيد
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}
