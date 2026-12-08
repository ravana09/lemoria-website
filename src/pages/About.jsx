import { useState } from 'react';
import { Link } from 'react-router-dom';
import Img from '../components/Img.jsx';
import Icon from '../components/Icon.jsx';
import { ArtBanner, CtaBand, Head, Num } from '../components/Blocks.jsx';
import { TeamArt } from '../components/Illustrations.jsx';
import PlacesMap from '../components/PlacesMap.jsx';
import { ABOUT, HOME, IMG, LOCATIONS, directionsFor } from '../data.js';

const STATUS = { open: 'Now open', full: 'Seats full', soon: 'Opening soon' };
const COUNT = ['One space', 'Two spaces', 'Three spaces', 'Four spaces'][LOCATIONS.length - 1] || `${LOCATIONS.length} spaces`;
const SPACES_TITLE = `${COUNT} in Coimbatore`;

const FACTS = HOME.stats.slice(0, 3);
const MV = [
  { label: 'Our mission', text: ABOUT.mission, icon: 'arrowUR' },
  { label: 'Our vision', text: ABOUT.vision, icon: 'star' },
];

export default function About() {
  return (
    <>
      {/* Illustrated banner */}
      <ArtBanner crumb="About" title="About Lemoria Luxe" art={TeamArt}
        text="Premium coworking and managed offices on Gandhipuram, Coimbatore. A calm, beautifully finished place for founders, professionals and growing teams.">
        <Link to="/contact" className="btn btn-primary">Get in touch</Link>
      </ArtBanner>

      {/* Our story: heading on the left; words and key figures on the right */}
      <section className="section" id="sec-story">
        <div className="container abs4-in">
          <Head eyebrow="Our story" title="A workplace worthy of your ambition" />
          <div>
            {ABOUT.story.map((p) => <p className="sp-p" key={p.slice(0, 24)}>{p}</p>)}
            <ul className="abs4-facts">{FACTS.map((f) => <li key={f.l}><b><Num n={f.n} /></b><span>{f.l}</span></li>)}</ul>
          </div>
        </div>
      </section>

      {/* Mission & vision: office photo behind two cards */}
      <section className="abm4" id="sec-mv">
        <Img src={IMG.offices} alt="" sizes="100vw" className="abm4-bg" />
        <div className="abm4-shade" />
        <div className="container abm4-in">
          {MV.map((m) => <div className="abm4-card" key={m.label}><span className="icbox"><Icon name={m.icon} size={22} /></span><h3>{m.label}</h3><p>{m.text}</p></div>)}
        </div>
      </section>

      {/* Find us (previous design): both spaces beside the map; choosing a space moves the map there */}
      {/* <FindUs /> */}

      {/* Find us: one wide row per space, with its own Get directions button */}
      <FindUsRows />

      <CtaBand />
    </>
  );
}

function FindUs() {
  const [active, setActive] = useState(0);
  return (
    <section className="section" id="sec-find">
      <div className="container ab-loc">
        <div>
          <Head eyebrow="Find us" title={SPACES_TITLE} />
          <div className="ab-places">
            {LOCATIONS.map((p, i) => (
              <div key={p.id} className={`ab-place ${i === active ? 'is-on' : ''}`}>
                <button type="button" className="ab-place-head" aria-pressed={i === active} onClick={() => setActive(i)}>
                  <span><b>{p.name}</b><small>{p.area}</small></span>
                  <span className={`pl-status is-${p.status}`}><i aria-hidden="true" />{STATUS[p.status]}</span>
                </button>
                <ul className="info-list">
                  <li><span className="icbox"><Icon name="pin" size={20} /></span><div><small>Address</small><span>{p.address}</span></div></li>
                  {p.hours && <li><span className="icbox"><Icon name="clock" size={20} /></span><div><small>Open</small><span>{p.hours}</span></div></li>}
                </ul>
                <a className="btn btn-outline" href={directionsFor(p)} target="_blank" rel="noreferrer"><Icon name="pin" size={18} /> Get directions</a>
              </div>
            ))}
          </div>
        </div>
        <PlacesMap places={LOCATIONS} active={active} className="ab-map" />
      </div>
    </section>
  );
}

function FindUsRows() {
  return (
    <section className="section" id="sec-find">
      <div className="container">
        <Head eyebrow="Find us" title={SPACES_TITLE} />
        <div className="ab-rows">
          {LOCATIONS.map((p, i) => (
            <div key={p.id} className="ab-row">
              <span className="ab-row-n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{p.name}</h3>
                <p className="ab-row-area">{p.area} <span className={`pl-status is-${p.status}`}><i aria-hidden="true" />{STATUS[p.status]}</span></p>
              </div>
              <p className="ab-row-addr">{p.address}{p.hours && <small>{p.hours}</small>}</p>
              <a className="btn btn-primary" href={directionsFor(p)} target="_blank" rel="noreferrer"><Icon name="pin" size={18} /> Get directions</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
