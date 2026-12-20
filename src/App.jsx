
import { useState } from "react";
import {
  Globe,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Clock,
  ArrowLeft,
} from "lucide-react";
import "./App.css";

const advertisements = [
  {
    id: 1,
    category: { fr: "Technologie", en: "Technology" },
    title: {
      fr: "Les nouveautés technologiques",
      en: "The latest in technology",
    },
    description: {
      fr: "Explorez les dernières tendances et découvrez des produits technologiques.",
      en: "Explore the latest trends and discover innovative technology products.",
    },
    image:
      "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=900",
    url: "https://www.bestbuy.com/",
    label: { fr: "Découvrir", en: "Discover" },
  },
  {
    id: 2,
    category: { fr: "Voyages", en: "Travel" },
    title: {
      fr: "Votre prochaine destination vous attend",
      en: "Your next destination is waiting",
    },
    description: {
      fr: "Trouvez de l'inspiration pour vos prochaines vacances et escapades.",
      en: "Find inspiration for your next vacation or getaway.",
    },
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900",
    url: "https://www.booking.com/",
    label: { fr: "Explorer", en: "Explore" },
  },
  {
    id: 3,
    category: { fr: "Magasinage", en: "Shopping" },
    title: {
      fr: "Des découvertes pour tous les goûts",
      en: "Discoveries for every taste",
    },
    description: {
      fr: "Parcourez une variété de produits et trouvez de nouvelles idées.",
      en: "Browse a variety of products and find new ideas.",
    },
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
    url: "https://www.amazon.com/",
    label: { fr: "Magasiner", en: "Shop now" },
  },
  {
    id: 4,
    category: { fr: "Maison et décoration", en: "Home and decor" },
    title: {
      fr: "Inspirez votre prochain décor",
      en: "Get inspired for your next home makeover",
    },
    description: {
      fr: "Découvrez des idées pour aménager et embellir votre espace.",
      en: "Discover ideas to organize and enhance your living space.",
    },
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    url: "https://www.ikea.com/",
    label: { fr: "Découvrir", en: "Discover" },
  },
  {
    id: 5,
    category: {
      fr: "Jeux et divertissement",
      en: "Gaming and entertainment",
    },
    title: {
      fr: "Place au divertissement",
      en: "Let the entertainment begin",
    },
    description: {
      fr: "Explorez des jeux et des expériences de divertissement numérique.",
      en: "Explore games and digital entertainment experiences.",
    },
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900",
    url: "https://store.steampowered.com/",
    label: { fr: "Explorer", en: "Explore" },
  },
  {
    id: 6,
    category: { fr: "Services", en: "Services" },
    title: {
      fr: "Découvrez les solutions PayPal",
      en: "Discover PayPal solutions",
    },
    description: {
      fr: "Consultez les solutions de paiement offertes par PayPal.",
      en: "Explore the payment solutions offered by PayPal.",
    },
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
    url: "https://www.paypal.com/",
    label: { fr: "En savoir plus", en: "Learn more" },
  },
];

const articles = [
  {
    id: 1,
    category: { fr: "Technologie", en: "Technology" },
    readTime: { fr: "5 min de lecture", en: "5 min read" },
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    title: {
      fr: "Comment l'intelligence artificielle transforme notre quotidien",
      en: "How artificial intelligence is changing everyday life",
    },
    excerpt: {
      fr: "De la maison au travail, découvrez comment l'intelligence artificielle transforme progressivement nos habitudes.",
      en: "From home to work, discover how artificial intelligence is gradually changing the way we live.",
    },
    paragraphs: {
      fr: [
        "L'intelligence artificielle fait désormais partie de nombreux aspects de notre quotidien. Elle ne se limite plus aux laboratoires de recherche ou aux grandes entreprises technologiques : elle s'intègre progressivement dans les outils que nous utilisons tous les jours.",
        "À la maison, certains assistants numériques peuvent répondre à des questions, organiser des rappels ou aider à gérer différents appareils. Dans le monde professionnel, les outils d'intelligence artificielle peuvent faciliter la rédaction, résumer des documents et automatiser certaines tâches répétitives.",
        "L'intelligence artificielle peut également aider à apprendre. Des plateformes proposent des explications adaptées au niveau de chaque personne, tandis que certains outils facilitent la traduction et la recherche d'informations.",
        "Il reste toutefois important de vérifier les informations générées par ces outils. L'intelligence artificielle peut commettre des erreurs et ne remplace pas toujours le jugement humain. La protection des renseignements personnels mérite également une attention particulière.",
        "La meilleure approche consiste à voir l'intelligence artificielle comme un outil complémentaire : elle peut faire gagner du temps, stimuler les idées et simplifier certaines tâches, à condition de l'utiliser de manière réfléchie."
      ],
      en: [
        "Artificial intelligence is now part of many aspects of everyday life. It is no longer limited to research laboratories or major technology companies. It is gradually becoming part of the tools we use every day.",
        "At home, digital assistants can answer questions, organize reminders and help manage connected devices. In the workplace, AI tools can assist with writing, summarize documents and automate repetitive tasks.",
        "Artificial intelligence can also support learning. Some platforms provide explanations adapted to a person's level, while other tools make translation and information research easier.",
        "However, it is important to verify information generated by these tools. Artificial intelligence can make mistakes and does not always replace human judgment. Personal data protection also deserves careful attention.",
        "The best approach is to consider artificial intelligence a complementary tool. It can save time, encourage new ideas and simplify certain tasks when used thoughtfully."
      ],
    },
  },
  {
    id: 2,
    category: { fr: "Voyages", en: "Travel" },
    readTime: { fr: "4 min de lecture", en: "4 min read" },
    image:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000",
    title: {
      fr: "Bien préparer ses vacances sans dépasser son budget",
      en: "How to plan a vacation without exceeding your budget",
    },
    excerpt: {
      fr: "Quelques conseils pratiques pour organiser un voyage, comparer les options et mieux contrôler ses dépenses.",
      en: "Practical tips to organize a trip, compare options and keep your expenses under control.",
    },
    paragraphs: {
      fr: [
        "Planifier des vacances peut devenir coûteux lorsque les dépenses s'accumulent. Une bonne préparation permet toutefois de mieux contrôler son budget et de profiter pleinement de son séjour.",
        "Commencez par établir un budget global. Pensez au transport, à l'hébergement, aux repas, aux activités et aux dépenses imprévues. Prévoyez une petite réserve pour éviter les mauvaises surprises.",
        "Comparer les dates de départ peut aussi faire une différence. Lorsque votre horaire est flexible, vérifiez plusieurs journées et périodes de l'année. Les prix des vols et des hébergements peuvent varier considérablement.",
        "Avant de réserver, prenez le temps de lire les conditions d'annulation, les frais supplémentaires et les politiques de bagages. Un prix affiché très bas ne représente pas toujours le coût final.",
        "Enfin, choisissez les activités qui vous intéressent réellement. Un voyage réussi ne dépend pas nécessairement du nombre d'activités payantes, mais plutôt des expériences que vous souhaitez vivre."
      ],
      en: [
        "Planning a vacation can become expensive as costs add up. However, good preparation can help you stay within your budget and enjoy your trip.",
        "Start by setting an overall budget. Consider transportation, accommodation, meals, activities and unexpected expenses. Keep a small reserve to avoid unpleasant surprises.",
        "Comparing departure dates can also make a difference. If your schedule is flexible, check several days and times of the year. Flight and accommodation prices can vary considerably.",
        "Before booking, take time to read cancellation conditions, additional fees and baggage policies. A very low advertised price does not always reflect the final cost.",
        "Finally, choose activities that genuinely interest you. A successful trip does not necessarily depend on the number of paid activities, but on the experiences you want to enjoy."
      ],
    },
  },
  {
    id: 3,
    category: { fr: "Maison", en: "Home" },
    readTime: { fr: "4 min de lecture", en: "4 min read" },
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000",
    title: {
      fr: "5 idées simples pour améliorer son espace de vie",
      en: "5 simple ideas to improve your living space",
    },
    excerpt: {
      fr: "Des changements accessibles pour rendre votre maison plus agréable, fonctionnelle et accueillante.",
      en: "Simple and accessible changes to make your home more comfortable, functional and welcoming.",
    },
    paragraphs: {
      fr: [
        "Améliorer son espace de vie ne nécessite pas toujours de grands travaux ou un budget important. Quelques changements bien réfléchis peuvent rendre une pièce beaucoup plus agréable.",
        "1. Désencombrer : commencez par retirer les objets inutilisés. Un espace plus dégagé paraît souvent plus grand et devient plus facile à entretenir.",
        "2. Revoir l'éclairage : combinez la lumière naturelle avec différentes sources d'éclairage. Une lampe d'appoint peut transformer l'ambiance d'une pièce.",
        "3. Ajouter des plantes : les plantes peuvent apporter une touche de couleur et rendre un espace plus vivant. Choisissez des variétés adaptées à la luminosité disponible.",
        "4. Réorganiser les meubles : parfois, déplacer un canapé ou une table suffit pour améliorer la circulation et rendre une pièce plus fonctionnelle.",
        "5. Miser sur les petits détails : des coussins, des rideaux ou quelques accessoires bien choisis peuvent renouveler le décor sans tout remplacer."
      ],
      en: [
        "Improving your living space does not always require major renovations or a large budget. A few thoughtful changes can make a room much more enjoyable.",
        "1. Declutter: start by removing items you no longer use. A more open space often feels larger and becomes easier to maintain.",
        "2. Improve lighting: combine natural light with different lighting sources. An additional lamp can completely change the atmosphere of a room.",
        "3. Add plants: plants bring color and make a space feel more alive. Choose varieties that suit the available light.",
        "4. Rearrange furniture: sometimes moving a sofa or table is enough to improve movement and make a room more functional.",
        "5. Focus on small details: cushions, curtains and carefully chosen accessories can refresh a room without replacing everything."
      ],
    },
  },
];

const translations = {
  fr: {
    navHome: "Accueil",
    navDiscover: "Découvrir",
    navArticles: "Articles",
    navAbout: "À propos",
    explore: "Explorer",
    heroLabel: "UN MONDE DE DÉCOUVERTES",
    heroTitle: "Le monde regorge de choses à",
    heroHighlight: "découvrir.",
    heroDescription:
      "Des produits inspirants, des services pratiques et des idées utiles. Explorez notre sélection et trouvez votre prochaine découverte.",
    heroButton: "Explorer les découvertes",
    heroNote: "Des découvertes à portée de clic",
    floatingTitle: "Explorez le monde",
    floatingText: "Une découverte à la fois.",
    selection: "NOTRE SÉLECTION",
    discoverTitle: "À découvrir maintenant.",
    discoverDescription:
      "Explorez des idées, des produits et des services pour vous inspirer.",
    discoveries: "découvertes",
    articlesLabel: "À LIRE ET À DÉCOUVRIR",
    articlesTitle: "Nos derniers articles.",
    articlesDescription:
      "Des conseils, des idées et des informations pour découvrir de nouvelles possibilités.",
    readArticle: "Lire l'article",
    back: "Retour aux articles",
    aboutLabel: "BIENVENUE SUR DECOUVREPLUS",
    aboutTitle: "Une plateforme pour découvrir de nouvelles possibilités.",
    aboutDescription:
      "DecouvrePlus vous permet d'explorer des produits, des entreprises, des services et des idées provenant de différents univers. Notre objectif : vous faire découvrir de nouvelles possibilités sur Internet, simplement.",
    aboutButton: "Faire une découverte",
    adSpace: "ESPACE PUBLICITAIRE",
    adTitle: "Votre prochaine découverte pourrait être ici.",
    adDescription: "Espace réservé à une éventuelle annonce publicitaire.",
    footerDescription:
      "Découvrez. Explorez. Trouvez votre prochaine inspiration.",
    disclosure:
      "Certains liens présents sur ce site peuvent être des liens affiliés ou commandités. Nous pouvons recevoir une commission lorsqu'un achat est effectué par leur intermédiaire.",
    copyright: "Tous droits réservés.",
    footerHome: "Accueil",
    footerAbout: "À propos",
    externalLink: "Lien externe",
  },
  en: {
    navHome: "Home",
    navDiscover: "Discover",
    navArticles: "Articles",
    navAbout: "About",
    explore: "Explore",
    heroLabel: "A WORLD OF DISCOVERIES",
    heroTitle: "The world is full of things to",
    heroHighlight: "discover.",
    heroDescription:
      "Inspiring products, useful services and fresh ideas. Explore our selection and find your next discovery.",
    heroButton: "Explore discoveries",
    heroNote: "Discoveries just one click away",
    floatingTitle: "Explore the world",
    floatingText: "One discovery at a time.",
    selection: "OUR SELECTION",
    discoverTitle: "Discover something new.",
    discoverDescription:
      "Explore ideas, products and services to inspire you.",
    discoveries: "discoveries",
    articlesLabel: "READ AND DISCOVER",
    articlesTitle: "Our latest articles.",
    articlesDescription:
      "Tips, ideas and information to help you discover new possibilities.",
    readArticle: "Read article",
    back: "Back to articles",
    aboutLabel: "WELCOME TO DECOUVREPLUS",
    aboutTitle: "A platform to discover new possibilities.",
    aboutDescription:
      "DecouvrePlus lets you explore products, businesses, services and ideas from different worlds. Our goal is simple: help you discover new possibilities on the Internet.",
    aboutButton: "Make a discovery",
    adSpace: "ADVERTISING SPACE",
    adTitle: "Your next discovery could be here.",
    adDescription: "Space reserved for a potential advertisement.",
    footerDescription:
      "Discover. Explore. Find your next inspiration.",
    disclosure:
      "Some links on this website may be affiliate or sponsored links. We may receive a commission when a purchase is made through them.",
    copyright: "All rights reserved.",
    footerHome: "Home",
    footerAbout: "About",
    externalLink: "External link",
  },
};

function App() {
  const [language, setLanguage] = useState("fr");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const t = translations[language];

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
            <a href="#accueil">{t.navHome}</a>
            <a href="#publicites">{t.navDiscover}</a>
            <a href="#articles">{t.navArticles}</a>
            <a href="#apropos">{t.navAbout}</a>
          </nav>

          <div className="header-actions">
            <div className="language-switch">
              <button
                type="button"
                className={language === "fr" ? "active" : ""}
                onClick={() => setLanguage("fr")}
                aria-label="Français"
              >
                FR
              </button>
              <span>|</span>
              <button
                type="button"
                className={language === "en" ? "active" : ""}
                onClick={() => setLanguage("en")}
                aria-label="English"
              >
                EN
              </button>
            </div>

            <a href="#articles" className="header-button">
              {t.explore} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="accueil">
          <div className="container hero-layout">
            <div className="hero-content">
              <div className="hero-label">
                <Sparkles size={15} />
                {t.heroLabel}
              </div>

              <h1>
                {t.heroTitle} <span>{t.heroHighlight}</span>
              </h1>

              <p>{t.heroDescription}</p>

              <a href="#articles" className="hero-button">
                {t.heroButton}
                <ArrowUpRight size={18} />
              </a>

              <div className="hero-note">
                <span className="hero-note-dot"></span>
                {t.heroNote}
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-main">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
                  alt={
                    language === "fr"
                      ? "Espace de travail moderne"
                      : "Modern workspace"
                  }
                />
              </div>

              <div className="hero-floating-card">
                <div className="floating-icon">
                  <Globe size={21} />
                </div>
                <div>
                  <strong>{t.floatingTitle}</strong>
                  <span>{t.floatingText}</span>
                </div>
              </div>

              <div className="hero-circle"></div>
            </div>
          </div>
        </section>

        {/* ARTICLES */}
        <section className="articles-section" id="articles">
          <div className="container">
            {selectedArticle ? (
              <div className="article-reading">
                <button
                  type="button"
                  className="article-back-button"
                  onClick={() => {
                    setSelectedArticle(null);
                    document
                      .getElementById("articles")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <ArrowLeft size={17} />
                  {t.back}
                </button>

                <div className="article-full">
                  <img
                    className="article-full-image"
                    src={selectedArticle.image}
                    alt={selectedArticle.title[language]}
                  />

                  <div className="article-full-content">
                    <span className="article-category">
                      {selectedArticle.category[language]}
                    </span>

                    <h2>{selectedArticle.title[language]}</h2>

                    <div className="article-meta">
                      <Clock size={15} />
                      {selectedArticle.readTime[language]}
                    </div>

                    <div className="article-body">
                      {selectedArticle.paragraphs[language].map(
                        (paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="section-heading">
                  <div>
                    <span className="section-label">
                      {t.articlesLabel}
                    </span>
                    <h2>{t.articlesTitle}</h2>
                    <p>{t.articlesDescription}</p>
                  </div>

                  <div className="articles-heading-icon">
                    <BookOpen size={25} />
                  </div>
                </div>

                <div className="articles-grid">
                  {articles.map((article) => (
                    <article className="article-card" key={article.id}>
                      <div className="article-card-image">
                        <img
                          src={article.image}
                          alt={article.title[language]}
                          loading="lazy"
                        />
                      </div>

                      <div className="article-card-content">
                        <span className="article-category">
                          {article.category[language]}
                        </span>

                        <h3>{article.title[language]}</h3>

                        <p>{article.excerpt[language]}</p>

                        <div className="article-card-footer">
                          <span className="article-read-time">
                            <Clock size={14} />
                            {article.readTime[language]}
                          </span>

                          <button
                            type="button"
                            className="article-read-button"
                            onClick={() => {
                              setSelectedArticle(article);
                              document
                                .getElementById("articles")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }}
                          >
                            {t.readArticle}
                            <ArrowUpRight size={16} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* DÉCOUVERTES */}
        <section className="advertisements-section" id="publicites">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">{t.selection}</span>
                <h2>{t.discoverTitle}</h2>
                <p>{t.discoverDescription}</p>
              </div>

              <div className="advertisement-count">
                {advertisements.length} {t.discoveries}
              </div>
            </div>

            <div className="advertisement-grid">
              {advertisements.map((ad) => (
                <article className="advertisement-card" key={ad.id}>
                  <a
                    href={ad.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-image-link"
                    aria-label={`${t.explore} ${ad.title[language]}`}
                  >
                    <div className="card-image">
                      <img
                        src={ad.image}
                        alt={ad.title[language]}
                        loading="lazy"
                      />
                      <span className="card-tag">
                        {t.externalLink}
                      </span>
                      <span className="card-image-arrow">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </a>

                  <div className="card-content">
                    <span className="card-category">
                      {ad.category[language]}
                    </span>

                    <h3>{ad.title[language]}</h3>

                    <p>{ad.description[language]}</p>

                    <a
                      href={ad.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-button"
                    >
                      {ad.label[language]}
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* ESPACE PUBLICITAIRE */}
            <div className="google-ad-space">
              <span className="google-ad-label">{t.adSpace}</span>
              <div className="google-ad-content">
                <span className="ad-placeholder-title">
                  {t.adTitle}
                </span>
                <small>{t.adDescription}</small>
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

            <span className="section-label">{t.aboutLabel}</span>

            <h2>{t.aboutTitle}</h2>

            <p>{t.aboutDescription}</p>

            <a href="#articles" className="about-button">
              {t.aboutButton}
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
              <span>
                Decouvre<span>Plus</span>
              </span>
            </a>

            <p>{t.footerDescription}</p>
          </div>

          <div className="disclosure">{t.disclosure}</div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} DecouvrePlus. {t.copyright}
            </span>

            <div className="footer-links">
              <a href="#accueil">{t.footerHome}</a>
              <a href="#apropos">{t.footerAbout}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
