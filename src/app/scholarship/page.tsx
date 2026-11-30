import Link from 'next/link'
import ScholarshipTracker from '@/components/ScholarshipTracker'
import ScholarshipHero from '@/components/ScholarshipHero'
import ScholarshipConfetti from '@/components/ScholarshipConfetti'

const GOFUNDME_URL =
  'https://www.gofundme.com/f/support-scholarships-and-womens-history-education'

const APPLY_URL = 'https://herscholarship.org'

const INSTAGRAM_URL = 'https://www.instagram.com/her_scholarshipfund/'

export default function ScholarshipPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FFFBF3]">
      <ScholarshipConfetti />
      <div className="relative z-20 bg-[#7A2454] px-4 py-8 text-center text-white md:py-12">
        <p className="font-serif text-4xl font-bold leading-tight md:text-6xl">
          The scholarship fund is open!
        </p>
        <p className="mt-3 font-serif text-2xl font-bold leading-tight md:text-4xl">
          First round applications due January 20th, 2027.
        </p>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="scholarship-float absolute left-[6%] top-24 text-3xl text-[#EB89B5]" style={{ ['--spin' as string]: '-12deg' }}>♥</span>
        <span className="scholarship-float absolute right-[8%] top-40 text-2xl text-[#F4A9C4]" style={{ ['--spin' as string]: '10deg', animationDelay: '0.6s' }}>★</span>
        <span className="scholarship-float absolute left-[12%] top-[46%] text-xl text-[#EB89B5]/70" style={{ animationDelay: '1.1s' }}>♥</span>
        <span className="scholarship-float absolute right-[5%] top-[62%] text-3xl text-[#F8C4D6]" style={{ ['--spin' as string]: '8deg', animationDelay: '0.3s' }}>★</span>
        <span className="scholarship-float absolute left-[4%] bottom-24 text-2xl text-[#EB89B5]" style={{ animationDelay: '0.9s' }}>♥</span>
      </div>
      <ScholarshipHero />

      <main className="relative z-10 max-w-4xl mx-auto px-4 py-10 md:py-16">
        <section className="bg-white rounded-2xl shadow-lg p-6 md:p-10 mb-10">
          <div className="group relative inline-flex flex-col gap-1 pb-4 mb-6">
            <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-[#EB89B5]">
              Introducing
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end gap-1 sm:gap-3">
              <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#EB89B5]">
                HER Education Required
              </h2>
              <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#7A2454]">
                Scholarship Fund
              </h2>
            </div>
          </div>

          <div className="mb-8 rounded-2xl bg-[#FFF6FB] border border-[#EB89B5]/30 px-5 py-6 md:px-8 md:py-7 text-center">
            <p className="font-serif text-3xl md:text-5xl font-bold leading-tight text-[#7A2454]">
              The scholarship fund is open!
            </p>
            <p className="mt-3 text-base md:text-xl font-bold text-[#EB89B5]">
              First round applications due January 20th, 2027.
            </p>
            <p className="mt-2 text-sm md:text-base text-gray-600">
              Open to all high school seniors pursuing higher education.
            </p>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="scholarship-apply mt-6 inline-flex items-center justify-center rounded-full bg-[#EB89B5] text-white font-bold uppercase border-2 border-[#EB89B5] transition-colors duration-300 hover:bg-[#7A2454] hover:border-[#7A2454] md:text-2xl"
            >
              Apply now
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block text-sm font-semibold text-[#EB89B5] underline-offset-2 hover:underline"
            >
              Follow @her_scholarshipfund
            </a>
          </div>

          <div className="space-y-5 text-base md:text-lg text-gray-700 leading-relaxed">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#7A2454]">
              What the scholarship is
            </h3>
            <p>
              The{' '}
              <strong className="text-[#7A2454]">HER Education Required Scholarship</strong> is a{' '}
              <strong className="text-[#7A2454]">$10,000</strong> need- and merit-based scholarship,
              fundraised by and for students. The money comes from months of dedicated fundraising
              and advocacy by students in the HER Network.
            </p>

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#7A2454] pt-2">
              Who can apply
            </h3>
            <p>
              Applications are open to{' '}
              <strong className="text-[#7A2454]">
                all high school seniors pursuing higher education
              </strong>
              . If you are a senior and you are going on to college or another higher-education
              program, you can apply.
            </p>

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#7A2454] pt-2">
              How applications are read
            </h3>
            <p>
              The application process is straightforward, with preference for students with financial
              need. Review looks at academics, class rigor, and GPA, along with your responses to
              short prompts. We also look at your advocacy in school and outside of school.
            </p>
            <p>
              Financial need is blinded from student reviewers and read by an outside, trained
              third-party adult. Names are kept confidential on the application, so a fellow student
              will not be the one reading your answers.
            </p>
          </div>

          <section className="mt-10 rounded-3xl bg-[#FFF6FB] border border-[#EB89B5]/30 px-5 py-7 md:px-8 md:py-9">
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#EB89B5]">
              For your application
            </p>
            <h3 className="mt-2 font-serif text-2xl md:text-3xl font-bold text-[#7A2454]">
              What we recommend
            </h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {['Honesty', 'Creativity', 'Passion'].map((word) => (
                <li
                  key={word}
                  className="scholarship-word rounded-2xl bg-white px-4 py-2 font-serif text-xl md:text-2xl font-bold text-[#EB89B5] shadow-sm"
                  style={{ ['--tilt' as string]: word === 'Creativity' ? '2deg' : '-2deg' }}
                >
                  {word}
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
              <p>
                We are looking for students who show a real understanding of the importance of
                women&apos;s history in the social studies curriculum, as well as an understanding of
                the history. We are also looking for nuanced minds and thinkers who have interesting
                things to say!
              </p>
              <p className="font-serif text-xl md:text-2xl font-bold text-[#7A2454]">
                <span className="scholarship-word inline-block" style={{ ['--tilt' as string]: '-1deg' }}>Make us laugh,</span>{' '}
                <span className="scholarship-word inline-block text-[#EB89B5]" style={{ ['--tilt' as string]: '1.5deg' }}>make us cry,</span>{' '}
                <span className="scholarship-word inline-block" style={{ ['--tilt' as string]: '-2deg' }}>make us angry!</span>
              </p>
              <p>
                Remember, your application is being read by a human. We want the real you!
              </p>
            </div>
          </section>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="scholarship-apply inline-flex items-center justify-center rounded-full bg-[#7A2454] text-white font-bold uppercase border-2 border-[#7A2454] transition-colors duration-300 hover:bg-[#EB89B5] hover:border-[#EB89B5] md:text-2xl"
            >
              Apply now
            </a>
            <a
              href={GOFUNDME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-none bg-[#EB89B5] text-white text-sm md:text-base font-bold tracking-[0.08em] uppercase shadow-md border-2 border-[#EB89B5] transition-all duration-300 hover:bg-[#7A2454] hover:border-[#7A2454]"
            >
              Donate on GoFundMe
            </a>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-none bg-white text-[#EB89B5] text-sm md:text-base font-bold tracking-[0.08em] uppercase border-2 border-[#EB89B5] transition-all duration-300 hover:bg-[#FFD7E9]"
            >
              Start a chapter
            </Link>
          </div>
        </section>

        <ScholarshipTracker showDetailsLink={false} />
      </main>
    </div>
  )
}
