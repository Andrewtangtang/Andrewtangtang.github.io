import type { Metadata } from "next";
import { ProjectRow, SectionHeading } from "./components";
import { projects, publications } from "./site-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <main>
        <section className="hero shell" aria-labelledby="hero-title">
          <aside className="hero-profile reveal">
            <figure className="hero-portrait">
              <img
                src="/personal_image.JPG"
                alt="Portrait of Yun-Tang Chang"
                width="1108"
                height="1477"
              />
            </figure>
            <div className="hero-name">
              <h1 id="hero-title">Yun-Tang (Andrew), Chang</h1>
              <p className="chinese-name" lang="zh-Hant">張昀棠</p>
            </div>
            <p className="hero-role">Computer science &amp; systems research</p>
            <div className="hero-affiliations" aria-label="Affiliations">
              <p><strong>NCKU</strong><span>Computer Science and Information Engineering</span></p>
              <p><strong>NTU</strong><span>Research Assistant · Secure System Lab</span></p>
            </div>
            <nav className="hero-contact" aria-label="Contact links">
              <a href="mailto:candrew9213@gmail.com">Email ↗</a>
              <a href="https://github.com/Andrewtangtang" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/yun-tang-chang/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="/cv.pdf" target="_blank">CV ↗</a>
            </nav>
          </aside>
          <div className="hero-content reveal reveal-late">
            <div className="about-placeholder" aria-label="About Andrew">
              <div className="about-placeholder-label">
                <span>About</span>
              </div>
              <div className="about-copy">
                <p>
                  I am a research assistant at the{" "}
                  <a href="https://liswei.sh/sslab/" target="_blank" rel="noreferrer">Secure System Lab</a>{" "}
                  at National Taiwan University (NTU), advised by Prof. Shih-Wei Li. I received my bachelor&apos;s degree in Computer Science and Information Engineering from National Cheng Kung University (NCKU).
                </p>
                <p>
                  My research focuses on building <strong>secure and efficient cloud infrastructure</strong>. My current research addresses network I/O optimization and secure live migration for Confidential Virtual Machines (CVMs). Previously, I worked with{" "}
                  <a href="https://www.eecg.utoronto.ca/~ashvin/" target="_blank" rel="noreferrer">Prof. Ashvin Goel</a>{" "}
                  at the University of Toronto on stateful autoscaling for streaming data systems.
                </p>
                <p>
                  Beyond academic research, I am an active DuckDB contributor. Together with{" "}
                  <a href="https://github.com/dentiny" target="_blank" rel="noreferrer">Hao Jiang</a>, I develop a series of open-source extensions to enhance DuckDB&apos;s cloud analytics capabilities through query optimization, caching, and disaggregated storage.
                </p>
              </div>
              <div className="about-placeholder-label about-interests-label" id="research-interests">
                <span>Research interests</span>
              </div>
              <div className="about-copy">
                <p>
                  I am broadly interested in <strong>cloud systems</strong>, particularly operating systems and data systems. Recently, I have become interested in how emerging AI and agentic workloads motivate new designs for cloud runtimes and secure execution environments.
                </p>
                <p>
                  I am always open to research collaborations, open-source projects, and systems engineering opportunities.
                </p>
              </div>
            </div>

        <section className="home-pubs" id="publications" aria-labelledby="publications-title">
          <div>
            <div className="section-heading no-index">
              <h2 id="publications-title">Publications</h2>
              <small>* equal contribution</small>
            </div>
            <ol className="home-pub-list">
              {publications.map((pub) => (
                <li className={pub.image ? "home-pub has-image" : "home-pub"} key={pub.title}>
                  <div>
                    <p className="home-pub-title">
                      {pub.links?.[0] ? <a href={pub.links[0].href} target="_blank" rel="noreferrer">{pub.title}</a> : pub.title}
                    </p>
                    <p className="home-pub-authors">
                      {pub.authors.map((author, i) => (
                        <span key={author}>
                          {i > 0 && ", "}
                          {author.startsWith("Yun-Tang Chang") ? <strong>{author}</strong> : author}
                        </span>
                      ))}
                    </p>
                    {(pub.venue || pub.links) && <div className="home-pub-meta">
                      {pub.venue && <span className={pub.pending ? "venue pending" : "venue"}>{pub.venue}</span>}
                      {pub.links?.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                      ))}
                    </div>}
                  </div>
                  {pub.image && <img className="home-pub-image" src={pub.image} alt={`${pub.title} figure`} loading="lazy" />}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-work" id="work">
            <SectionHeading title="Selected work" href="/projects" linkLabel="View all projects" />
            <div className="project-list all-projects">
              {projects.filter((project) => project.href !== "/research").slice(0, 2).map((project) => (
                <ProjectRow key={project.title} project={project} showMetrics={false} />
              ))}
            </div>
        </section>
          </div>
        </section>
      </main>
    </>
  );
}
