
import { Globe, ArrowUpRight, Sparkles } from "lucide-react";
import "./App.css";

const advertisements = [
  {
    id: 1,
    category: "Technologie",
    title: "Les nouveautés technologiques",
    description: "Explorez les dernières tendances et découvrez des produits technologiques.",
    image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=900",
    url: "https://www.bestbuy.com/",
    label: "Découvrir",
    type: "Publicité",
  },
  {
    id: 2,
    category: "Voyages",
    title: "Votre prochaine destination vous attend",
    description: "Trouvez de l'inspiration pour vos prochaines vacances et escapades.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900",
    url: "https://www.booking.com/",
    label: "Explorer",
    type: "Lien affilié",
  },
  {
    id: 3,
    category: "Magasinage",
    title: "Des découvertes pour tous les goûts",
    description: "Parcourez une variété de produits et trouvez de nouvelles idées.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
    url: "https://www.amazon.com/",
    label: "Magasiner",
    type: "Lien affilié",
  },
  {
    id: 4,
    category: "Maison et décoration",
    title: "Inspirez votre prochain décor",
    description: "Découvrez des idées pour aménager et embellir votre espace.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    url: "https://www.ikea.com/",
    label: "Découvrir",
    type: "Publicité",
  },
  {
    id: 5,
    category: "Jeux et divertissement",
    title: "Place au divertissement",
    description: "Explorez des jeux et des expériences de divertissement numérique.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900",
    url: "https://store.steampowered.com/",
    label: "Explorer",
    type: "Publicité",
  },
  {
    id: 6,
    category: "Services",
    title: "Découvrez les solutions PayPal",
    description: "Consultez les solutions de paiement offertes par PayPal.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
    url: "https://www.paypal.com/",
    label: "En savoir plus",
    type: "Publicité",
  },
];

function App() {
  return (
    <div className="site-container">

      {/* HEADER */}
      <header className="header">
        <div className="container header-content">
          <a href="#accueil" className="logo">
            <span className="logo-icon">
              <Globe size={23} />
            </span>
            <span>
              Decouvre<span className="logo-highlight">Plus</span>
            </span>
          </a>

          <nav className="navigation">
            <a href="#accueil">Accueil</a>
            <a href="#publicites">Découvrir</a>
            <a href="#apropos">À propos</a>
          </nav>

          <a href="#publicites" className="header-button">
            Explorer <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="accueil">
          <div className="container hero-layout">
            <div className="hero-content">
              <div className="hero-label">
                <Sparkles size={15} />
                UN MONDE DE DÉCOUVERTES
              </div>

              <h1>
                Le monde regorge de choses à <span>découvrir.</span>
              </h1>

              <p>
                Des produits inspirants, des services pratiques et de nouvelles
                idées. Explorez notre sélection et trouvez votre prochaine découverte.
              </p>

              <a href="#publicites" className="hero-button">
                Explorer les découvertes
                <ArrowUpRight size={18} />
              </a>

              <div className="hero-note">
                <span className="hero-note-dot"></span>
                Des découvertes à portée de clic
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-main">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
                  alt="Espace de travail moderne"
                />
              </div>

              <div className="hero-floating-card">
                <div className="floating-icon">
                  <Globe size={21} />
                </div>
                <div>
                  <strong>Explorez le monde</strong>
                  <span>Une découverte à la fois.</span>
                </div>
              </div>

              <div className="hero-circle"></div>
            </div>
          </div>
        </section>

        {/* PUBLICITÉS */}
        <section className="advertisements-section" id="publicites">
          <div className="container">

            <div className="section-heading">
              <div>
                <span className="section-label">NOTRE SÉLECTION</span>
                <h2>À découvrir maintenant.</h2>
                <p>
                  Explorez des idées, des produits et des services sélectionnés
                  pour vous inspirer.
                </p>
              </div>

              <div className="advertisement-count">
                {advertisements.length} découvertes
              </div>
            </div>

            <div className="advertisement-grid">
              {advertisements.map((ad) => (
                <article className="advertisement-card" key={ad.id}>
                  <a
                    href={ad.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="card-image-link"
                    aria-label={`Découvrir ${ad.title}`}
                  >
                    <div className="card-image">
                      <img
                        src={ad.image}
                        alt={ad.title}
                        loading="lazy"
                      />
                      <span className="card-tag">{ad.type}</span>
                      <span className="card-image-arrow">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </a>

                  <div className="card-content">
                    <span className="card-category">{ad.category}</span>

                    <h3>{ad.title}</h3>

                    <p>{ad.description}</p>

                    <a
                      href={ad.url}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="card-button"
                    >
                      {ad.label}
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* ESPACE PUBLICITAIRE */}
            <div className="google-ad-space">
              <span className="google-ad-label">ESPACE PUBLICITAIRE</span>
              <div className="google-ad-content">
                <span className="ad-placeholder-title">Votre prochaine découverte pourrait être ici.</span>
                <small>
                  Espace réservé à une éventuelle annonce publicitaire.
                </small>
              </div>
            </div>

          </div>
        </section>

        {/* À PROPOS */}
        <section className="about-section" id="apropos">
          <div className="container about-content">
            <div className="about-icon">
              <Globe size={28} />
            </div>

            <span className="section-label">BIENVENUE SUR DECOUVREPLUS</span>

            <h2>
              Une plateforme pour découvrir de nouvelles possibilités.
            </h2>

            <p>
              DecouvrePlus vous permet d'explorer des produits, des entreprises,
              des services et des idées provenant de différents univers.
              Notre objectif : vous faire découvrir de nouvelles possibilités
              sur Internet, simplement.
            </p>

            <a href="#publicites" className="about-button">
              Faire une découverte
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <a href="#accueil" className="footer-logo">
              <Globe size={23} />
              <span>Decouvre<span>Plus</span></span>
            </a>

            <p>
              Découvrez. Explorez. Trouvez votre prochaine inspiration.
            </p>
          </div>

          <div className="disclosure">
            Certains liens présents sur ce site peuvent être des liens affiliés
            ou commandités. Nous pouvons recevoir une commission lorsqu'un
            achat est effectué par leur intermédiaire.
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} DecouvrePlus. Tous droits réservés.
            </span>

            <div className="footer-links">
              <a href="#accueil">Accueil</a>
              <a href="#apropos">À propos</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
