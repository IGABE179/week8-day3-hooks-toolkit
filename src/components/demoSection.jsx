// A card with a heading and a short description for each Hook demo
export function DemoSection({ title, hook, description, children }) {
  return (
    <section className="widget">
      <h2>{title}</h2>
      <p className="muted">
        <code>{hook}</code> · {description}
      </p>
      <div className="demo">{children}</div>
    </section>
  )
}