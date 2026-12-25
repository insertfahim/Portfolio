import Layout from '../../components/Layout'
import PostList from '../../components/PostList'
import { listPosts } from '../../data/posts'

export const getStaticProps = () => ({ props: { posts: listPosts() } })

export default function Posts({ posts }) {
  return (
    <Layout title="Writing" path="/posts" description="Notes on algorithms, system design and front-end engineering.">
      <section className="plain">
        <h1>Writing</h1>
        <p className="intro">Notes on algorithms, system design and front-end engineering.</p>
        <PostList posts={posts} />
      </section>
    </Layout>
  )
}
