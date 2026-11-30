import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Scholarship Fund — Girls’ Education & College Admissions Support',
  description:
    'The HER Education Required Scholarship is a $10,000 need- and merit-based award, fundraised by and for students. Applications are open to all high school seniors pursuing higher education.',
  keywords: [
    'college admissions',
    'girls education',
    'students',
    'girls',
    'education',
    'leadership',
    'youth',
  ],
  alternates: { canonical: 'https://www.hereducation.org/scholarship' },
  openGraph: {
    title: 'HER Scholarship Fund — Girls’ Education & College Support',
    description:
      'A $10,000 need- and merit-based scholarship, fundraised by and for students. Open to all high school seniors pursuing higher education.',
    url: 'https://www.hereducation.org/scholarship',
  },
}

export default function ScholarshipLayout({ children }: { children: React.ReactNode }) {
  return children
}
