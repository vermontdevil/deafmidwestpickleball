import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';

const pages = [
  { label: 'Home', href: '/' },
  { label: 'Tournament', href: '/tournament/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

const image = (name: string) => `/images/${name}`;

const recentPhotos: [string, string][] = [
  ['IMG_7808-225x300.jpg', '2025 tournament medalists gather on the podium'],
  ['IMG_7803-300x225.jpg', 'Players celebrate together after the tournament'],
  ['IMG_7801-300x225.jpg', 'Deaf Midwest Pickleball players at the 2025 event'],
  ['IMG_7797-300x225.jpg', '2025 tournament players and friends'],
  ['IMG_7793-300x225.jpg', 'Players sharing a moment between games'],
  ['IMG_7790-300x225.jpg', 'The 2025 community gathered at the courts'],
  ['IMG_7785-300x225.jpg', 'Tournament players pose after play'],
  ['IMG_7857-300x225.jpg', 'Friends celebrate the 2025 tournament'],
  ['IMG_7855-300x225.jpg', 'A group from the Deaf Midwest community'],
  ['IMG_7851-300x225.jpg', 'Players from across the region at the courts'],
  ['IMG_7850-300x225.jpg', 'Tournament memories from St. Louis'],
  ['IMG_7849-300x225.jpg', 'Players gather during the 2025 event'],
  ['IMG_7847-300x225.jpg', 'Deaf Midwest pickleball players together'],
  ['IMG_7840-300x225.jpg', 'A moment from the 2025 tournament'],
  ['IMG_7837-300x225.jpg', 'Community and competition on court'],
  ['IMG_7835-300x225.jpg', 'Players celebrate tournament weekend'],
  ['IMG_7830-300x225.jpg', 'The 2025 tournament community'],
  ['IMG_7828-300x225.jpg', 'Players pose together at the venue'],
  ['IMG_7827-300x225.jpg', 'A snapshot from the 2025 event'],
  ['IMG_7822-300x225.jpg', '2025 Deaf Midwest Pickleball gathering'],
  ['IMG_7818-300x225.jpg', 'Players and supporters at the tournament'],
  ['IMG_7814-300x225.jpg', 'A group photo from tournament weekend'],
  ['IMG_7810-300x225.jpg', 'The Deaf Midwest Pickleball community in 2025'],
];

const faqItems = [
  ['What is the Deaf Midwest Pickleball Tournament?', 'A regional pickleball gathering for Deaf and Hard of Hearing players, focused on accessible competition, sportsmanship, and community connection. The first tournament was held in 2021.'],
  ['When was the most recent tournament?', 'The latest dated event in the archive was June 26–28, 2026, in the Twin Cities. Those dates have passed. No future tournament dates have been announced here.'],
  ['Where was the 2026 tournament held?', 'The 2026 event took place at Chip’s Pickleball Club, 980 Discovery Road, Eagan, Minnesota 55121. This is historical venue information, not a current event listing.'],
  ['Who is the tournament for?', 'Deaf and Hard of Hearing pickleball players across the Midwest. Past tournaments have welcomed players of different skill levels, as well as families, friends, spectators, and volunteers.'],
  ['Do I need to know ASL?', 'ASL is a primary language used in the Deaf community. The tournament has emphasized clear visual communication and a welcoming environment for Deaf and Hard of Hearing participants.'],
  ['What accessibility practices have been part of the event?', 'Past event information highlighted ASL-friendly communication, visual announcements, clear signage, and volunteers familiar with Deaf culture. Details may vary by event.'],
  ['Where can I find previous tournament results?', 'Visit the Tournament archive for historical results, medalist information, photos, and links to brackets and event coverage.'],
  ['How can I find out about future events?', 'This site currently has no future dates or contact channel to share. Check back here for updates when the community posts new information.'],
];

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | Deaf Midwest Pickleball`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);
}

function Header({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Deaf Midwest Pickleball home" onClick={() => setOpen(false)}>
            <img src={image('deaf-midwest-logo-150x150.png')} alt="" />
            <span>Deaf Midwest<br />Pickleball</span>
          </Link>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
            {open ? 'Close menu' : 'Menu'}
          </button>
          <nav id="primary-navigation" aria-label="Main navigation" className={`nav${open ? ' is-open' : ''}`}>
            {pages.map((page) => (
              <Link key={page.href} href={page.href} aria-current={current === page.href ? 'page' : undefined} onClick={() => setOpen(false)}>{page.label}</Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-brand"><img src={image('deaf-midwest-logo-150x150.png')} alt="" /><span>Deaf Midwest Pickleball</span></div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {pages.slice(1).map((page) => <Link key={page.href} href={page.href}>{page.label}</Link>)}
          </nav>
        </div>
        <div className="copyright">A community-led tournament celebrating Deaf culture, connection, and play across the Midwest.</div>
      </div>
    </footer>
  );
}

function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="page-hero"><div className="wrap"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div></section>;
}

function HomePage() {
  usePageMeta('2027 Kansas City Tournament', 'Join Deaf and Hard of Hearing pickleball players in Kansas City, June 18–20, 2027, for three days of competition and community.');
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow" style={{ color: '#f2cf43' }}>June 18–20, 2027 · Father’s Day Weekend</div>
            <h1>Kansas City,<br /><em>here we come!</em></h1>
            <p>We’re excited to bring the Deaf Midwest Pickleball community together at KC Pickleball Club in Kansas City, Missouri.</p>
            <div style={{ marginTop: 28 }}>
              <a className="button button-primary" href="#2027-tournament">See the weekend plan</a>
              <a className="button button-outline" href="https://www.facebook.com/reel/2999880847063795" target="_blank" rel="noreferrer">Share the announcement</a>
            </div>
          </div>
          <div className="hero-art">
            <img className="hero-photo" src={image('IMG_7803-300x225.jpg')} alt="Deaf Midwest players celebrate together at the 2025 tournament" />
            <div className="hero-stamp">PLAY<br />BELONG<br />CONNECT</div>
          </div>
        </div>
      </section>
      <div className="archive-banner">The June 26–28, 2026 Twin Cities tournament has concluded. <Link href="/tournament/">See the archive</Link></div>
      <main id="main-content">
        <section className="section">
          <div className="wrap intro-grid">
            <div><div className="eyebrow">More than the score</div><h2>A place to play, connect, and be seen.</h2></div>
            <div>
              <p className="section-intro">Deaf Midwest Pickleball is a community-built regional tournament where sport and Deaf culture belong together. Players bring their game; everyone brings something to the gathering.</p>
              <div className="feature-note">“A great time for everyone”—from first-time visitors to longtime competitors.</div>
              <p>Across tournaments, players have traveled from near and far to meet on court, cheer each other on, and build friendships that carry beyond the weekend.</p>
            </div>
          </div>
        </section>
        <section className="section tint" id="2027-tournament">
          <div className="wrap location">
            <div>
              <div className="eyebrow">Upcoming tournament · Kansas City</div>
              <h2>June 18–20, 2027</h2>
              <p><strong>KC Pickleball Club</strong><br />Kansas City, Missouri<br />Father’s Day Weekend</p>
              <h3>3 days. 3 ways to win!</h3>
              <ul>
                <li><strong>Friday:</strong> Deaf Team Competition (MLP format) with cash prizes</li>
                <li><strong>Saturday:</strong> Men’s &amp; Women’s Doubles</li>
                <li><strong>Sunday:</strong> Mixed Doubles</li>
              </ul>
              <p>All gender identities are welcome. No age brackets—just your game!</p>
              <p>More details are coming in early 2027. Mark your calendars, find your partners, and start training!</p>
              <p>Help us spread the word by sharing this post with your pickleball friends!</p>
              <p>
                <a className="button button-primary" href="mailto:kcdeafpickleball@gmail.com">Email the organizers</a>
                <a className="button" style={{ border: '1px solid #bcc8bf', marginLeft: 8 }} href="https://www.facebook.com/reel/2999880847063795" target="_blank" rel="noreferrer">Share the Facebook post</a>
              </p>
            </div>
            <img src={image('IMG_7803-300x225.jpg')} alt="Players celebrate together at a Deaf Midwest Pickleball tournament" />
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="eyebrow">A growing tradition</div><h2>Five chapters across the Midwest.</h2>
            <p className="section-intro">Since the first gathering in 2021, the tournament has traveled, grown, and made room for more of the community.</p>
            <div className="history-strip">
              <div><strong>2021</strong><span>Hoffman Estates, Illinois</span></div>
              <div><strong>2023</strong><span>Indianapolis, Indiana</span></div>
              <div><strong>2024</strong><span>Naperville, Illinois</span></div>
              <div><strong>2025</strong><span>St. Louis, Missouri</span></div>
              <div><strong>2026</strong><span>Twin Cities, Minnesota</span></div>
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap intro-grid">
            <div><div className="eyebrow">Find your way around</div><h2>Keep the community in view.</h2></div>
            <div><p>Look back at tournament results, learn how the event came together, or find answers to common questions.</p>
              <p><Link className="button button-primary" href="/about/">Meet the community</Link> <Link className="button" style={{ border: '1px solid #bcc8bf', marginLeft: 8 }} href="/faqs/">Read the FAQs</Link></p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function useLightbox() {
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);
  const overlay = active ? (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Expanded tournament photo" onClick={() => setActive(null)}>
      <button type="button" aria-label="Close expanded photo" onClick={() => setActive(null)}>×</button>
      <img src={active.src} alt={active.alt} onClick={(event) => event.stopPropagation()} />
    </div>
  ) : null;
  return { setActive, overlay };
}

function PhotoGrid({ photos, wide = false }: { photos: [string, string][]; wide?: boolean }) {
  const { setActive, overlay } = useLightbox();
  return <>
    <div className={`gallery${wide ? ' gallery-wide' : ''}`}>
      {photos.map(([file, alt]) => <figure key={file}>
        <button type="button" onClick={() => setActive({ src: image(file), alt })} aria-label={`Open photo: ${alt}`}>
          <img loading="lazy" src={image(file)} alt={alt} />
        </button>
        {alt && <figcaption>{alt}</figcaption>}
      </figure>)}
    </div>{overlay}
  </>;
}

function TournamentPage() {
  usePageMeta('Tournament archive', 'Tournament history, results, medalists, and photo galleries from Deaf Midwest Pickleball events around the Midwest.');
  const photos2024: [string, string][] = [
    ['2024-40-mixed-winners-1024x725.jpg', '2024 4.0 mixed fixed winners'],
    ['2024-35-mixed-winners-1024x725.jpg', '2024 3.5 mixed winners'],
    ['2024-30-mixed-winners-1024x725.jpg', '2024 3.0 mixed winners'],
    ['2024-rotating-winners-1024x725.jpg', '2024 rotating winners'],
    ['2024-35-rotating-winners-1024x725.jpg', '2024 3.5 rotating winners'],
    ['2024-30-rotating-winners-1024x725.jpg', '2024 3.0 rotating winners'],
  ];
  const medalists2021: [string, string][] = [
    ['competitive-winners-1024x768.jpg', 'Competitive division first place: Kevin Hall and Sean Trapp'],
    ['competitive-second-place-1024x768.jpg', 'Competitive division second place: Carlos Lopez and Wilson Velazquez'],
    ['competitive-third-place-768x1024.jpg', 'Competitive division third place: Jim Foulks and Peter Schultz'],
    ['recreational-medalists-1024x768.jpg', 'Recreational medalists: Chuck Hillis and Howard Virnig, Michael Goddard and Ron DeGrado, Don Arocho and Ryne Thorne'],
  ];
  const brackets2021: [string, string][] = [
    ['competitive-bracket-1024x768.jpg', '2021 competitive division bracket'],
    ['recreational-bracket-1024x768.jpg', '2021 recreational division bracket'],
  ];
  return <>
    <PageHero eyebrow="A record of the rallies" title="Tournament archive" description="Five gatherings. Four states. One community that keeps showing up for each other." />
    <main id="main-content" className="content wrap">
      <div className="event-card">
        <div><span className="pill">Completed event · Archive</span><h2>2026 · Twin Cities, Minnesota</h2><p>June 26–28, 2026 · Chip’s Pickleball Club, Eagan, Minnesota</p></div>
        <span aria-label="Event status">Past event</span>
      </div>
      <h2>Previous tournaments</h2>
      <table className="year-table"><thead><tr><th scope="col">Year</th><th scope="col">Location</th></tr></thead><tbody>
        <tr><td>2026</td><td>Saint Paul / Twin Cities, Minnesota</td></tr><tr><td>2025</td><td>St. Louis, Missouri</td></tr>
        <tr><td>2024</td><td>Naperville, Illinois</td></tr><tr><td>2023</td><td>Indianapolis, Indiana</td></tr>
        <tr><td>2022</td><td>No tournament listed</td></tr><tr><td>2021</td><td>Hoffman Estates, Illinois (Chicago area)</td></tr>
      </tbody></table>
      <section className="result-section">
        <span className="eyebrow">St. Louis · Missouri Pickleball Club, Fenton</span><h2>2025 Tournament Results</h2>
        <p>The 2025 tournament is in the books. Thank you to the committee—Christen Goltermann, Charlie Weir, Chas LeCrone, and others—for the work that brought everyone together.</p>
        <p><a href="https://docs.google.com/presentation/d/1JA_sLclFFgHoLnoFV3RRI-kunMmCl4YuPVYnIsUFvB4/present" target="_blank" rel="noreferrer">View the 2025 medal winners</a>. Congratulations to everyone who played.</p>
        <h3>Photo gallery</h3><PhotoGrid photos={recentPhotos} />
      </section>
      <section className="result-section">
        <span className="eyebrow">Naperville · Illinois</span><h2>2024 Tournament Results</h2>
        <p>Thank you to everyone who came to play at the fourth tournament. Players joined from across the Midwest and from states as far away as Arizona, New York, and Texas. The event took place June 29–30, 2024 at <a href="https://sureshotpickleball.com/" target="_blank" rel="noreferrer">Sureshot Pickleball</a> in Naperville.</p>
        <h3>Winners</h3><PhotoGrid photos={photos2024} wide />
      </section>
      <section className="result-section">
        <span className="eyebrow">Indianapolis · Indiana</span><h2>2023 Tournament Results</h2>
        <p>The second Deaf Midwest Pickleball Tournament took place August 12, 2023, at West Indy Racquet Club. 107 players signed up for men’s doubles, women’s doubles, and mixed doubles. It was a wonderful experience despite the heat, rain delays, and a false fire alarm.</p>
        <p>See <a href="https://pickleballbrackets.com/ptplg.aspx?eid=1f9a5638-4944-4927-b3f4-cd6c048ec73d" target="_blank" rel="noreferrer">medalists and participants on Pickleball Brackets</a>, or watch the <a href="https://www.facebook.com/793958674/videos/195671503496650/" target="_blank" rel="noreferrer">tournament livestream recording</a>, thanks to Indy Deaf Pickleball (Justin Perez, Sebastien Ianno, and Jake Schwall).</p>
        <p>With thanks to our sponsors: Heritage Interpreting, Indiana Relay, Selkirk, Gearbox, and Franklin.</p>
      </section>
      <section className="result-section">
        <span className="eyebrow">Hoffman Estates · Illinois</span><h2>2021 Tournament Results</h2>
        <p>The inaugural Deaf Midwest Pickleball Tournament was held June 19, 2021, in Hoffman Estates. Nearly 90 players took part in competitive and recreational groups. Congratulations to the winners—and thank you to everyone who played, helped, or came to watch.</p>
        <h3>Competitive medalists</h3>
        <PhotoGrid photos={medalists2021.slice(0, 3)} />
        <h3>Recreational medalists</h3>
        <p>From left to right: 2nd Place, Chuck Hillis and Howard Virnig; 1st Place, Michael Goddard and Ron DeGrado; 3rd Place, Don Arocho and Ryne Thorne.</p>
        <PhotoGrid photos={[medalists2021[3]]} />
        <h3>Brackets</h3><PhotoGrid photos={brackets2021} wide />
        <h3>Tournament photos</h3>
        <p>Rosemary Edwards took more than 300 photos of the event. <a href="https://1drv.ms/u/s!Alqd7fTp9kKDhhDmLTs0tHmasitI?e=YmEkO5" target="_blank" rel="noreferrer">Browse the photo collection</a>. More photos are available in <a href="https://photos.google.com/share/AF1QipOiW9uRXS3hBGqvRL1cmrJCou8sw_HATq-DIRVqNLD_yXg347u8ar2pKASXbbFgmg?key=RTEzbU1uVHRtaUtXbGRXaWhKX2JuYkF4dkVuNDh3" target="_blank" rel="noreferrer">another volunteer’s gallery</a>.</p>
      </section>
    </main>
  </>;
}

function AboutPage() {
  usePageMeta('About us', 'Learn about the community-led Deaf Midwest Pickleball Tournament, its mission, and the committees who made past events happen.');
  return <>
    <PageHero eyebrow="Built by the community" title="About us" description="A regional gathering shaped by Deaf and Hard of Hearing players, volunteers, families, and friends." />
    <main id="main-content" className="content wrap">
      <section className="intro-grid">
        <div><div className="eyebrow">Since 2021</div><h2>Sport is how we meet. Community is what we make.</h2></div>
        <div>
          <p>The Deaf Midwest Pickleball Tournament is an annual event bringing together Deaf and Hard of Hearing athletes from across the region. Established in 2021, the inaugural tournament took place in the Chicago area. Since then, the tournament has visited Indianapolis, Naperville, St. Louis, and the Twin Cities.</p>
          <p>Every edition is an opportunity to compete, connect, and make space for Deaf culture in sport. The tournament welcomes players of all skill levels and the people who come to support them.</p>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: 38 }}>
        <div className="eyebrow">What brings us together</div><h2>Our mission</h2>
        <ul><li>Promote pickleball within the Deaf community.</li><li>Provide an accessible and inclusive competitive environment.</li><li>Build connections and friendships through sport.</li></ul>
      </section>
      <section className="section tint" style={{ paddingTop: 48 }}>
        <div className="eyebrow">The people behind the gathering</div><h2>Committee history</h2>
        <p>We are grateful to everyone who has given their time and care to make these tournaments possible.</p>
        <div className="history-strip" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', rowGap: 24 }}>
          <div><strong>2026</strong><span>Jonathan Penny, Amanda Smith, and Colton Jannusch</span></div>
          <div><strong>2025</strong><span>Christen Goltermann, Charlie Weir, Chas LeCrone</span></div>
          <div><strong>2024</strong><span>June Prusak, Geno Cancio, Andy Foster, Julie Foulks</span></div>
          <div><strong>2023</strong><span>Andy Foster, Greg Gantt, Billy Schwall, Janet Schwall, Roger Kraft, Natalie Broderick, Katie Best, Curtis Sigafoose, Scott Bradach</span></div>
          <div><strong>2021</strong><span>Julie Foulks, June Prusak, Steve Trapp, Andy Foster, Jim Foulks, Roman Drymalski, Marika Kovacs, CJ DuBois, Darrick DuBois, Michael Maffucci</span></div>
        </div>
      </section>
      <section className="section">
        <div className="location">
          <div><div className="eyebrow">The spirit of the weekend</div><h2>Make room for every kind of connection.</h2><p>Competition matters. So does the conversation between games, the cheers from the sideline, and the chance to be with people who understand the value of visual communication and belonging.</p></div>
          <img src={image('IMG_7808-225x300.jpg')} alt="Players standing together on the podium at a Deaf Midwest Pickleball event" />
        </div>
      </section>
    </main>
  </>;
}

function FaqPage() {
  usePageMeta('FAQs', 'Answers about Deaf Midwest Pickleball, past events, accessibility, and the tournament archive.');
  return <>
    <PageHero eyebrow="Good to know" title="Frequently asked questions" description="A few helpful details about the tournament and the community behind it." />
    <main id="main-content" className="content wrap">
      <div className="faq-list">{faqItems.map(([question, answer]) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}</div>
      <section className="section" style={{ paddingBottom: 0 }}><div className="contact-panel">
        <div className="eyebrow">Looking back</div><h2>Find the full story in the archive.</h2><p>Historical results, photos, and links from past tournaments live together on the archive page.</p>
        <Link className="button button-primary" href="/tournament/">Visit tournament archive</Link>
      </div></section>
    </main>
  </>;
}

function ContactPage() {
  usePageMeta('Contact', 'Information about getting in touch with the Deaf Midwest Pickleball community.');
  return <>
    <PageHero eyebrow="Stay connected" title="Contact" description="The best parts of this community start with showing up for one another." />
    <main id="main-content" className="content wrap">
      <div className="contact-panel">
        <div className="eyebrow">Questions or want to get involved?</div>
        <h2>We’re glad you’re here.</h2>
        <p>The information currently available does not include a verified email address or an active contact form. We won’t send you to a form that doesn’t reach anyone.</p>
        <p>For now, explore the tournament archive and learn about the people and places that have shaped the Deaf Midwest Pickleball community.</p>
        <Link className="button button-primary" href="/about/">Learn about us</Link>
      </div>
      <p style={{ marginTop: 30 }}>See you on the courts.</p>
    </main>
  </>;
}

function NotFoundPage() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.');
  return <><PageHero eyebrow="Not found" title="That page isn’t here." description="The link may have moved. Find your way back to the community." /><main className="content wrap"><Link className="button button-primary" href="/">Return home</Link></main></>;
}

function App() {
  const [location] = useLocation();
  const path = location.replace(/\/+$/, '') || '/';
  let page;
  if (path === '/') page = <HomePage />;
  else if (path === '/tournament') page = <TournamentPage />;
  else if (path === '/about') page = <AboutPage />;
  else if (path === '/faqs') page = <FaqPage />;
  else if (path === '/contact') page = <ContactPage />;
  else page = <NotFoundPage />;
  return <><Header current={path === '/' ? '/' : `${path}/`} />{page}<Footer /></>;
}

export default App;
