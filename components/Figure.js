export default function Figure({ name, alt, wide = false }) {
  const base = `/figures/${name}`
  return ['light', 'dark'].map(theme => (
    <picture key={theme} className={`${theme}-only`}>
      {wide && <source media="(max-width: 640px)" srcSet={`${base}-phone-${theme}.svg`} />}
      <img src={`${base}${wide ? '-wide' : ''}-${theme}.svg`} alt={alt} loading="lazy" />
    </picture>
  ))
}
