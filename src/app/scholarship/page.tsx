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
    <div className="min-h-screen bg-[#FFFBF3]">
      <ScholarshipConfetti />
      <ScholarshipHero />

      <main className="max-w-4xl mx-auto px-4 py-10 md:py-16">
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
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#EB89B5]">
              Now open
            </p>
            <p className="mt-2 font-serif text-xl md:text-2xl font-bold text-[#7A2454]">
              Applications are open
            </p>
            <p className="mt-2 text-sm md:text-base text-gray-600">
              Open to all high school seniors pursuing higher education.
            </p>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center min-h-[48px] px-6 rounded-none bg-[#EB89B5] text-white text-sm md:text-base font-bold tracking-[0.08em] uppercase shadow-md border-2 border-[#EB89B5] transition-all duration-300 hover:bg-[#7A2454] hover:border-[#7A2454]"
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

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-none bg-[#7A2454] text-white text-sm md:text-base font-bold tracking-[0.08em] uppercase shadow-md border-2 border-[#7A2454] transition-all duration-300 hover:bg-[#EB89B5] hover:border-[#EB89B5]"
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
