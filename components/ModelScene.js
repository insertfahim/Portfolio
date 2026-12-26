import { useEffect, useRef, useState } from 'react'

const DOTS = Array.from({ length: 108 }, (_, i) => i)
const MODELS = {
  full: { label: 'Full ensemble', text: '108.1 million parameters, 95.8% validation accuracy' },
  small: { label: 'Distilled model', text: '3.5 million parameters, 90.0% validation accuracy' }
}

export default function ModelScene() {
  const [model, setModel] = useState('small')
  const [ready, setReady] = useState(false)
  const stage = useRef(null)
  const network = useRef(null)
  const current = useRef(model)

  useEffect(() => {
    let cancelled = false
    // A fresh canvas per mount: a disposed WebGL canvas cannot be reused.
    const canvas = document.createElement('canvas')
    import('./network')
      .then(({ createNetwork }) => {
        if (cancelled) return
        stage.current.append(canvas)
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        network.current = createNetwork(canvas, { model: current.current, still })
        setReady(true)
      })
      .catch(error => {
        canvas.remove()
        console.warn('3D view unavailable, showing the flat version.', error)
      })
    return () => {
      cancelled = true
      network.current?.dispose()
      network.current = null
      canvas.remove()
    }
  }, [])

  const choose = key => {
    current.current = key
    setModel(key)
    network.current?.setModel(key)
  }

  return (
    <figure className={`field ${model}${ready ? ' ready' : ''}`}>
      <div className="stage" ref={stage} aria-hidden="true">
        <div className="dots">
          {DOTS.map(i => <i key={i} className={i < 3 ? 'on' : i === 3 ? 'half' : undefined} />)}
        </div>
      </div>
      <figcaption>
        <div className="switch" role="group" aria-label="Choose a model">
          {Object.entries(MODELS).map(([key, m]) => (
            <button key={key} type="button" aria-pressed={model === key} onClick={() => choose(key)}>{m.label}</button>
          ))}
        </div>
        <p aria-live="polite"><strong>{MODELS[model].text}.</strong> Each dot is one million parameters.</p>
      </figcaption>
    </figure>
  )
}
