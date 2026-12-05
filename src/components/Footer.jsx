import { Link } from 'react-router-dom';
import { GMAIL_LINK, MAP_LINK, PARTNER_MENU, SITE, WORKSPACE_MENU } from '../data.js';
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
              <Logo size={44} tone="original" />
              <p>Premium coworking and managed offices on Gandhipuram, Coimbatore.</p>
              <p className="ft-hours"><Icon name="clock" size={16} />{SITE.hours}</p>
            </div>
            <div><h2 className="ft-h">Workspaces</h2>{WORKSPACE_MENU.slice(0, 5).map((m) => <Link key={m.to} to={m.to}>{m.title}</Link>)}</div>
            <div><h2 className="ft-h">Lemoria Luxe</h2><Link to="/about">About</Link><Link to="/amenities">Amenities</Link>
            {/* <Link to="/plans">Plans</Link>
            <Link to="/gallery">Gallery</Link> */}
            <Link to="/faq">FAQ</Link></div>
            <div><h2 className="ft-h">Partnerships</h2>{PARTNER_MENU.filter((m) => m.title !== 'Corporate teams').map((m) => <Link key={m.to} to={m.to}>{m.title}</Link>)}</div>
            <div><h2 className="ft-h">Help</h2><Link to="/contact">Contact</Link><Link to="/book">Book online</Link><a href="#">Privacy policy</a></div>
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
              {/* TODO: add the real social media links */}
              <a href="#" aria-label="Instagram"><Icon name="insta" size={18} /></a>
              <a href="#" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
              <a href="#" aria-label="Facebook"><Icon name="facebook" size={18} /></a>
            </div>
        </div>
      </div>
    </footer>
    </>
  );
}
