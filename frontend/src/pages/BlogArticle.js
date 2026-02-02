import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, User, ArrowLeft, Tag } from 'lucide-react';
import { blogArticles } from '../mock';
import AdPlacement from '../components/AdPlacement';
import SocialShare from '../components/SocialShare';

const BlogArticle = () => {
  const { slug } = useParams();
  const article = blogArticles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="article-not-found">
        <h1>Article non trouvé</h1>
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{article.title} - TrouveTonJob</title>
        <meta name="description" content={article.metaDescription} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.metaDescription} />
        <meta property="og:image" content={article.imageUrl} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={article.publishDate} />
        <meta property="article:author" content={article.author} />
      </Helmet>

      <article className="blog-article-page">
        <div className="article-hero">
          <div className="article-hero-container">
            <Link to="/" className="back-link">
              <ArrowLeft size={18} />
              Retour à l'accueil
            </Link>
            
            <div className="article-header">
              <span className="article-category-badge">{article.category}</span>
              <h1 className="article-main-title">{article.title}</h1>
              
              <div className="article-meta-info">
                <div className="meta-item">
                  <User size={16} />
                  <span>{article.author}</span>
                </div>
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>{new Date(article.publishDate).toLocaleDateString('fr-FR', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{article.readTime} de lecture</span>
                </div>
              </div>
            </div>

            <img 
              src={article.imageUrl} 
              alt={article.title}
              className="article-hero-image"
            />
          </div>
        </div>

        <AdPlacement position="top" />

        <div className="article-content-wrapper">
          <div className="article-container">
            <div className="article-main">
              <div className="article-introduction">
                {article.content.introduction}
              </div>

              <AdPlacement position="inline" className="inline-ad-1" />

              <div className="article-body">
                {article.content.sections.map((section, index) => (
                  <div key={index} className="article-section">
                    <h2 className="section-heading">{section.title}</h2>
                    {section.content.split('\n\n').map((paragraph, pIndex) => (
                      <p key={pIndex} className="section-paragraph">{paragraph}</p>
                    ))}
                  </div>
                ))}
              </div>

              {article.content.conclusion && (
                <div className="article-conclusion">
                  <h2 className="section-heading">Conclusion</h2>
                  <p className="section-paragraph">{article.content.conclusion}</p>
                </div>
              )}

              <div className="article-tags">
                <Tag size={18} />
                <div className="tags-list">
                  {article.tags.map((tag, index) => (
                    <span key={index} className="tag-item">#{tag}</span>
                  ))}
                </div>
              </div>

              <SocialShare 
                title={article.title}
                description={article.metaDescription}
              />
            </div>

            <aside className="article-sidebar">
              <AdPlacement position="sidebar" />
              
              <div className="sidebar-widget">
                <h3 className="widget-title">À propos de l'auteur</h3>
                <div className="author-widget">
                  <div className="author-avatar">
                    {article.author.charAt(0)}
                  </div>
                  <div className="author-info">
                    <p className="author-name">{article.author}</p>
                    <p className="author-bio">
                      Experte en stratégies de recherche d'emploi et reconversion professionnelle.
                    </p>
                  </div>
                </div>
              </div>

              <div className="sidebar-widget">
                <h3 className="widget-title">Catégories</h3>
                <ul className="categories-list">
                  <li><a href="#strategie">Stratégies de recherche</a></li>
                  <li><a href="#cv">CV et candidatures</a></li>
                  <li><a href="#entretien">Entretiens d'embauche</a></li>
                  <li><a href="#reseautage">Réseautage professionnel</a></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>

        <AdPlacement position="bottom" />
      </article>
    </>
  );
};

export default BlogArticle;
