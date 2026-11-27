import type { ComparisonSectionData, Selection, OptionKey } from '../../types/comparison'
import { ComparisonCard } from './ComparisonCard'

interface ComparisonSectionProps {
  section: ComparisonSectionData
  selections: Selection
  onSelect: (category: ComparisonSectionData['id'], option: OptionKey) => void
}

export function ComparisonSection({ section, selections, onSelect }: ComparisonSectionProps) {
  return (
    <section className="comparison-section" id={section.id} aria-labelledby={`${section.id}-title`}>
      <div className="section-heading">
        <div className="section-title-block">
          <p className="section-eyebrow"><span>{section.number}</span> / {section.eyebrow}</p>
          <h2 id={`${section.id}-title`}>{section.title}</h2>
        </div>
        <p className="section-prompt">{section.prompt}</p>
      </div>
      <div className="comparison-grid">
        {section.options.map((option) => (
          <ComparisonCard
            key={option.id}
            option={option}
            categoryTitle={section.eyebrow.toLowerCase()}
            selected={selections[section.id] === option.id}
            onSelect={() => onSelect(section.id, option.id)}
          />
        ))}
      </div>
    </section>
  )
}
