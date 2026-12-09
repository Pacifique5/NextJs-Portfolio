import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Mugisha Pacifique | Full-Stack Software Engineer',
  description: 'Portfolio of Mugisha Pacifique, a full-stack software engineer and cybersecurity graduate in Kigali. Software Engineer at eFiche, building systems with Next.js, TypeScript, and Python.',
  keywords: 'Mugisha Pacifique, Full-Stack Software Engineer, eFiche, Next.js, TypeScript, Python, Cybersecurity, Kigali, Rwanda',
  authors: [{ name: 'Mugisha Pacifique' }],
  icons: {
    icon: '/briefcase.svg',
    shortcut: '/briefcase.svg',
    apple: '/briefcase.svg',
  },
  openGraph: {
    title: 'Mugisha Pacifique | Full-Stack Software Engineer',
    description: 'Software Engineer at eFiche. Full-stack systems in Next.js, TypeScript, and Python, based in Kigali, Rwanda.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const savedMode = localStorage.getItem('darkMode');
                if (savedMode === null || savedMode === 'true') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}