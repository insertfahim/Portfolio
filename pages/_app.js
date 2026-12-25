import { STIX_Two_Text } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import '../styles/site.css'

const stix = STIX_Two_Text({ subsets: ['latin'], style: ['normal', 'italic'], display: 'swap' })

export default function App({ Component, pageProps }) {
  return (
    <div className={`${stix.className} page`}>
      <Component {...pageProps} />
      <Analytics />
    </div>
  )
}
