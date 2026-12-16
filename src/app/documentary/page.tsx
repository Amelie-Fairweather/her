import Link from 'next/link'
import DocumentaryPlayer from '@/components/DocumentaryPlayer'

export default function DocumentaryPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#14060d] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(235,137,181,0.34), rgba(122,36,84,0.12) 42%, transparent 68%)',
        }}
      />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 md:px-8 md:py-12">
        <Link
          href="/"
          className="documentary-rise inline-flex w-fit text-sm font-semibold tracking-wide text-[#FFD7E9] transition-colors hover:text-white"
        >
          ← Back to Home
        </Link>

        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center md:py-16">
          <p className="documentary-rise text-[11px] font-bold uppercase tracking-[0.42em] text-[#FFD7E9] md:text-xs">
            Now playing
          </p>
          <h1 className="documentary-rise mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl">
            Watch this student documentary
          </h1>
          <div className="documentary-rise documentary-rise-late mt-8 w-full max-w-5xl overflow-hidden rounded-[1.6rem] border border-white/20 bg-black shadow-[0_0_90px_rgba(235,137,181,0.38)]">
            <DocumentaryPlayer />
          </div>
          <p className="documentary-rise documentary-rise-late mt-6 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
            From the{' '}
            <a
              href="https://www.instagram.com/lrei.hereducationrequired/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FFD7E9] underline-offset-4 hover:text-white hover:underline"
            >
              @lrei_hereducationrequired
            </a>{' '}
            chapter.
          </p>
        </div>
      </div>
    </div>
  )
}
