import { Navigation } from './components/Navigation'
import { ProjectHero } from './components/ProjectHero'
import { FuturePersonaIntro } from './components/FuturePersonaIntro'
import { ResearchContext } from './components/ResearchContext'
import { DesignMethods } from './components/DesignMethods'
import { ProjectFeatures } from './components/ProjectFeatures'

export default function App() {
  return (
    <div className="dark min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <ProjectHero />
        <FuturePersonaIntro />
        <ResearchContext />
        <DesignMethods />
        <ProjectFeatures />
      </main>
    </div>
  )
}