import Layout from '../../components/Layout'
import { getPost, listPosts } from '../../data/posts'

export const getStaticPaths = () => ({
  paths: listPosts().map(({ slug }) => ({ params: { slug } })),
  fallback: false
})
export const getStaticProps = ({ params }) => ({ props: { post: getPost(params.slug) } })

export default function Post({ post }) {
  return (
    <Layout title={post.title} path={`/posts/${post.slug}`} description={post.description}>
      <article className="plain post">
        <h1>{post.title}</h1>
        <p className="quiet"><time dateTime={post.iso}>{post.date}</time></p>
        {/* Trusted: the HTML comes from data/posts.json in this repo. */}
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </Layout>
  )
}
