import { Link } from 'react-router-dom';
import { GMAIL_LINK, SITE } from '../data.js';

const UPDATED = '7 December 2026';
const tel = `tel:${SITE.phone.replace(/\s/g, '')}`;
const Mail = () => <a href={GMAIL_LINK} target="_blank" rel="noreferrer">{SITE.email}</a>;

// Each section: [anchor, heading, body]
const SECTIONS = [
  ['about', 'About this policy', <>
    <p>This policy explains how {SITE.name} (“Lemoria”, “we”, “us”) collects, uses and protects personal information when you visit this website, send us an enquiry, book a seat or room, or contact us about a partnership.</p>
    <p>We follow the Information Technology Act, 2000 and its rules, and the Digital Personal Data Protection Act, 2023 as it applies. By using this website or sending us your details, you agree to this policy.</p>
  </>],
  ['collect', 'Information we collect', <>
    <p>We only collect what you choose to give us through our forms, by phone, on WhatsApp or by email. Depending on the form, this can include:</p>
    <ul>
      <li><b>Contact details:</b> your name, phone number, email address and company name.</li>
      <li><b>Workspace needs:</b> the space you are interested in, number of seats, preferred dates and times, and your message.</li>
      <li><b>Partner details:</b> for partnership enquiries, details about your property (location, area, floors, condition, facilities), your clients or your services.</li>
      <li><b>Technical information:</b> our hosting server keeps standard logs (such as IP address, browser type and pages requested) to keep the website secure and working.</li>
    </ul>
    <p>We do not ask for passwords, card numbers or bank details on this website.</p>
  </>],
  ['use', 'How we use your information', <>
    <ul>
      <li>To reply to your enquiry, arrange a tour or site visit, and confirm bookings.</li>
      <li>To prepare quotes, agreements and invoices if you become a member or partner.</li>
      <li>To send you a confirmation email when you submit a form.</li>
      <li>To share updates or offers about Lemoria, only if you have asked us to. You can opt out at any time.</li>
      <li>To keep our website and services safe, and to meet legal and tax requirements.</li>
    </ul>
  </>],
  ['cookies', 'Cookies', <>
    <p>This website does not use advertising or tracking cookies of its own. Some pages show content from other services, such as Google Maps for our location and Google Fonts for text styles. These services may set their own cookies or collect technical data under their own privacy policies.</p>
    <p>You can block or delete cookies in your browser settings. The website will still work, though embedded maps may not load.</p>
  </>],
  ['share', 'Sharing your information', <>
    <p>We do not sell, rent or trade your personal information. We share it only:</p>
    <ul>
      <li>with service providers who help us run the website and send emails (for example our hosting and email provider), and only for that purpose;</li>
      <li>within the Lemoria team handling your enquiry, booking or partnership;</li>
      <li>when the law, a court or a government authority requires it.</li>
    </ul>
  </>],
  ['links', 'Links to other websites', <>
    <p>Our website links to other services such as WhatsApp, Google Maps and social media. Once you leave our website, their privacy policies apply. We are not responsible for how they handle your information.</p>
  </>],
  ['security', 'Keeping your information safe', <>
    <p>Our website uses a secure (HTTPS) connection. We limit access to your information to the people who need it and take reasonable technical and organisational steps to protect it. No method of sending data over the internet is completely secure, but we work to protect your information and act quickly if anything goes wrong.</p>
  </>],
  ['keep', 'How long we keep it', <>
    <p>We keep enquiry details for as long as needed to answer you and follow up. Member and partner records are kept for the length of the agreement and afterwards for as long as the law requires (for example for tax and accounts). After that, we delete or anonymise them.</p>
  </>],
  ['rights', 'Your choices and rights', <>
    <p>You can ask us to:</p>
    <ul>
      <li>tell you what personal information we hold about you;</li>
      <li>correct or update it;</li>
      <li>delete it, where we do not need to keep it by law;</li>
      <li>stop sending you updates or offers.</li>
    </ul>
    <p>Email <Mail /> and we will respond within a reasonable time.</p>
  </>],
  ['children', 'Children', <>
    <p>Our services are for businesses and working professionals. We do not knowingly collect information from anyone under 18.</p>
  </>],
  ['changes', 'Changes to this policy', <>
    <p>We may update this policy from time to time. The latest version is always on this page, with the date it was last updated.</p>
  </>],
  ['contact', 'Questions and grievances', <>
    <p>If you have a question or concern about your personal information, please contact us:</p>
    <address>
      <b>{SITE.name}</b><br />
      {SITE.address}<br />
      Email: <Mail /><br />
      Phone: <a href={tel}>{SITE.phone}</a>
    </address>
    <p>We aim to acknowledge every grievance within 48 hours and resolve it within 30 days.</p>
  </>],
];

export default function Privacy() {
  return (
    <>
      <section className="pp-hero">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link> / Privacy policy</div>
          <h1>Privacy policy</h1>
          <p>Last updated: {UPDATED}</p>
        </div>
      </section>
      <section className="section">
        <div className="container pp">
          <nav className="pp-toc" aria-label="On this page">
            <span>On this page</span>
            {SECTIONS.map(([id, h]) => <a key={id} href={`#${id}`}>{h}</a>)}
          </nav>
          <div className="pp-body">
            {SECTIONS.map(([id, h, body]) => <section key={id} id={id}><h2>{h}</h2>{body}</section>)}
          </div>
        </div>
      </section>
    </>
  );
}
