export const SITE = 'https://www.itsfahim.tech'
export const EMAIL = 'faahim06@gmail.com'
export const LINKS = [
  ['GitHub', 'https://github.com/insertfahim'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=WztCAdgAAAAJ'],
  ['LinkedIn', 'https://linkedin.com/in/insertfahim']
]

export const PAPER = {
  title:
    'An Efficient Deep Learning Framework for Diabetic Retinopathy Classification using Generative Data Augmentation and Knowledge Distillation',
  venue: '2025 IEEE 7th International Conference on Sustainable Technologies for Industry 5.0 (STI), Dhaka',
  ieee: 'https://ieeexplore.ieee.org/document/11367503',
  doi: 'https://doi.org/10.1109/STI69347.2025.11367503',
  fullText:
    'https://www.researchgate.net/publication/400517249_An_Efficient_Deep_Learning_Framework_for_Diabetic_Retinopathy_Classification_using_Generative_Data_Augmentation_and_Knowledge_Distillation'
}

export const RESULTS = [
  ['Ensemble', 'APTOS 2019, validation', '95.8%', '0.975'],
  ['Ensemble', 'DDR, no fine-tuning', '93.7%', '0.956'],
  ['Ensemble', 'Messidor-2, no fine-tuning', '91.2%', '0.934'],
  ['Distilled model', 'APTOS 2019, validation', '90.0%', '0.938']
]

const repo = name => `https://github.com/insertfahim/${name}`
export const SYSTEMS = [
  {
    name: 'raft-kv',
    language: 'Go',
    href: repo('raft-kv'),
    alt: 'Five servers. A leader copies its log to three followers while a fourth is cut off.',
    text: 'A replicated key-value store on my own Raft implementation, using only the standard library. Tests cut the network and crash servers at random, then check that every result is still linearizable.'
  },
  {
    name: 'quiver',
    language: 'Python',
    href: repo('quiver'),
    demo: ['Try the API', 'https://quiver-3i48.onrender.com/docs'],
    alt: 'A search path descending through three layers of a graph.',
    text: 'A vector database with its own HNSW index, keyword search and write-ahead log. Tests compare its recall with exact search and kill the process mid-write.'
  },
  {
    name: 'weave',
    language: 'TypeScript',
    href: repo('weave'),
    demo: ['Try the demo', 'https://weave-wh19.onrender.com/?room=demo'],
    alt: 'Two sets of threads weaving together into one.',
    text: 'A collaborative text editor that merges offline edits without conflicts, on a CRDT I wrote from scratch. Property-based tests check that every copy converges.'
  },
  {
    name: 'ledgerline',
    language: 'Python',
    href: repo('ledgerline'),
    demo: ['Try the API', 'https://ledgerline-wcjx.onrender.com/docs'],
    alt: 'Two stacks of different blocks balancing at the same height.',
    text: 'A double-entry payments ledger where retries are safe and every entry balances. The rules are enforced in code and again in PostgreSQL.'
  },
  {
    name: 'sentinel-gateway',
    language: 'Go',
    href: repo('sentinel-gateway'),
    alt: 'Uneven traffic passing three gates and leaving evenly spaced.',
    text: 'An API gateway whose rate limits stay exact across replicas, because each check is one atomic Redis script.'
  }
]

export const APPLIED = [
  ['Variant Analysis Evo2', repo('variant-analysis-evo2'), 'Scores DNA variants with the Evo 2 language model and shows them beside their ClinVar classifications.'],
  ['IntelliMail', repo('IntelliMail'), 'An email client that searches your inbox with retrieval-augmented generation and helps draft replies.']
]

export const JOBS = [
  {
    role: 'Tech Lead',
    org: 'The Flex and base360.ai',
    when: 'Since October 2026',
    text: 'I own the backend architecture of a multi-tenant property management platform and lead the engineers who build it.'
  },
  {
    role: 'Software Engineer',
    org: 'The Flex and base360.ai',
    when: 'September 2025 to September 2026',
    text: 'I built ML infrastructure, IoT data pipelines and backend services, with row-level security in PostgreSQL for tenant isolation and Redis caching for speed. I also worked on the booking sites Homely, LimeStays and West Holidays, and on a tool that lets guests extend a stay.'
  },
  {
    role: 'Full-Stack Developer',
    org: 'Doin Tech',
    when: 'June 2023 to February 2024',
    text: 'I worked on checkout, payments and front-end performance for an online marketplace.'
  },
  {
    role: 'BSc in Computer Science',
    org: 'BRAC University, Dhaka',
    when: '2021 to 2025',
    text: 'My thesis became the paper above. I coordinated the six-student team, supervised by Prof. Dr. Amitabha Chakrabarty.'
  }
]
