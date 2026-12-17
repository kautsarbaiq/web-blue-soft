interface ServiceTechMarqueeProps {
  techStack: string[]
}

export function ServiceTechMarquee({ techStack }: ServiceTechMarqueeProps) {
  const items = [...techStack, ...techStack]

  return (
    <div className="tech">
      <div className="wrap lbl">
        <span className="eyebrow">Technologies We Use</span>
      </div>
      <div className="mq">
        {items.map((tech, index) => (
          <span key={`${tech}-${index}`}>{tech}</span>
        ))}
      </div>
    </div>
  )
}
