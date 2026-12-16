import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Watch this student documentary',
  description:
    'Watch a student documentary from Her Education Required about women’s history and the students leading the movement.',
  alternates: { canonical: 'https://www.hereducation.org/documentary' },
  openGraph: {
    title: 'Watch this student documentary',
    description:
      'A student documentary from Her Education Required.',
    url: 'https://www.hereducation.org/documentary',
  },
}

export default function DocumentaryLayout({ children }: { children: React.ReactNode }) {
  return children
}
