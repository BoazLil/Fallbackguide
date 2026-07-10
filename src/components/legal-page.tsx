type LegalSection = {
  body: readonly string[];
  title: string;
};

type LegalPageProps = {
  title: string;
  intro: string;
  updatedLabel: string;
  sections: LegalSection[];
};

export function LegalPage({ title, intro, updatedLabel, sections }: LegalPageProps) {
  return (
    <main className="legal-page">
      <div className="wrap legal-wrap">
        <a className="legal-back mono" href="/">
          ← Back to fallbackguide.com
        </a>
        <div className="legal-hero">
          <div className="eyebrow">FallbackGuide legal</div>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <div className="legal-updated mono">{updatedLabel}</div>
        </div>

        <div className="legal-sections">
          {sections.map((section) => (
            <section className="legal-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
