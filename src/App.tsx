import { useMemo } from 'react'
import { ArrowRight } from 'lucide-react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ComparisonSection } from './components/comparison/ComparisonSection'
import { SelectionSummary } from './components/comparison/SelectionSummary'
import { StudyProgress } from './components/comparison/StudyProgress'
import { comparisons } from './data/comparisons'
import { useComparison } from './hooks/useComparison'
import { createPreferenceMessage, createWhatsAppUrl } from './utils/whatsapp'
import type { CategoryKey, OptionKey } from './types/comparison'

function App() {
  const { selections, selectedCount, isComplete, selectOption } = useComparison()

  const selectedTitles = useMemo(() => {
    const titles: Partial<Record<CategoryKey, string>> = {}
    comparisons.forEach((section) => {
      const chosen = section.options.find((option) => option.id === selections[section.id])
      if (chosen) titles[section.id] = chosen.title
    })
    return titles
  }, [selections])

  const handleSubmit = () => {
    if (!isComplete) return
    const message = createPreferenceMessage(selections, {
      navbar: selectedTitles.navbar ?? '',
      hero: selectedTitles.hero ?? '',
      gallery: selectedTitles.gallery ?? '',
    })
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  const handleSelect = (category: CategoryKey, option: OptionKey) => {
    selectOption(category, option)
  }

  return (
    <>
      <div id="top" className={`app-shell ${isComplete ? '' : 'has-floating-progress'}`}>
        <Navbar />
        <main id="design-lab" className="page-shell">
          <section className="hero-intro" aria-labelledby="page-title">
            <div className="hero-copy">
              <p className="kicker"><span className="kicker-dot" /> Eksperimen desain · Studi UI/UX</p>
              <h1 id="page-title">Bantu pilih pengalaman yang paling enak.</h1>
              <p className="hero-description">
                Bandingkan dua versi desain berdampingan di tiga bagian utama Jelajahi Jabar—navigasi, tampilan utama, dan galeri destinasi—biar tampilan finalnya makin oke.
              </p>
              <a className="hero-link" href="#navbar">Lihat studinya <ArrowRight size={14} /></a>
            </div>
          </section>

          <div className="sections-stack">
            {comparisons.map((section) => (
              <ComparisonSection
                key={section.id}
                section={section}
                selections={selections}
                onSelect={handleSelect}
              />
            ))}
          </div>

          {isComplete && (
            <SelectionSummary
              selections={selections}
              selectedTitles={selectedTitles}
              complete={isComplete}
              onSubmit={handleSubmit}
            />
          )}
        </main>
        <Footer />
      </div>

      {!isComplete && <StudyProgress selections={selections} selectedCount={selectedCount} />}
    </>
  )
}

export default App
