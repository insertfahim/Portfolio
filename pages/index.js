import Link from 'next/link'
import Figure from '../components/Figure'
import Layout from '../components/Layout'
import ModelScene from '../components/ModelScene'
import PostList from '../components/PostList'
import { APPLIED, JOBS, PAPER, RESULTS, SYSTEMS } from '../data/site'
import { listPosts } from '../data/posts'

export const getStaticProps = () => ({ props: { posts: listPosts().slice(0, 4) } })

export default function Home({ posts }) {
  return (
    <Layout description="Tech lead for AI platform engineering at base360.ai and first-author IEEE researcher in model compression.">
      <section className="hero">
        <h1>Tasnimul Mohammad Fahim</h1>
        <p className="lead">
          I lead AI platform engineering at base360.ai, and I research how to make large neural networks small enough to be useful.
        </p>
        <ModelScene />
      </section>

      <section id="research">
        <h2>Research</h2>
        <Figure wide name="distillation" alt="A drawn retinal image, then a 108.1 million parameter ensemble at 95.8% accuracy, then a 3.5 million parameter MobileNetV2 at 90.0%. Circle areas match parameter counts." />
        <div className="split">
          <div>
            <h3><a href={PAPER.ieee}>{PAPER.title}</a></h3>
            <p className="quiet">First author of seven. {PAPER.venue}.</p>
            <p>
              Diabetic retinopathy can cause blindness, and a model that grades it is more useful if it can run on modest hardware. We balanced the training data with synthetic retinal images, trained an EfficientNetV2-S and ViT-B/16 ensemble, then distilled it into a MobileNetV2 with 96.8% fewer parameters.
            </p>
            <p className="actions">
              <a href={PAPER.ieee}>IEEE Xplore</a>
              <a href={PAPER.fullText}>Full text</a>
              <a href={PAPER.doi}>DOI</a>
            </p>
          </div>
          <table>
            <caption>Grading accuracy, and agreement with the reference grades (QWK, where 1 is perfect)</caption>
            <thead><tr><th scope="col">Model and test data</th><th scope="col">Accuracy</th><th scope="col">QWK</th></tr></thead>
            <tbody>
              {RESULTS.map(([model, data, accuracy, qwk]) => (
                <tr key={model + data}>
                  <th scope="row">{model}<span>{data}</span></th><td>{accuracy}</td><td>{qwk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="systems">
        <h2>Systems I built to understand them</h2>
        <p className="intro">Each one rebuilds a piece of core infrastructure from scratch, then tries to break it.</p>
        <div className="systems">
          {SYSTEMS.map(s => (
            <article key={s.name}>
              <a href={s.href} tabIndex={-1} aria-hidden="true"><Figure name={s.name} alt={s.alt} /></a>
              <div>
                <h3><a href={s.href}>{s.name}</a> <span>in {s.language}</span></h3>
                <p>{s.text}</p>
                {s.demo && <p className="actions"><a href={s.demo[1]}>{s.demo[0]}</a></p>}
              </div>
            </article>
          ))}
        </div>
        <p className="quiet">The demos run on a free tier, so the first request can take about 50 seconds.</p>
        <h3 className="sub">Applied AI</h3>
        <dl className="applied">
          {APPLIED.map(([name, href, text]) => (
            <div key={name}><dt><a href={href}>{name}</a></dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        <div className="experience">
          <img src="/fahim.jpg" alt="Tasnimul Mohammad Fahim" loading="lazy" />
          <ol>
            {JOBS.map(j => (
              <li key={j.role + j.when}>
                <h3>{j.role}, {j.org}</h3>
                <p className="quiet">{j.when}</p>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="writing">
        <h2>Writing</h2>
        <PostList posts={posts} />
        <p className="actions"><Link href="/posts">All posts</Link></p>
      </section>
    </Layout>
  )
}
