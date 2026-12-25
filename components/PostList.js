import Link from 'next/link'

export default function PostList({ posts }) {
  return (
    <ul className="posts">
      {posts.map(p => (
        <li key={p.slug}>
          <Link href={`/posts/${p.slug}`}>{p.title}</Link>
          <time dateTime={p.iso}>{p.date}</time>
        </li>
      ))}
    </ul>
  )
}
