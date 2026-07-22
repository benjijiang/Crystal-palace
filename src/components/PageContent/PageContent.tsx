import { useEffect, useMemo, useState } from "react";
import {
  getItemHref,
  getSectionHref,
  type NavigationItem,
  type NavigationSection,
} from "../../data/navigation";
import { pageContent } from "../../data/pageContent";
import "./PageContent.css";

interface PageContentProps {
  sections: NavigationSection[];
}

interface ActiveRoute {
  section?: NavigationSection;
  item?: NavigationItem;
}

function resolveRoute(
  hash: string,
  sections: NavigationSection[],
): ActiveRoute {
  const [sectionId, itemId] = hash.replace(/^#\/?/, "").split("/");
  const section = sections.find((entry) => entry.id === sectionId);
  const item = section?.items.find((entry) => entry.id === itemId);

  return { section, item };
}

function PageContent({ sections }: PageContentProps) {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const { section, item } = useMemo(
    () => resolveRoute(hash, sections),
    [hash, sections],
  );
  const sectionNumber = section ? sections.indexOf(section) + 1 : 0;
  const content =
    section && item ? pageContent[`${section.id}/${item.id}`] : undefined;

  if (!section) {
    return (
      <section
        className="page-content page-content--index"
        aria-labelledby="page-title"
      >
        <p className="page-content__eyebrow">Personal studio · Index</p>
        <h1 id="page-title">
          A place for work, play, and things still becoming.
        </h1>
        <p className="page-content__introduction">
          This is a working collection. Choose a section from the wheel to begin
          exploring.
        </p>
        <nav className="section-index" aria-label="Studio sections">
          {sections.map((entry, index) => (
            <a key={entry.id} href={getSectionHref(entry)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {entry.title}
            </a>
          ))}
        </nav>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page-content" aria-labelledby="page-title">
        <p className="page-content__eyebrow">
          Section {String(sectionNumber).padStart(2, "0")} · Overview
        </p>
        <h1 id="page-title">{section.title}</h1>
        <p className="page-content__introduction">
          Four starting points for this part of the studio. Each page is ready
          for its first real entry.
        </p>
        <nav className="section-index" aria-label={`${section.title} pages`}>
          {section.items.map((entry, index) => (
            <a key={entry.id} href={getItemHref(section, entry)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {entry.title}
            </a>
          ))}
        </nav>
      </section>
    );
  }

  return (
    <article className="page-content" aria-labelledby="page-title">
      <p className="page-content__eyebrow">
        {section.title} · Placeholder collection
      </p>
      <h1 id="page-title">{item.title.replace(/\.$/, "")}</h1>
      <p className="page-content__introduction">{content?.introduction}</p>

      <div className="placeholder-grid">
        {content?.prompts.map((prompt, index) => (
          <section className="placeholder-card" key={prompt}>
            <p className="placeholder-card__number">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div>
              <h2>{prompt}</h2>
              <p>
                Reserved for an image, project, note, or story. Replace this
                block when the work is ready.
              </p>
            </div>
          </section>
        ))}
      </div>

      <footer className="page-content__footer">
        <span>Content forthcoming</span>
        <a href={getSectionHref(section)}>View {section.title} index</a>
      </footer>
    </article>
  );
}

export default PageContent;
