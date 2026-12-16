'use client'

import { useEffect, useState } from 'react'

const SIERRA_URL = 'https://sierra.hackclub.com/?ref=HER'

export default function ScholarshipOpportunityPopup() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 420) setVisible(true)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (dismissed || !visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] flex justify-center px-4 pb-4 md:justify-end md:px-8 md:pb-8">
      <aside
        role="dialog"
        aria-label="More scholarship opportunities"
        className="scholarship-pop relative w-full max-w-md rounded-3xl border border-[#EB89B5]/40 bg-white px-6 py-6 shadow-[0_24px_60px_-20px_rgba(122,36,84,0.45)]"
      >
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="absolute right-6 top-4 text-sm font-bold text-[#EB89B5] hover:text-[#7A2454]"
          aria-label="Close"
        >
          ✕
        </button>
        <p className="pr-6 font-serif text-2xl font-bold leading-tight text-[#7A2454]">
          Want to learn about more scholarship opportunities?
        </p>
        <p className="mt-3 text-base leading-relaxed text-gray-700">
          Gain <strong className="text-[#7A2454]">national college recognition</strong> at{' '}
          <strong className="text-[#7A2454]">MIT</strong>, the{' '}
          <strong className="text-[#7A2454]">Congressional App Challenge</strong>,{' '}
          <strong className="text-[#7A2454]">Girls Who Code</strong>, and more.{' '}
          <strong className="text-[#7A2454]">Earn $400+</strong>, and gain free coding mentorship.
          It&apos;s open to <strong className="text-[#7A2454]">everyone</strong> — all grades, all
          locations, everything. Then click the link and RSVP to{' '}
          <strong className="text-[#7A2454]">claim your spot before the program fills</strong>.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={SIERRA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-[#EB89B5] px-5 text-sm font-bold uppercase tracking-[0.1em] text-white hover:bg-[#7A2454]"
          >
            RSVP
          </a>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[#EB89B5] px-5 text-sm font-bold uppercase tracking-[0.1em] text-[#7A2454]"
          >
            Not now
          </button>
        </div>
      </aside>
    </div>
  )
}
