import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV, PARTNER_MENU, SITE, WORKSPACE_MENU } from '../data.js';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

// The dropdown menus in the header: Workspaces (two columns with notes) and Partners (a short list).
const MENUS = {
  ws: { items: WORKSPACE_MENU, className: '' },
  partners: { items: PARTNER_MENU, className: 'dd-list', heading: 'Partnerships' },
};

function Dropdown({ label, menu }) {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    const off = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', off);
    return () => document.removeEventListener('click', off);
  }, []);
  const { items, className, heading } = MENUS[menu];
  const active = items.some((m) => m.to.split('#')[0] === pathname) || (menu === 'partners' && pathname.startsWith('/partner'));
  return (
    <div className={`nav-dd ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className={active ? 'active' : ''} aria-expanded={open} onClick={() => setOpen(!open)}>
        {label} <Icon name="down" size={16} />
      </button>
      <div className={`dd ${className}`} role="menu">
        {heading && <span className="dd-head">{heading}</span>}
        {items.map((m) => (
          <Link key={m.to} to={m.to} className="dd-item" role="menuitem" onClick={() => setOpen(false)}>
            <span className="dd-ic"><Icon name={m.icon} size={20} /></span>
            <span><b>{m.title}</b><small>{m.text}</small></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

// Menu links; the header puts the first items left of the logo and the rest on the right.
function Nav({ items }) {
  return (
    <nav className="nav" aria-label="Main">
      {items.map((n) => n.menu ? (
        <Dropdown key={n.menu} label={n.label} menu={n.menu} />
      ) : (
        <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive ? 'active' : '')}>{n.label}</NavLink>
      ))}
    </nav>
  );
}

function MobileMenu({ open }) {
  if (!open) return null;
  const links = NAV.filter((n) => !n.menu);
  return (
    <div className="mnav">
      <Link to={links[0].to}>{links[0].label}</Link>
      <div className="mnav-group">
        <span>Workspace</span>
        {WORKSPACE_MENU.map((m) => <Link key={m.to} to={m.to}><Icon name={m.icon} size={18} />{m.title}</Link>)}
      </div>
      {links.slice(1).map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
      <div className="mnav-group">
        <span>Partners</span>
        {PARTNER_MENU.map((m) => <Link key={m.to} to={m.to}><Icon name={m.icon} size={18} />{m.title}</Link>)}
      </div>
      <Link to="/contact" className="btn btn-primary">Get in touch</Link>
    </div>
  );
}

// Header: Home, About, Amenities and Partners on the left, logo centred, Workspaces + FAQ + "Get in touch" on the right.
export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`hd hd3 ${open ? 'is-open' : ''}`}>
      <div className="hd-bar">
        <div className="container hd-in">
          <Nav items={NAV.slice(0, 4)} />
          <Link to="/" className="hd-logo" title={`${SITE.name} home`}><Logo size={44} tone="original" /></Link>
          <div className="hd-right">
            <Nav items={NAV.slice(4)} />
            <Link to="/contact" className="btn btn-primary btn-sm">Get in touch</Link>
            <button className="burger" type="button" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
          </div>
        </div>
        <MobileMenu open={open} />
      </div>
    </header>
  );
}
