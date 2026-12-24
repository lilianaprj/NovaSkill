export default function GridMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`grid-mark${dark ? ' grid-mark--dark' : ''}`} aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => (
        <span key={index} />
      ))}
    </span>
  )
}
