import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Shraddha Ugale | Backend Developer',
  description: 'Shraddha Ugale — Backend Developer | Python & FastAPI Developer. Building scalable APIs and modern web applications.',
  keywords: 'Backend Developer, Python, FastAPI, PostgreSQL, REST APIs, Shraddha Ugale'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
