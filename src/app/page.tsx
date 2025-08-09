import { HeroSection } from '@/components/layout/hero-section'
import { FeaturesSection } from '@/components/layout/features-section'
import { LearningJourney } from '@/components/educational/learning-journey'
import { AIConceptVisualizer } from '@/components/educational/ai-concept-visualizer'
import { InteractiveDemo } from '@/components/educational/interactive-demo'
import { CoursesSection } from '@/components/layout/courses-section'
import { ProgressVisualization } from '@/components/educational/progress-visualization'
import { CTASection } from '@/components/layout/cta-section'

export default function HomePage() {
  return (
    <main id="main-content" className="flex flex-col focus:outline-none" tabIndex={-1}>
      <HeroSection />
      <FeaturesSection />
      <LearningJourney />
      <AIConceptVisualizer />
      <InteractiveDemo />
      <CoursesSection />
      <ProgressVisualization />
      <CTASection />
    </main>
  )
}