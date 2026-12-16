import Link from 'next/link'
import DocumentaryPlayer from '@/components/DocumentaryPlayer'

export default function DocumentaryPage() {
  return (
    <div className="min-h-screen bg-[#FFFBF3]">
      <header className="bg-[#7A2454] text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-block mb-4 text-pink-100 hover:text-white transition-colors">
            ← Back to Home
          </Link>
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD7E9] mb-2">
            Her Education Required
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight">
            Watch this student documentary
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-14">
        <div className="overflow-hidden rounded-2xl bg-black shadow-[0_24px_60px_-28px_rgba(122,36,84,0.55)]">
          <DocumentaryPlayer />
        </div>
      </main>
    </div>
  )
}
