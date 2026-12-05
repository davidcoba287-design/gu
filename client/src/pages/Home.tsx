import {
  ArrowRight,
  Baby,
  Bike,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  Clock3,
  Dog,
  ExternalLink,
  Flame,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Store,
  Utensils,
  WalletCards,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type LegalModal = "impressum" | "datenschutz" | null;

const PHONE = "+4915128009400";
const DISPLAY_PHONE = "01512 8009400";
const EMAIL = "movies.huettenzauber@t-online.de";

const menuGroups = [
  {
    title: "Wurst & Grillklassiker",
    kicker: "Direkt vom Rost",
    accent: "red",
    items: [
      ["Bratwurst", "Klassisch vom Grill", "3,50 €"],
      ["Currywurst", "Mit hausgemachter Currysauce", "4,50 €"],
      ["Spezialbratwurst", "Curry, Joppie-Sauce, Schmorzwiebeln & Gürkchen", "5,50 €"],
      ["Chili-Cheese-Bratwurst", "Cheese-Sauce, Jalapeños & Chiliflocken", "5,90 €"],
      ["Krakauer", "Herzhaft geräuchert", "4,50 €"],
      ["Deftige Frikadelle", "Hausgemachter Imbiss-Klassiker", "3,50 €"],
      ["Schnitzel-Spezialitäten", "Knusprig paniert – frag nach der Tagesvariante", "ab 7,90 €"],
    ],
  },
  {
    title: "Frische Burger",
    kicker: "Handheld happiness",
    accent: "gold",
    items: [
      ["Hamburger", "Salat, Tomate, Röstzwiebeln, Burgersauce & Ketchup", "7,90 €"],
      ["Cheeseburger", "Hamburger mit geschmolzener Cheese-Sauce", "8,90 €"],
      ["Burger-Patty", "Wahlweise 125 g Rind oder 100 g Hähnchen", "inklusive"],
      ["Extra Bacon", "Knusprig gebraten", "+1,50 €"],
      ["Extra Schmorzwiebeln", "Süßlich-herzhaft vom Grill", "+0,80 €"],
      ["Extra Spiegelei", "Frisch auf den Burger", "+1,20 €"],
    ],
  },
  {
    title: "Beilagen & Getränke",
    kicker: "Dazu passt immer",
    accent: "green",
    items: [
      ["Knusprige Pommes frites", "Wahlweise mit Mayo oder Ketchup", "3,20 €"],
      ["Pommes Spezial", "Mayo, Ketchup & Schmorzwiebeln", "4,20 €"],
      ["Heißer Kaffee", "Frisch aufgebrüht", "2,00 €"],
      ["Erfrischungsgetränke", "Gekühlt – verschiedene Sorten", "ab 2,00 €"],
    ],
  },
];

const serviceItems = [
  { icon: Utensils, title: "Theke & Takeout", text: "Bestellen, abholen, losessen. Kein Lieferservice." },
  { icon: Dog, title: "Draußen genießen", text: "Außenplätze, hundefreundlich und kinderfreundlich." },
  { icon: Car, title: "Parken direkt vor Ort", text: "Kostenlose Parkplätze, inklusive rollstuhlgerechtem Stellplatz." },
  { icon: WalletCards, title: "Barzahlung", text: "Kartenzahlung bitte vor Ort erfragen. Keine Kundentoilette." },
];

function Logo() {
  return (
    <a href="#start" className="brand-mark" aria-label="Movie's Hüttenzauber – Startseite">
      <span className="brand-logo-wrap"><img className="brand-logo" src="/logo-mark.svg" alt="" /></span>
      <span>
        <span className="brand-overline">Imbiss & Catering</span>
        <span className="brand-name">Movie's <em>Hüttenzauber</em></span>
      </span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "is-light" : ""}`}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function LegalModal({ kind, onClose }: { kind: Exclude<LegalModal, null>; onClose: () => void }) {
  const isImpressum = kind === "impressum";
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title">
        <button className="modal-close" onClick={onClose} aria-label="Dialog schließen"><X size={20} /></button>
        <span className="eyebrow"><span className="eyebrow-dot" />{isImpressum ? "Rechtliches" : "Datenschutz"}</span>
        <h2 id="legal-title">{isImpressum ? "Impressum" : "Datenschutzerklärung"}</h2>
        {isImpressum ? (
          <div className="legal-copy">
            <h3>Angaben gemäß § 5 DDG:</h3>
            <p><strong>Imbiss Movie's Hüttenzauber</strong><br />Inhaberin: Frauke Zimmermann<br />Hauptstraße 50<br />32107 Bad Salzuflen</p>
            <h3>Kontakt:</h3>
            <p>Telefon: <a href={`tel:${PHONE}`}>{DISPLAY_PHONE}</a><br />E-Mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <h3>Umsatzsteuer-ID:</h3>
            <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br /><strong>DE370349679</strong></p>
            <h3>Verbraucherstreitbeilegung / Universalschlichtungsstelle:</h3>
            <p>Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder verpflichtet noch bereit.</p>
          </div>
        ) : (
          <div className="legal-copy">
            <p>Wir freuen uns über deinen Besuch auf unserer Website. Der Schutz deiner persönlichen Daten ist uns wichtig.</p>
            <h3>Kontaktaufnahme</h3>
            <p>Wenn du uns per Telefon oder E-Mail kontaktierst, werden deine Angaben ausschließlich zur Bearbeitung deiner Anfrage und für die Dauer der gesetzlichen Aufbewahrungspflichten gespeichert.</p>
            <h3>Externe Inhalte</h3>
            <p>Diese Website nutzt externe Bildquellen. Beim Laden können technische Daten wie IP-Adresse und Browserinformationen an den jeweiligen Anbieter übertragen werden.</p>
            <h3>Deine Rechte</h3>
            <p>Du hast jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner Daten. Wende dich dafür an die oben genannten Kontaktdaten.</p>
            <p className="legal-note">Hinweis: Dies ist eine kompakte Datenschutzerklärung für die Informationswebsite und ersetzt keine individuelle Rechtsberatung.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [legalModal, setLegalModal] = useState<LegalModal>(null);

  useEffect(() => {
    document.body.style.overflow = legalModal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [legalModal]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header" id="start">
        <div className="announcement"><Sparkles size={14} /> Heute frisch vom Grill in Holzhausen <span>·</span> Vorbestellen & abholen</div>
        <div className="nav-wrap">
          <Logo />
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Hauptnavigation">
            <a href="#speisekarte" onClick={closeMenu}>Speisekarte</a>
            <a href="#catering" onClick={closeMenu}>Eventcatering</a>
            <a href="#vor-ort" onClick={closeMenu}>Vor Ort</a>
            <a href="#kontakt" onClick={closeMenu}>Anfahrt & Zeiten</a>
            <a className="nav-phone" href={`tel:${PHONE}`} onClick={closeMenu}><Phone size={15} /> Vorbestellen</a>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-texture" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <span className="eyebrow eyebrow-gold"><span className="eyebrow-dot" />Bad Salzuflen · Holzhausen</span>
              <h1>Deftiger Genuss mit <span>besonderer Würze.</span></h1>
              <p className="hero-lead">Wir haben die besondere Würze – aber keine gesalzenen Preise! Frisch gegrillte Spezialitäten vor Ort oder direkt auf deinem Event.</p>
              <div className="hero-actions">
                <a href={`tel:${PHONE}`} className="button button-primary"><Phone size={18} /> Jetzt vorbestellen <span className="button-number">{DISPLAY_PHONE}</span></a>
                <a href="#speisekarte" className="button button-ghost">Zur Speisekarte <ArrowRight size={17} /></a>
              </div>
              <div className="hero-proof"><span className="proof-avatars"><span>F</span><span>J</span><span>M</span></span><span><strong>Frisch vom Rost.</strong><br />Mit Liebe gemacht.</span></div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85" alt="Herzhaftes Grillgut direkt vom Rost" />
                <div className="image-sticker"><span>100%</span> Hüttenzauber</div>
                <div className="hero-caption"><Flame size={16} fill="currentColor" /><span>Frisch gegrillt<br /><strong>seit Holzhausen</strong></span></div>
              </div>
            </div>
          </div>
          <div className="hero-scroll"><span>Entdecke den Geschmack</span><span className="scroll-line" /></div>
        </section>

        <section className="business-section page-width" id="vor-ort">
          <SectionHeading eyebrow="Zwei Arten, satt zu werden" title="Dein Hunger. Unser Hüttenzauber." copy="Ob kurzer Stopp am Grill oder große Runde mit Freunden – wir machen's unkompliziert, herzlich und richtig lecker." />
          <div className="business-grid">
            <article className="business-card business-card-dark">
              <div className="business-card-image"><img src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1000&q=82" alt="Burger mit knusprigen Pommes" /></div>
              <div className="business-card-body"><span className="card-label">01 · Stationär</span><h3>Dein Imbiss<br /><em>in Holzhausen.</em></h3><p>Frisch vom Grill, schnell auf der Hand und mit einem Lächeln serviert. Komm vorbei, such dir deinen Lieblingsplatz draußen und gönn dir eine Pause.</p><a href="#kontakt" className="text-link">Öffnungszeiten & Anfahrt <ArrowRight size={16} /></a></div>
            </article>
            <article className="business-card business-card-gold">
              <div className="business-card-image"><img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=82" alt="Catering-Buffet bei einem Event" /></div>
              <div className="business-card-body"><span className="card-label">02 · Mobil</span><h3>Dein Event.<br /><em>Unser Grill.</em></h3><p>Geburtstag, Vereinsfest oder Firmenevent? Wir bringen Burger-Action und deftige Grillklassiker direkt dorthin, wo du feierst.</p><a href="#catering" className="text-link">Catering entdecken <ArrowRight size={16} /></a></div>
            </article>
          </div>
        </section>

        <section className="menu-section" id="speisekarte">
          <div className="page-width">
            <div className="menu-intro"><SectionHeading eyebrow="Was darf's sein?" title="Speisekarte" copy="Einfach gut. Direkt vom Grill. Die aktuellen Preise können sich ändern – frag gern kurz nach." /><span className="menu-stamp"><Flame size={26} /><span>Takeout<br /><strong>always</strong></span></span></div>
            <div className="menu-grid">
              {menuGroups.map((group) => {
                const isExpanded = expandedMenu === group.title || expandedMenu === "all";
                const visibleItems = isExpanded ? group.items : group.items.slice(0, 4);
                return (
                  <article className={`menu-card accent-${group.accent}`} key={group.title}>
                    <div className="menu-card-header"><span className="menu-kicker">{group.kicker}</span><h3>{group.title}</h3></div>
                    <div className="menu-items">
                      {visibleItems.map(([name, detail, price]) => <div className="menu-item" key={name}><div><strong>{name}</strong><span>{detail}</span></div><b>{price}</b></div>)}
                    </div>
                    {group.items.length > 4 && <button className="expand-button" onClick={() => setExpandedMenu(isExpanded ? null : group.title)}>{isExpanded ? <><Minus size={15} /> Weniger anzeigen</> : <><Plus size={15} /> Mehr aus dieser Kategorie</>}</button>}
                  </article>
                );
              })}
            </div>
            <div className="menu-note"><Check size={17} /><span>Alle Speisen auch zum Mitnehmen (Takeout). Bei Fragen zu Allergenen und Zusatzstoffen sprich unser Team bitte direkt an der Theke an.</span></div>
          </div>
        </section>

        <section className="catering-section" id="catering">
          <div className="catering-pattern" />
          <div className="page-width catering-layout">
            <div className="catering-copy"><span className="eyebrow eyebrow-gold"><span className="eyebrow-dot" />Für deine nächste Runde</span><h2>Movie's Hüttenzauber<br /><em>für deine Feier.</em></h2><p>Du planst eine Familienfeier, einen Geburtstag, ein Vereinsfest oder ein Firmenevent? Wir bringen den Hüttenzauber-Geschmack direkt zu dir. Ob deftige Grill-Klassiker oder Burger-Action – wir kümmern uns um das leibliche Wohl deiner Gäste.</p><div className="catering-actions"><a href={`tel:${PHONE}`} className="button button-primary"><Phone size={17} /> Unverbindlich anfragen</a><a href={`mailto:${EMAIL}`} className="button button-light"><MessageCircle size={17} /> E-Mail schreiben</a></div><div className="catering-contact"><span>Direkter Draht</span><a href={`tel:${PHONE}`}>{DISPLAY_PHONE}</a><span>·</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div>
            <div className="catering-visual"><div className="catering-photo-main"><img src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1000&q=85" alt="Grillabend mit Freunden und Catering" /></div><div className="catering-photo-small"><img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80" alt="Gesellige Feier mit Essen" /></div><span className="catering-badge"><CalendarDays size={18} /> Deine Feier.<br /><strong>Dein Grill.</strong></span></div>
          </div>
        </section>

        <section className="info-section" id="kontakt">
          <div className="page-width">
            <div className="info-header"><SectionHeading eyebrow="Komm vorbei" title="Hier findest du uns." copy="Mitten in Holzhausen, direkt an der Hauptstraße. Bitte die Öffnungszeiten vorab ggf. telefonisch prüfen." /><a href="https://www.google.com/maps/search/?api=1&query=Hauptstraße+50,+32107+Bad+Salzuflen" target="_blank" rel="noreferrer" className="map-link">Route öffnen <ExternalLink size={15} /></a></div>
            <div className="info-grid">
              <div className="location-card"><div className="map-placeholder"><span className="map-grid" /><span className="map-pin"><MapPin size={24} fill="currentColor" /></span><span className="map-road road-one" /><span className="map-road road-two" /><span className="map-label">Holzhausen</span></div><div className="address-block"><span className="card-label">Adresse</span><h3>Hauptstraße 50</h3><p>32107 Bad Salzuflen<br />Ortsteil Holzhausen</p><a href="https://www.google.com/maps/search/?api=1&query=Hauptstraße+50,+32107+Bad+Salzuflen" target="_blank" rel="noreferrer" className="text-link">In Google Maps öffnen <ExternalLink size={14} /></a></div></div>
              <div className="hours-card"><div className="hours-heading"><Clock3 size={19} /><span>Öffnungszeiten</span></div><div className="hours-list"><div><span>Montag – Mittwoch</span><strong>11:00 – 18:00 Uhr</strong></div><div><span>Donnerstag</span><strong>11:00 – 19:00 Uhr</strong></div><div className="closed"><span>Freitag & Sonntag</span><strong>Geschlossen</strong></div><div><span>Samstag</span><strong>1. Samstag / Monat<br />12:00 – 19:00 Uhr</strong></div></div><p className="hours-note"><ShieldCheck size={15} /> Bitte vorab ggf. telefonisch prüfen.</p><a href={`tel:${PHONE}`} className="button button-dark"><Phone size={16} /> Kurz durchklingeln</a></div>
            </div>
            <div className="service-grid">{serviceItems.map(({ icon: Icon, title, text }) => <div className="service-item" key={title}><div className="service-icon"><Icon size={20} /></div><div><strong>{title}</strong><span>{text}</span></div></div>)}</div>
            <div className="whatsapp-banner"><div className="whatsapp-icon"><MessageCircle size={24} /></div><div><strong>Neuigkeiten direkt aufs Handy.</strong><span>Folge unserem WhatsApp-Kanal für Tagesaktionen & spontane Grill-News.</span></div><a href={`https://wa.me/${PHONE.replace("+", "")}`} target="_blank" rel="noreferrer" className="button button-whatsapp">WhatsApp-Kanal <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="final-cta"><div className="page-width final-cta-inner"><div><span className="eyebrow eyebrow-gold"><span className="eyebrow-dot" />Der erste Biss ist nur einen Anruf entfernt</span><h2>Hunger bekommen?</h2></div><a href={`tel:${PHONE}`} className="button button-primary button-large"><Phone size={19} /> Jetzt anrufen <span>{DISPLAY_PHONE}</span></a></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-top"><Logo /><p>Deftiger Genuss mit besonderer Würze.<br />Vor Ort in Holzhausen. Mobil bei deinem Event.</p><div className="footer-social"><a href={`mailto:${EMAIL}`} aria-label="E-Mail"><MessageCircle size={18} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Movie's Hüttenzauber</span><div className="footer-links"><button onClick={() => setLegalModal("impressum")}>Impressum</button><button onClick={() => setLegalModal("datenschutz")}>Datenschutz</button></div><span className="footer-made"><span className="footer-flame"><Flame size={12} fill="currentColor" /></span> Mit Liebe gegrillt</span></div></footer>

      {legalModal && <LegalModal kind={legalModal} onClose={() => setLegalModal(null)} />}
    </div>
  );
}
