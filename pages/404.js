import Link from 'next/link'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout title="Page not found" description="This page does not exist.">
      <section className="plain">
        <h1>There is no page here</h1>
        <p>The link may be old. Start from the <Link href="/">home page</Link> or browse the <Link href="/posts">writing</Link>.</p>
      </section>
    </Layout>
  )
}
