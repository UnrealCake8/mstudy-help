const articles = [
  {
    href: "/help/classroom-files",
    title: "Using Classroom files with Study Games",
    description: "What to do when a teacher-provided PDF, Doc or Slides file cannot be read directly by MStudy.",
    tag: "Google Classroom",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <span className="eyebrow">MStudy Support</span>
          <h1>How can we help?</h1>
          <p>Simple guides for Classroom, Drive files, Study Games and common MStudy problems.</p>
          <div className="search-shell" aria-label="Help centre search placeholder">
            <span>Search the help centre</span>
            <kbd>⌘ K</kbd>
          </div>
        </div>
      </section>

      <section className="content-wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Popular help</span>
            <h2>Start here</h2>
          </div>
        </div>
        <div className="article-grid">
          {articles.map(article => (
            <a className="article-card" href={article.href} key={article.href}>
              <span className="article-tag">{article.tag}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className="article-link">Read guide →</span>
            </a>
          ))}
        </div>

        <div className="category-grid">
          <div className="category-card"><span>📚</span><div><strong>Study Games</strong><p>Questions, AI generation, written answers and PDF exports.</p></div></div>
          <div className="category-card"><span>🎓</span><div><strong>Google Classroom</strong><p>Assignments, class materials and teacher-provided files.</p></div></div>
          <div className="category-card"><span>📁</span><div><strong>Google Drive</strong><p>Authorising your own PDFs, Docs, Slides, Sheets and images.</p></div></div>
        </div>
      </section>
    </main>
  );
}
