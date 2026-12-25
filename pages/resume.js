import Layout from '../components/Layout'
import { APPLIED, EMAIL, JOBS, LINKS, PAPER, SYSTEMS } from '../data/site'

export default function Resume() {
  return (
    <Layout title="Résumé" path="/resume" description="Résumé of Tasnimul Mohammad Fahim, tech lead and machine learning researcher.">
      <article className="plain resume">
        <h1>Tasnimul Mohammad Fahim</h1>
        <p className="quiet">
          Dhaka, Bangladesh. <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          {LINKS.map(([label, href]) => <span key={label}>, <a href={href}>{label}</a></span>)}
        </p>
        <button type="button" className="print" onClick={() => window.print()}>Print or save as PDF</button>

        <h2>Publication</h2>
        <p><strong>T. M. Fahim</strong>, S. B. Sabur, J. B. Alam, T. H. Ayon, S. Datta, A. Aziz and A. Chakrabarty. <a href={PAPER.doi}>{PAPER.title}</a>. {PAPER.venue}, pp. 1–6.</p>

        <h2>Experience and education</h2>
        {JOBS.map(j => (
          <div className="entry" key={j.role + j.when}>
            <h3>{j.role}, {j.org}</h3>
            <p className="quiet">{j.when}</p>
            <p>{j.text.replace('the paper above', 'the publication above')}</p>
          </div>
        ))}

        <h2>Selected projects</h2>
        <ul>
          {SYSTEMS.map(s => <li key={s.name}><a href={s.href}>{s.name}</a> ({s.language}). {s.text}</li>)}
          {APPLIED.map(([name, href, text]) => <li key={name}><a href={href}>{name}</a>. {text}</li>)}
        </ul>

        <h2>Skills</h2>
        <p><strong>Machine learning:</strong> PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers, OpenCV; knowledge distillation, GAN-based augmentation, calibration, ablation studies.</p>
        <p><strong>Engineering:</strong> Python, TypeScript, Go, Java, SQL; FastAPI, React, PostgreSQL, Redis, Docker, AWS, GCP.</p>
        <p><strong>Languages:</strong> Bengali (native), English (fluent), Hindi (conversational).</p>
      </article>
    </Layout>
  )
}
