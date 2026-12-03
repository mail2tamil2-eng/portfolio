import PlayKolam from './PlayKolam';

export default function Contact({ id }) {
  return (
    <section id={id} className="contact">
      <div className="wrap">
        <div className="play">
          <div>
            <p className="label">Have something in mind?</p>
            <h2>Let’s draw<br /><em>the next line.</em></h2>
            <a className="mail" href="mailto:tamilarasan24m@outlook.com">tamilarasan24m@outlook.com ↗</a>
          </div>
          <PlayKolam />
        </div>
        <footer>
          <span>© {new Date().getFullYear()} Tamilarasan M · Chennai</span>
          <nav aria-label="Social">
            <a href="https://www.linkedin.com/in/tamilarasan-m-5b0a8b13a/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://www.behance.net/mail2tamil4b3d" target="_blank" rel="noopener noreferrer">Behance ↗</a>
            <a href="#main">Back to top ↑</a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
