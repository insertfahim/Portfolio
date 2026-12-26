import { Head, Html, Main, NextScript } from 'next/document'

// Runs before first paint so the saved theme never flashes.
const THEME = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()`

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
