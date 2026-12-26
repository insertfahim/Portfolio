import { useEffect } from 'react'
import { STIX_Two_Text } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import '../styles/site.css'

const stix = STIX_Two_Text({ subsets: ['latin'], style: ['normal', 'italic'], display: 'swap' })

// Cross-fades between pages in browsers that support view transitions.
function usePageTransitions(router) {
  useEffect(() => {
    if (!document.startViewTransition) return
    let finish = () => {}
    const start = () => {
      finish()
      document.startViewTransition(() => new Promise(resolve => {
        finish = resolve
        setTimeout(resolve, 600)
      }))
    }
    const end = () => finish()
    router.events.on('routeChangeStart', start)
    router.events.on('routeChangeComplete', end)
    router.events.on('routeChangeError', end)
    return () => {
      router.events.off('routeChangeStart', start)
      router.events.off('routeChangeComplete', end)
      router.events.off('routeChangeError', end)
    }
  }, [router])
}

export default function App({ Component, pageProps, router }) {
  usePageTransitions(router)
  return (
    <div className={`${stix.className} page`}>
      <Component {...pageProps} />
      <Analytics />
    </div>
  )
}
