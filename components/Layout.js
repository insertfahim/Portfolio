import Head from 'next/head'
import Link from 'next/link'
import ThemeButton from './ThemeButton'
import { EMAIL, LINKS, SITE } from '../data/site'

export default function Layout({ title, description, path = '', children }) {
  const fullTitle = title ? `${title} | Tasnimul Mohammad Fahim` : 'Tasnimul Mohammad Fahim'
  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`${SITE}${path}`} />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${SITE}${path}`} />
        <meta property="og:image" content={`${SITE}/card.png`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Link href="/" className="home">Fahim</Link>
        <nav aria-label="Main">
          <Link href="/#research">Research</Link>
          <Link href="/#systems">Systems</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/posts">Writing</Link>
          <Link href="/resume">Résumé</Link>
          <ThemeButton />
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="contact" id="contact">
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <p>I am glad to talk about research, distributed systems, or a problem you are stuck on.</p>
        <ul>
          {LINKS.map(([label, href]) => (
            <li key={label}><a href={href}>{label}</a></li>
          ))}
        </ul>
      </footer>
    </>
  )
}
