import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { submitPartner } from '../api.js';
import Icon from '../components/Icon.jsx';
import NiceSelect from '../components/NiceSelect.jsx';
import { GMAIL_LINK, PARTNER_TYPES, SITE } from '../data.js';

const opts = (list) => list.map((label) => ({ label }));
const SPACES = opts(['1', '2', '3', '4 or more']);
const PROPERTY = opts(['Commercial building', 'Floor in a building', 'Independent house / villa', 'Under construction']);
const CONDITION = opts(['Bare shell', 'Warm shell (AC, lights, washrooms)', 'Fully furnished office', 'Already a coworking space']);
const MODEL = opts(['Not sure yet', 'Revenue share', 'Management agreement', 'Fixed lease']);
const REFER = opts(['1–10 seats', '10–50 seats', '50+ seats']);
const FACILITIES = ['Parking', 'Lift', 'Power backup', 'Central AC', 'Washrooms on the floor'];
const HINTS = {
  owner: 'e.g. parking, lease terms you prefer, photos you can share later',
  channel: 'e.g. the kind of clients you work with',
  corporate: 'e.g. private office or open seats, budget',
  supplier: 'Past clients, areas you serve',
  brand: 'Tell us about the event or brand idea',
};

// GSTIN: 2-digit state code, PAN (5 letters, 4 digits, 1 letter), entity number, 'Z', check character.
const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const mapsFor = (lat, lng) => `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;

const EMPTY = {
  name: '', company: '', phone: '', email: '', message: '', website: '',
  spaces: '1', area: '', capacity: '', floors: '', locality: '', propertyType: PROPERTY[0].label, condition: CONDITION[0].label,
  availableFrom: '', model: MODEL[0].label, referSeats: REFER[0].label, registration: '', teamSeats: '', fromWhen: '', offer: '',
  mapLink: '', gst: '', supplierAddress: '',
};
// Only the fields that belong to the chosen partner type are sent.
const FIELDS_FOR = {
  owner: ['spaces', 'area', 'capacity', 'floors', 'locality', 'mapLink', 'propertyType', 'condition', 'availableFrom', 'model'],
  channel: ['referSeats', 'registration'],
  corporate: ['teamSeats', 'fromWhen'],
  supplier: ['offer', 'gst', 'supplierAddress'],
  brand: [],
};

export default function PartnerEnquiry() {
  const [params] = useSearchParams();
  const start = PARTNER_TYPES.find((t) => t.id === params.get('type'))?.id || 'owner';
  const [type, setType] = useState(start);
  const [f, setF] = useState(EMPTY);
  const [fac, setFac] = useState([]);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');
  const [failMsg, setFailMsg] = useState('');
  const [locState, setLocState] = useState('');
  // Fills the Google Maps link with the visitor's current position (for owners standing at their property).
  function useMyLocation() {
    if (!navigator.geolocation) { setLocState('Your browser cannot share its location. Paste a Google Maps link instead.'); return; }
    setLocState('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      (pos) => { setF((x) => ({ ...x, mapLink: mapsFor(pos.coords.latitude, pos.coords.longitude) })); setLocState('Location added. Check it with “Open in Google Maps”.'); },
      () => setLocState('Could not get your location. Paste a Google Maps link instead.'),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  }
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const pick = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const chosen = PARTNER_TYPES.find((t) => t.id === type);

  async function onSubmit(e) {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Please enter your name';
    if (f.phone.replace(/\D/g, '').length < 10) er.phone = 'Please enter a valid phone number';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Please enter a valid email';
    if (type === 'supplier' && f.gst.trim() && !GSTIN.test(f.gst.trim().toUpperCase())) er.gst = 'Please enter a valid 15-character GST number';
    if (type === 'owner' && f.mapLink.trim() && !/^https?:\/\//i.test(f.mapLink.trim())) er.mapLink = 'Please paste a link that starts with https://';
    setErrors(er);
    if (Object.keys(er).length) { document.getElementById(`pe-${Object.keys(er)[0]}`)?.focus(); return; }
    const payload = { partnerType: chosen.title, name: f.name, company: f.company, phone: f.phone, email: f.email, message: f.message, website: f.website };
    FIELDS_FOR[type].forEach((k) => { payload[k] = f[k].trim(); });
    if (payload.gst) payload.gst = payload.gst.toUpperCase();
    if (type === 'owner' && fac.length) payload.facilities = fac.join(', ');
    setState('sending');
    try { await submitPartner(payload); setState('done'); window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) { setFailMsg(x.message); setState('error'); }
  }

  const input = (id, label, props = {}, hint) => (
    <div className="field">
      <label htmlFor={`pe-${id}`}>{label}</label>
      <input id={`pe-${id}`} value={f[id]} onChange={set(id)} aria-invalid={!!errors[id]} {...props} />
      {hint && <small className="pe-hint">{hint}</small>}
      {errors[id] && <span className="err">{errors[id]}</span>}
    </div>
  );
  const select = (id, label, options) => <div className="field"><NiceSelect id={`pe-${id}`} label={label} options={options} value={f[id]} onChange={pick(id)} /></div>;

  return (
    <section className="pe">
      <div className="container pe-in">
        <aside className="pe-side">
          <div className="crumb crumb-dark"><Link to="/">Home</Link> / <Link to="/partners">Partners</Link> / Enquiry</div>
          <span className="pt-kicker">Partner enquiry</span>
          <h1>Tell us about your space or business</h1>
          <p>It takes about two minutes. The more you share, the faster we can come back with a plan.</p>
          <h2>What happens next</h2>
          <ol>
            <li><b>1</b>Our partnerships team reads your details</li>
            <li><b>2</b>We call you within 2 working days</li>
            <li><b>3</b>For spaces, we book a site visit</li>
          </ol>
          <div className="pe-contact">
            <span>Prefer to talk? <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></span>
            <a href={GMAIL_LINK} target="_blank" rel="noreferrer">{SITE.email}</a>
          </div>
        </aside>

        {state === 'done' ? (
          <div className="pe-form pe-done" role="status">
            <span className="icbox"><Icon name="check" size={28} /></span>
            <h2>Thank you, {f.name.split(' ')[0]}!</h2>
            <p>We have your partner enquiry and sent a confirmation to <b>{f.email}</b>. Our partnerships team will call you within 2 working days.</p>
            <Link to="/partners" className="btn btn-outline">Back to Partners</Link>
          </div>
        ) : (
          <form className="pe-form" onSubmit={onSubmit} noValidate>
            <fieldset>
              <legend>1 · I want to partner as</legend>
              <div className="pe-types">
                {PARTNER_TYPES.map((t) => (
                  <button key={t.id} type="button" aria-pressed={t.id === type} className={t.id === type ? 'is-on' : ''} onClick={() => setType(t.id)}>
                    <Icon name={t.icon} size={18} />{t.title}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>2 · Your details</legend>
              <div className="pe-grid">
                {input('name', 'Full name', { autoComplete: 'name', placeholder: 'Your name' })}
                {input('company', type === 'owner' ? 'Company / owner name' : 'Company', { autoComplete: 'organization', placeholder: type === 'owner' ? 'Company or property owner' : 'Company name' })}
                {input('phone', 'Phone', { type: 'tel', autoComplete: 'tel', placeholder: '+91' })}
                {input('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
              </div>
            </fieldset>

            {type === 'owner' && (
              <fieldset className="pe-box">
                <legend>3 · About your space</legend>
                <div className="pe-grid pe-grid3">
                  {select('spaces', 'How many spaces / properties?', SPACES)}
                  {input('area', 'Total area (sq ft)', { inputMode: 'numeric', placeholder: 'e.g. 5000' }, 'Carpet area, approximate is fine')}
                  {input('capacity', 'Seats it can hold', { inputMode: 'numeric', placeholder: 'e.g. 80' }, 'Not sure? Leave blank, we’ll estimate')}
                  {input('floors', 'Floors available', { placeholder: 'e.g. 2nd and 3rd floor' })}
                  {input('locality', 'Area / locality', { placeholder: 'e.g. Race Course, Coimbatore' })}
                  <div className="field pe-map">
                    <label htmlFor="pe-mapLink">Google Maps location</label>
                    <input id="pe-mapLink" type="url" inputMode="url" value={f.mapLink} onChange={set('mapLink')} aria-invalid={!!errors.mapLink} placeholder="Paste the Google Maps link of the property" />
                    <div className="pe-map-btns">
                      <button type="button" className="btn btn-outline btn-sm" onClick={useMyLocation}><Icon name="pin" size={16} /> Use my current location</button>
                      <a className="btn btn-outline btn-sm" href={f.mapLink && /^https?:\/\//i.test(f.mapLink) ? f.mapLink : `https://www.google.com/maps/search/${encodeURIComponent(f.locality || 'Coimbatore')}`} target="_blank" rel="noreferrer"><Icon name="arrowUR" size={16} /> Open in Google Maps</a>
                    </div>
                    <small className="pe-hint" aria-live="polite">{locState || 'In Google Maps, tap the property, then Share › Copy link, and paste it here.'}</small>
                    {errors.mapLink && <span className="err">{errors.mapLink}</span>}
                  </div>
                  {select('propertyType', 'Property type', PROPERTY)}
                  {select('condition', 'Current condition', CONDITION)}
                  {input('availableFrom', 'Available from', { type: 'month' })}
                  {select('model', 'Preferred model', MODEL)}
                </div>
                <div className="pe-checks" role="group" aria-labelledby="pe-fac">
                  <span id="pe-fac" className="field-label">Facilities already there</span>
                  <div>
                    {FACILITIES.map((x) => (
                      <label key={x}><input type="checkbox" checked={fac.includes(x)} onChange={(e) => setFac((l) => (e.target.checked ? [...l, x] : l.filter((y) => y !== x)))} />{x}</label>
                    ))}
                  </div>
                </div>
              </fieldset>
            )}
            {type === 'channel' && (
              <fieldset className="pe-box">
                <legend>3 · About your clients</legend>
                <div className="pe-grid">
                  {select('referSeats', 'Seats you can refer a month', REFER)}
                  {input('registration', 'RERA / firm registration (optional)', { placeholder: 'Number' })}
                </div>
              </fieldset>
            )}
            {type === 'corporate' && (
              <fieldset className="pe-box">
                <legend>3 · About your team</legend>
                <div className="pe-grid">
                  {input('teamSeats', 'Seats needed', { inputMode: 'numeric', placeholder: 'e.g. 12' })}
                  {input('fromWhen', 'From when', { type: 'month' })}
                </div>
              </fieldset>
            )}
            {type === 'supplier' && (
              <fieldset className="pe-box">
                <legend>3 · What you supply</legend>
                {input('offer', 'Products or services', { placeholder: 'e.g. office furniture, housekeeping' })}
                <div className="pe-grid">
                  {input('gst', 'GST number', { placeholder: '33ABCDE1234F1Z5', maxLength: 15, autoCapitalize: 'characters', style: { textTransform: 'uppercase' } }, 'Optional, 15 characters')}
                  {input('supplierAddress', 'Business address', { autoComplete: 'street-address', placeholder: 'Door no., street, area, city, PIN' })}
                </div>
              </fieldset>
            )}

            <div className="field">
              <label htmlFor="pe-message">Anything else we should know?</label>
              <textarea id="pe-message" rows="4" value={f.message} onChange={set('message')} placeholder={HINTS[type]} />
            </div>
            <div className="hp" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></div>

            <div className="pe-submit">
              <p>We only use these details to discuss a partnership with you.</p>
              <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send partner enquiry'}</button>
            </div>
            {state === 'error' && <p className="err" role="alert">{failMsg || 'Something went wrong.'} You can also call us on {SITE.phone}.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
