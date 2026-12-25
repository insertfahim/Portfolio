export default function Figure({ name, alt, wide = false }) {
  const base = `/figures/${name}`
  return (
    <picture>
      {wide && <source media="(max-width: 640px)" srcSet={`${base}-phone.svg`} />}
      <source media="(prefers-color-scheme: dark)" srcSet={`${base}${wide ? '-wide' : ''}-dark.svg`} />
      <img src={`${base}${wide ? '-wide' : ''}-light.svg`} alt={alt} loading={wide ? undefined : 'lazy'} />
    </picture>
  )
}
