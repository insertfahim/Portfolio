import { useState } from 'react'

const DOTS = Array.from({ length: 108 }, (_, i) => i)
const MODELS = {
  full: { label: 'Full ensemble', text: '108.1 million parameters, 95.8% validation accuracy' },
  small: { label: 'Distilled model', text: '3.5 million parameters, 90.0% validation accuracy' }
}

export default function DotField() {
  const [model, setModel] = useState('small')
  return (
    <figure className={`field ${model}`}>
      <div className="dots" aria-hidden="true">
        {DOTS.map(i => (
          <i key={i} style={{ '--i': i, '--back': 107 - i }} className={i < 3 ? 'on' : i === 3 ? 'half' : undefined} />
        ))}
      </div>
      <figcaption>
        <div className="switch" role="group" aria-label="Choose a model">
          {Object.entries(MODELS).map(([key, m]) => (
            <button key={key} type="button" aria-pressed={model === key} onClick={() => setModel(key)}>
              {m.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <strong>{MODELS[model].text}.</strong> Each dot is one million parameters.
        </p>
      </figcaption>
    </figure>
  )
}
