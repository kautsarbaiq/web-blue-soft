interface IndustryTechMarqueeProps {
  techStack: string[]
}

export function IndustryTechMarquee({ techStack }: IndustryTechMarqueeProps) {
  const items = [...techStack, ...techStack]

  return (
    <div className="tech">
      <div className="mq">
        {items.map((tech, index) => (
          <span key={`${tech}-${index}`}>{tech}</span>
        ))}
      </div>
    </div>
  )
}
