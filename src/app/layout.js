/* src/app/layout.js
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'DubMaster - Video Dubbing App',
  description: 'Transform your English videos into Indian regional languages',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}*/
// src/app/layout.js
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'DubMaster - Video Dubbing App',
  description: 'Transform your English videos into Indian regional languages',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 min-h-screen`}>
        <main className="min-h-screen w-full flex flex-col">{children}</main>
      </body>
    </html>
  );
}
