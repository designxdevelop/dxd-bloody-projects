import { NEW_ISSUE_URL, REPO_URL } from "../lib";
import { DropMark, Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="logo" href="#/" aria-label="Blood(y)Projects — home">
            <DropMark size={21} className="logo-drop" />
            <span className="logo-word" aria-hidden="true">
              BLOOD<span className="logo-y">(y)</span>PROJECTS
            </span>
          </a>
          <p>
            An independent index of projects built with Blood, made by Design X Develop. Not
            affiliated with anomalyco or the Blood maintainers.
          </p>
        </div>

        <nav className="footer-col" aria-label="Index">
          <h2 className="mono-label">Index</h2>
          <a href="#/">All projects</a>
          <a href="#/submit">Submit a project</a>
          <a href={NEW_ISSUE_URL} target="_blank" rel="noreferrer">
            Open issue form <Icon name="arrow-up-right" size={13} />
          </a>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            Index repo <Icon name="arrow-up-right" size={13} />
          </a>
        </nav>

        <nav className="footer-col" aria-label="Blood">
          <h2 className="mono-label">Blood</h2>
          <a href="https://blood-lang.org" target="_blank" rel="noreferrer">
            blood-lang.org <Icon name="arrow-up-right" size={13} />
          </a>
          <a href="https://github.com/anomalyco/blood" target="_blank" rel="noreferrer">
            Blood on GitHub <Icon name="arrow-up-right" size={13} />
          </a>
          <a href="https://blood-lang.org/changelog" target="_blank" rel="noreferrer">
            Changelog <Icon name="arrow-up-right" size={13} />
          </a>
          <a href="https://designxdevelop.com" target="_blank" rel="noreferrer">
            Design X Develop <Icon name="arrow-up-right" size={13} />
          </a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>
          © 2026 Blood(y)Projects. Project names, media and marks belong to their makers. Built by
          Design X Develop.
        </p>
        <p className="footer-credits">
          Type: OpenMono &amp; Anton (SIL OFL) ·{" "}
          <a href="/licenses/OpenMono-OFL.txt" target="_blank" rel="noreferrer">
            OpenMono license
          </a>{" "}
          ·{" "}
          <a href="/licenses/anton-OFL.txt" target="_blank" rel="noreferrer">
            Anton license
          </a>
        </p>
      </div>
    </footer>
  );
}
