import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Clock, TrendingUp, Users, Target } from 'lucide-react';
import { blogArticles, siteInfo } from '../mock';
import AdPlacement from '../components/AdPlacement';

const HomePage = () => {
  const latestArticles = blogArticles.slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{siteInfo.title}</title>
        <meta name="description" content={siteInfo.description} />
        <meta property="og:title" content={siteInfo.title} />
        <meta property="og:description" content={siteInfo.description} />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="home-page">
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">
                Trouvez un emploi rapidement, même dans un marché compliqué
              </h1>
              <p className="hero-description">
                Des stratégies concrètes, des conseils actionnables et des astuces éprouvées 
                pour accélérer votre recherche d'emploi et décrocher le poste que vous méritez.
              </p>
              <div className="hero-cta">
                <Link to="/blog" className="cta-button cta-primary">
                  Découvrir nos articles
                  <ArrowRight size={20} />
                </Link>
                <Link to="/a-propos" className="cta-button cta-secondary">
                  En savoir plus
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&h=600&fit=crop" 
                alt="Professionnel travaillant sur ordinateur"
              />
            </div>
          </div>
        </section>

        <AdPlacement position="top" className="home-ad-top" />

        <section className="features-section">
          <div className="features-container">
            <h2 className="section-title">Pourquoi TrouveTonJob ?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <TrendingUp size={32} />
                </div>
                <h3 className="feature-title">Stratégies éprouvées</h3>
                <p className="feature-description">
                  Des méthodes testées et approuvées par des professionnels du recrutement et des chercheurs d'emploi qui ont réussi.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Target size={32} />
                </div>
                <h3 className="feature-title">Conseils actionnables</h3>
                <p className="feature-description">
                  Pas de théorie vague, uniquement des actions concrètes que vous pouvez appliquer immédiatement dans votre recherche.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Users size={32} />
                </div>
                <h3 className="feature-title">Approche humaine</h3>
                <p className="feature-description">
                  Un ton honnête et réaliste qui comprend les défis du marché actuel sans faux espoirs ni promesses impossibles.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="articles-section">
          <div className="articles-container">
            <div className="section-header">
              <h2 className="section-title">Derniers articles</h2>
              <Link to="/blog" className="view-all-link">
                Voir tous les articles
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="articles-grid">
              {latestArticles.map((article) => (
                <article key={article.id} className="article-card">
                  <Link to={`/article/${article.slug}`} className="article-image-link">
                    <img 
                      src={article.imageUrl} 
                      alt={article.title}
                      className="article-image"
                    />
                  </Link>
                  <div className="article-content">
                    <div className="article-meta">
                      <span className="article-category">{article.category}</span>
                      <div className="article-info">
                        <Clock size={14} />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <Link to={`/article/${article.slug}`}>
                      <h3 className="article-title">{article.title}</h3>
                    </Link>
                    <p className="article-excerpt">{article.excerpt}</p>
                    <Link to={`/article/${article.slug}`} className="read-more-link">
                      Lire l'article
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <AdPlacement position="bottom" className="home-ad-bottom" />

        <section className="cta-section">
          <div className="cta-container">
            <h2 className="cta-title">Prêt à booster votre recherche d'emploi ?</h2>
            <p className="cta-text">
              Découvrez nos articles et commencez à appliquer des stratégies qui fonctionnent vraiment.
            </p>
            <Link to="/blog" className="cta-button cta-large">
              Commencer maintenant
              <ArrowRight size={22} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
