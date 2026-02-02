import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Clock, Calendar } from 'lucide-react';
import { blogArticles } from '../mock';
import AdPlacement from '../components/AdPlacement';

const BlogPage = () => {
  return (
    <>
      <Helmet>
        <title>Blog - TrouveTonJob</title>
        <meta name="description" content="Découvrez tous nos articles sur la recherche d'emploi : stratégies, conseils pratiques et astuces pour réussir votre recherche même dans un marché difficile!" />
        <meta property="og:title" content="Blog - TrouveTonJob" />
        <meta property="og:description" content="Articles et conseils pour trouver un emploi rapidement" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="blog-page">
        <section className="blog-hero">
          <div className="blog-hero-container">
            <h1 className="blog-title">Tous nos articles</h1>
            <p className="blog-description">
              Stratégies, conseils et astuces pour accélérer votre recherche d'emploi
            </p>
          </div>
        </section>

        <AdPlacement position="top" />

        <section className="blog-content">
          <div className="blog-container">
            <div className="articles-list">
              {blogArticles.map((article) => (
                <article key={article.id} className="blog-article-item">
                  <Link to={`/article/${article.slug}`} className="blog-article-image">
                    <img src={article.imageUrl} alt={article.title} />
                  </Link>
                  <div className="blog-article-body">
                    <span className="blog-article-category">{article.category}</span>
                    <Link to={`/article/${article.slug}`}>
                      <h2 className="blog-article-title">{article.title}</h2>
                    </Link>
                    <p className="blog-article-excerpt">{article.excerpt}</p>
                    <div className="blog-article-meta">
                      <div className="meta-item">
                        <Calendar size={14} />
                        <span>{new Date(article.publishDate).toLocaleDateString('fr-FR', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="meta-item">
                        <Clock size={14} />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="blog-sidebar">
              <AdPlacement position="sidebar" />
              
              <div className="sidebar-widget">
                <h3 className="widget-title">Catégories</h3>
                <ul className="categories-list">
                  <li><a href="#strategie">Stratégies de recherche</a></li>
                  <li><a href="#cv">CV et candidatures</a></li>
                  <li><a href="#entretien">Entretiens d'embauche</a></li>
                  <li><a href="#reseautage">Réseautage professionnel</a></li>
                  <li><a href="#formation">Formation et compétences</a></li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <AdPlacement position="bottom" />
      </div>
    </>
  );
};

export default BlogPage;
