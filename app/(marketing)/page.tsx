import { Nav, HowItWorks, WhatYouGet, ComparisonTeaser, CTA, Footer } from '@/components/marketing'
import { PromptHero } from '@/components/prompt/PromptHero'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <PromptHero />
      <HowItWorks />
      <WhatYouGet />
      <ComparisonTeaser />
      <CTA />
      <Footer />
    </div>
  )
}
