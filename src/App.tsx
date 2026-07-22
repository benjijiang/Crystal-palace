import DualOptionWheel from "./components/OptionWheel/DualOptionWheel";
import PageContent from "./components/PageContent/PageContent";
import { navigationSections } from "./data/navigation";

function App() {
  return (
    <div className="app-shell">
      <div className="ambient-light" aria-hidden="true" />
      <header className="site-mark">
        <span>UI Crystal Palace</span>
        <span>Navigation study · 001</span>
      </header>

      <main className="navigation-stage">
        <DualOptionWheel sections={navigationSections} />
        <PageContent sections={navigationSections} />
      </main>

      <p className="interaction-hint" aria-hidden="true">
        Scroll · drag · use arrow keys
      </p>
    </div>
  );
}

export default App;
