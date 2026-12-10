import { Ambient } from "./components/Ambient"
import { DayTimeline } from "./components/DayTimeline"
import { Ehrs } from "./components/Ehrs"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Nav } from "./components/Nav"
import { Note } from "./components/Note"
import { Patient } from "./components/Patient"
import { Pilot } from "./components/Pilot"
import { Platform } from "./components/Platform"
import { SetupSteps } from "./components/SetupSteps"
import { TrustBand } from "./components/TrustBand"
import { DocPage } from "./pages"
import { isDocPath } from "./routes"
import { useReveal } from "./useReveal"

function currentPath() {
  const path = window.location.pathname.replace(/\/$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  useReveal()
  const path = currentPath()

  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <Nav currentPath={path} />
      {isDocPath(path) ? (
        <DocPage path={path} />
      ) : (
        <main id="top">
          <Hero />
          <DayTimeline />
          <Platform />
          <Note />
          <Ambient />
          <Patient />
          <Ehrs />
          <SetupSteps />
          <TrustBand />
          <Pilot />
        </main>
      )}
      <Footer />
    </>
  )
}
