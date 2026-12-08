import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { LOCATIONS, PARTNER_FORM, PARTNER_TYPES, SITE, directionsFor } from '../data.js';

const IMG = '/images/partners/';
const formFor = (id) => `${PARTNER_FORM}?type=${id}`;
const VISIT = '/contact?type=Book a tour';
const tel = `tel:${SITE.phone.replace(/\s/g, '')}`;

const STATS = [['02', 'Spaces running'], ['80', 'Seats'], ['10', 'Private offices']];
const TRUST = [['1', 'written agreement for everything'], ['12', 'monthly statements a year']];
const TYPE_IMG = { owner: 'owners-card', channel: 'channel', corporate: 'corporate', supplier: 'suppliers', brand: 'events' };
const GALLERY = [
  ['window-workspace', 'Window-side workspace'], ['lounge', 'Members’ lounge'], ['open-workspace', 'Open workspace'],
  ['office-suites', 'Private office suites'], ['breakout', 'Breakout lounge'],
];
const MODELS = [
  // ['Revenue share', 'We share what the space earns every month. You earn more as seats fill, with full monthly statements.'],
  ['Management agreement', 'You invest in the space, we run it for a fee with our brand, sales and operations team.', true],
  ['Fixed lease', 'A fixed monthly rent on a long-term agreement, whatever the occupancy. Predictable from day one.'],
];
const PROMISES = [
  ['Payouts on a fixed date', 'Your share or rent is paid on the same date every month.'],
  ['Open books', 'Monthly statements of occupancy and income for revenue-share partners.'],
  ['Your property, cared for', 'Housekeeping, maintenance and security handled by our team.'],
  ['One named manager', 'A single person who answers your calls, not a helpline.'],
  ['Clear exit terms', 'Notice periods and hand-back condition agreed on day one.'],
  ['Compliance handled', 'Licences, fire safety and statutory checks kept up to date.'],
];
// Add real quotes here ({ quote, name, role }); the section stays hidden while this list is empty.
const QUOTES = [];
const STEPS = [
  ['Tell us about you', 'Fill in the partner form: your space, clients or service.'],
  ['We visit and assess', 'We call within 2 working days and visit your site.'],
  ['Agree the plan', 'Layout, model and timeline, written into one agreement.'],
  ['Open and grow', 'We fit out, launch and fill the space together.'],
];
const FAQ = [
  ['What size of space do you look for?', 'Spaces in good commercial areas of Coimbatore, with parking and easy access. Tell us about yours and we will tell you honestly whether it fits.'],
  ['Who pays for the fit-out?', 'It depends on the model you choose. Who pays for what is agreed up front and written into the agreement.'],
  ['How long are the agreements?', 'It depends on the model and the space. We agree the term, lock-in and notice period with you before anything is signed.'],
  ['How do channel partners get paid?', 'You earn a referral fee on every deal that closes. We share the amount and when it is paid when you sign up as a partner.'],
];

// Scrolls to the section named in the address (/partners#suppliers), also when a menu link changes only the #.
function useScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    return () => window.clearTimeout(t);
  }, [hash]);
}

const Kicker = ({ children, light }) => <p className={`pt-k ${light ? 'is-light' : ''}`}>{children}</p>;

export default function Partners() {
  useScrollToHash();
  return (
    <>
      <section className="pt-hero">
        <img className="pt-bg" src={`${IMG}hero.jpg`} alt="" aria-hidden="true" fetchpriority="high" />
        <div className="container pt-hero-in">
          <div className="crumb"><Link to="/">Home</Link> / Partners</div>
          <Kicker light>Partner with Lemoria</Kicker>
          <h1>Let’s build Coimbatore’s finest workspaces, <em>together.</em></h1>
          <p>For property owners, brokers, suppliers and brands who want to grow with a premium workspace name.</p>
          <div className="btns">
            <Link to={PARTNER_FORM} className="btn btn-primary">Become a partner</Link>
            <Link to={VISIT} className="btn pt-btn-ghost">Book a site visit</Link>
          </div>
        </div>
      </section>
      <div className="container"><div className="pt-stats">{STATS.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div></div>

      <section className="pt-trust">
        <div className="container pt-trust-in">{TRUST.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
      </section>

      <section className="pt-sec" id="ways">
        <div className="container">
          <Kicker>Ways to partner</Kicker>
          <h2>Five ways to grow with us</h2>
          <div className="pt-types">
            {PARTNER_TYPES.map((t) => (
              <Link key={t.id} id={t.id === 'owner' ? undefined : t.anchor} to={t.id === 'owner' ? `#${t.anchor}` : formFor(t.id)} className={`pt-type ${t.featured ? 'is-featured' : ''}`}>
                <img src={`${IMG}${TYPE_IMG[t.id]}.jpg`} alt="" loading="lazy" width="400" height="170" />
                <span className="pt-type-body">
                  <span className="pt-type-name">{t.menu}</span>
                  <span className="pt-type-text">{t.text}</span>
                  <span className="pt-type-more">{t.id === 'owner' ? 'See the models' : 'Partner with us'} <Icon name="arrow" size={16} /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-sec pt-soft">
        <div className="container">
          <div className="pt-head-row">
            <div><Kicker>See what we build</Kicker><h2>Designed and run the Lemoria way</h2></div>
            <Link to={VISIT} className="btn btn-outline">Book a walk-through</Link>
          </div>
          <div className="pt-strip">
            {GALLERY.map(([f, c]) => <figure key={f}><img src={`${IMG}${f}.jpg`} alt={c} loading="lazy" width="350" height="380" /><figcaption>{c}</figcaption></figure>)}
          </div>
        </div>
      </section>

      <section className="pt-sec" id="space-owners">
        <div className="container pt-owners">
          <div className="pt-owners-photo">
            <img src={`${IMG}building.jpg`} alt="A commercial office building" loading="lazy" />
            <div><p className="serif">You keep the building.</p><p>We design, fit out, fill and run it.</p></div>
          </div>
          <div className="pt-owners-copy">
            <Kicker>For space owners</Kicker>
            <h2>Choose how we work together</h2>
            <div className="pt-models">
              {MODELS.map(([n, p, popular]) => (
                <div key={n} className={`pt-model ${popular ? 'is-dark' : ''}`}>
                  <h3>{n}{popular && <small>Popular</small>}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <div className="pt-owner-btns">
              <Link to={formFor('owner')} className="btn btn-primary">Tell us about your space</Link>
              {/* directions to our running space (Lemoria Central), for owners who want to see one first */}
              <a href={directionsFor(LOCATIONS.find((l) => l.status === 'open') || LOCATIONS[0])} target="_blank" rel="noreferrer" className="btn btn-outline"><Icon name="pin" size={18} /> Get directions</a>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-sec">
        <div className="container pt-promise">
          <div className="pt-seal">
            <svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="Signed agreement seal"><circle cx="110" cy="110" r="100" fill="none" stroke="#B5873A" strokeWidth="3" /><circle cx="110" cy="110" r="86" fill="none" stroke="#B5873A" strokeWidth="1" strokeDasharray="4 5" /><path d="M72 112l26 26 50-56" fill="none" stroke="#946B2C" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><text x="110" y="186" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700" letterSpacing="3" fill="#75561C">IN WRITING</text><text x="110" y="46" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700" letterSpacing="3" fill="#75561C">LEMORIA</text></svg>
            <h2>Our promises, signed</h2>
            <p>Every point below goes into your agreement.</p>
          </div>
          <ol className="pt-promise-list">
            {PROMISES.map(([h, p], i) => <li key={h}><span className="serif">0{i + 1}</span><span><b>{h}</b><span>{p}</span></span></li>)}
          </ol>
        </div>
      </section>

      {QUOTES.length > 0 && (
        <section className="pt-sec pt-dark">
          <div className="container">
            <Kicker light>What people say</Kicker>
            <h2>Trusted by the teams who work here</h2>
            <div className="pt-quotes">
              {QUOTES.map((q) => (
                <figure key={q.name}>
                  <svg width="34" height="26" viewBox="0 0 34 26" fill="#B5873A" aria-hidden="true"><path d="M0 26V15C0 6 5 1 13 0l1 4c-5 1-7 4-7 9h6v13zm20 0V15c0-9 5-14 13-15l1 4c-5 1-7 4-7 9h6v13z" /></svg>
                  <blockquote className="serif">{q.quote}</blockquote>
                  <figcaption><b>{q.name}</b> · {q.role}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pt-visit">
        <img className="pt-bg" src={`${IMG}visit.jpg`} alt="" aria-hidden="true" loading="lazy" />
        <div className="container pt-visit-in">
          <div className="pt-visit-card">
            <Kicker>See it before you sign</Kicker>
            <h2>Visit a running Lemoria space</h2>
            <p>Walk through Lemoria Central, meet members and ask anything.</p>
            <a className="pt-contact" href={tel}>
              <span className="pt-contact-ic"><Icon name="phone" size={22} /></span>
              <span><b>Partnerships team</b>{SITE.phone}</span>
            </a>
            <Link to={VISIT} className="btn btn-primary">Book a site visit</Link>
          </div>
        </div>
      </section>

      <section className="pt-sec">
        <div className="container pt-center">
          <Kicker>How it works</Kicker>
          <h2>From first call to opening day</h2>
          <ol className="pt-steps">
            {STEPS.map(([h, p], i) => <li key={h}><span>0{i + 1}</span><h3>{h}</h3><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="pt-sec pt-faq-sec">
        <div className="container pt-faq">
          <Kicker>Questions partners ask</Kicker>
          <h2>Straight answers</h2>
          {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="pt-cta">
        <img className="pt-bg" src={`${IMG}cta.jpg`} alt="" aria-hidden="true" loading="lazy" />
        <div className="container pt-cta-in">
          <h2>Have a space, a client or an idea?</h2>
          <p>Tell us in two minutes. We reply within two working days.</p>
          <div className="btns">
            <Link to={PARTNER_FORM} className="btn btn-primary">Become a partner</Link>
            <a href={tel} className="btn pt-btn-ghost">Call {SITE.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
