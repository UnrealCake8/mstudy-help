export default function ClassroomFilesHelpPage() {
  return (
    <main className="article-page">
      <div className="article-wrap">
        <a className="back-link" href="/">← Back to Help Centre</a>
        <div className="article-header">
          <span className="eyebrow">Google Classroom</span>
          <h1>Using Classroom files with Study Games</h1>
          <p>MStudy can see files attached to Classroom assignments and class materials, but some teacher-owned files need an extra step before MStudy can read their contents.</p>
        </div>

        <div className="callout info">
          <strong>Why this happens</strong>
          <p>Google Classroom may tell MStudy that a file exists without giving MStudy permission to read the file itself. MStudy deliberately uses limited Google Drive access and does not ask to read your entire Drive.</p>
        </div>

        <section>
          <h2>What “Authorise Drive file” means</h2>
          <p>When you use <strong>Authorise Drive file</strong>, you choose one supported file from your own Google Drive and give MStudy access to that file only.</p>
          <ul>
            <li>PDFs</li>
            <li>Google Docs</li>
            <li>Google Slides</li>
            <li>Google Sheets</li>
            <li>Common text files</li>
            <li>Supported images and scanned pages, where OCR can read the text</li>
          </ul>
        </section>

        <section>
          <h2>If the file belongs to your teacher</h2>
          <ol className="steps">
            <li><span>1</span><div><strong>Open the assignment in Google Classroom.</strong><p>Open the attached PDF, Doc, Slides file or other study material.</p></div></li>
            <li><span>2</span><div><strong>Check whether Google lets you save or make a copy.</strong><p>If your teacher has allowed it, save a copy to your own Drive.</p></div></li>
            <li><span>3</span><div><strong>Return to MStudy.</strong><p>Open Google Classroom in MStudy and select <strong>Authorise Drive file</strong>.</p></div></li>
            <li><span>4</span><div><strong>Select your copied file.</strong><p>MStudy will extract the readable study content and make it available in Study Games.</p></div></li>
          </ol>
          <div className="callout warning"><strong>Respect your teacher’s sharing settings.</strong><p>If copying or downloading has been disabled by your teacher or school, do not try to bypass those restrictions.</p></div>
        </section>

        <section>
          <h2>Other ways to create a Study Game</h2>
          <p>You do not need to use a Classroom attachment. You can also build games from your own authorised Drive files, MStudy Notes, pasted study text, or readable Classroom content.</p>
        </section>

        <section>
          <h2>Troubleshooting</h2>
          <div className="faq-list">
            <details><summary>I can’t find the file in Drive</summary><p>The file may belong to your teacher or school rather than you. Open it through Classroom first and check whether you are allowed to save a copy to your own Drive.</p></details>
            <details><summary>The file belongs to my teacher</summary><p>MStudy cannot automatically claim access to teacher-owned Drive files. If copying is permitted, save your own copy and authorise that copy instead.</p></details>
            <details><summary>MStudy says the PDF has no readable text</summary><p>The PDF may be a scan or image-only document. MStudy can use OCR for supported scanned pages, but very unclear scans may still fail.</p></details>
            <details><summary>The file contains mostly images or diagrams</summary><p>OCR can read text inside many images, but understanding complex diagrams, arrows, graphs or relationships may be limited.</p></details>
            <details><summary>My school blocks Google Drive access</summary><p>Your school’s Google Workspace administrator may restrict Drive or third-party app access. MStudy cannot bypass school controls.</p></details>
            <details><summary>I authorised the file but the questions are not about its contents</summary><p>Authorise the file again, then make sure you select that authorised Drive file directly in Study Games. MStudy should use extracted document text rather than the filename.</p></details>
          </div>
        </section>

        <section>
          <h2>Privacy</h2>
          <p>MStudy intentionally uses Google’s limited per-file Drive permission instead of asking to read your whole Google Drive. You choose which Drive files MStudy can access.</p>
        </section>

        <div className="callout support">
          <strong>Still stuck?</strong>
          <p>Contact MStudy Support and include the type of file you were trying to use and the exact message MStudy displayed.</p>
        </div>
      </div>
    </main>
  );
}
