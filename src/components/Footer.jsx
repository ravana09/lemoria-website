import { Link } from 'react-router-dom';
import { GMAIL_LINK, MAP_LINK, PARTNER_MENU, SITE, WA_LINK, WORKSPACE_MENU } from '../data.js';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import FooterArt from './FooterArt.jsx';

const tel = `tel:${SITE.phone.replace(/\s/g, '')}`;
const year = new Date().getFullYear();

// Line-art illustration on white, then the dark footer: brand + 5 link columns, copyright and social links.
export default function Footer() {
  return (
    <>
      <div className="ft-art"><FooterArt /></div>
      <footer className="ft ft2">
        <div className="container">
          <div className="ft-grid">
            <div className="ft-brand">
              <Logo size={58} tone="original" stacked />
              <p>Premium coworking and managed offices on Gandhipuram, Coimbatore.</p>
              <p className="ft-hours"><Icon name="clock" size={16} />{SITE.hours}</p>
            </div>
            <div><h2 className="ft-h">Workspaces</h2>{WORKSPACE_MENU.slice(0, 5).map((m) => <Link key={m.to} to={m.to}>{m.title}</Link>)}</div>
            <div><h2 className="ft-h">Lemoria Luxe</h2><Link to="/about">About</Link><Link to="/amenities">Amenities</Link>
            {/* <Link to="/plans">Plans</Link>
            <Link to="/gallery">Gallery</Link> */}
            <Link to="/faq">FAQ</Link></div>
            <div><h2 className="ft-h">Partnerships</h2>{PARTNER_MENU.filter((m) => m.title !== 'Corporate teams').map((m) => <Link key={m.to} to={m.to}>{m.title}</Link>)}</div>
            <div><h2 className="ft-h">Help</h2><Link to="/contact">Contact</Link><Link to="/book">Book online</Link><Link to="/privacy-policy">Privacy policy</Link></div>
            <div className="f-contact">
              <h2 className="ft-h">Contact</h2>
              <a href={tel} aria-label={`Call ${SITE.phone}`}><Icon name="phone" size={16} />{SITE.phone}</a>
              <a href={GMAIL_LINK} target="_blank" rel="noreferrer" aria-label={`Email ${SITE.email} in Gmail`}><Icon name="mail" size={16} />{SITE.email}</a>
              <a href={MAP_LINK} target="_blank" rel="noreferrer" aria-label="Open our location in Google Maps"><Icon name="pin" size={16} />{SITE.address}</a>
            </div>
          </div>
          <div className="f-bottom">
            <span>Copyright © {year} {SITE.name}. All rights reserved.</span>
            <div className="social">
              <a href={GMAIL_LINK} target="_blank" rel="noreferrer" aria-label={`Email ${SITE.email}`}><Icon name="mail" size={18} /></a>
              <a href={tel} aria-label={`Call ${SITE.phone}`}><Icon name="phone" size={18} /></a>
              <a href={WA_LINK} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Icon name="whatsapp" size={18} /></a>
            </div>
        </div>
      </div>
    </footer>
    </>
  );
}
