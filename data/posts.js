import posts from './posts.json'

export const listPosts = () => posts.map(({ slug, title, date, iso }) => ({ slug, title, date, iso }))
export const getPost = slug => posts.find(p => p.slug === slug)
