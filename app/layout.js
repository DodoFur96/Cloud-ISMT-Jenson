import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'ISMT College',
  description: 'ISMT College - cloud migration demo website',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>International School of Management and Technology</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/programmes">Programmes</Link>
            <Link href="/admissions">Admissions</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/cloud">Cloud</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>ISMT College demo site - Unit 28 Cloud Computing - Jenson</footer>
      </body>
    </html>
  );
}
