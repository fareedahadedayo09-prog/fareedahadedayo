import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { ProjectsIndex } from './pages/ProjectsIndex'
import { ProjectCaseStudy } from './pages/ProjectCaseStudy'
import { GlowLabCaseStudy } from './pages/GlowLabCaseStudy'
import { ToolsEcosystem } from './pages/ToolsEcosystem'
import { Simulators } from './pages/Simulators'
import { Calculator } from './pages/Calculator'
import { NotFound } from './pages/NotFound'

/**
 * Route table shared by the client app (BrowserRouter) and the build-time
 * prerenderer (StaticRouter in src/entry-server.tsx). No behavior change.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<ProjectsIndex />} />
        <Route path="projects/glowlab-lifecycle" element={<GlowLabCaseStudy />} />
        <Route path="projects/:slug" element={<ProjectCaseStudy />} />
        <Route path="tools" element={<ToolsEcosystem />} />
        <Route path="simulators" element={<Simulators />} />
        <Route path="calculator" element={<Calculator />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}