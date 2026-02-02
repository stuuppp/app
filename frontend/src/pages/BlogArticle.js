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
                Le marché du travail actuel peut sembler intimidant. Entre la concurrence accrue, les exigences qui augmentent et les offres qui se raréfient, il est facile de se sentir découragé. Pourtant, même dans ce contexte difficile, il existe des stratégies concrètes qui fonctionnent pour décrocher un emploi rapidement.
              </div>

              <AdPlacement position="inline" className="inline-ad-1" />

              <div className="article-body">
                <div className="article-section">
                  <h2 className="section-heading">1. Clarifiez votre cible professionnelle</h2>
                  <p className="section-paragraph">Avant de multiplier les candidatures, prenez le temps de définir précisément ce que vous cherchez. Un profil clair et une recherche ciblée donnent de bien meilleurs résultats qu'une approche dispersée.</p>
                  <p className="section-paragraph">Identifiez 3 à 5 types de postes qui correspondent à vos compétences et vos aspirations. Cette focalisation vous permettra de personnaliser efficacement vos candidatures et de développer un discours cohérent.</p>
                </div>

                <div className="article-section">
                  <h2 className="section-heading">2. Optimisez votre présence en ligne</h2>
                  <p className="section-paragraph">Aujourd'hui, 87% des recruteurs consultent les profils LinkedIn des candidats. Votre présence digitale est votre vitrine professionnelle 24h/24.</p>
                  <p className="section-paragraph">Assurez-vous que votre profil LinkedIn est complet, avec une photo professionnelle, un titre accrocheur et un résumé qui met en valeur vos compétences clés. Utilisez les mots-clés de votre secteur pour améliorer votre visibilité.</p>
                </div>

                <div className="article-section">
                  <h2 className="section-heading">3. Activez votre réseau de manière stratégique</h2>
                  <p className="section-paragraph">Le réseau reste le canal le plus efficace : 60 à 70% des emplois se trouvent via le réseau, et non via les annonces publiques.</p>
                  <p className="section-paragraph">Contactez d'anciennes connaissances, participez à des événements professionnels (même virtuels), et n'hésitez pas à solliciter des entretiens informatifs. Ces conversations peuvent déboucher sur des opportunités non affichées publiquement.</p>
                </div>

                <div className="article-section">
                  <h2 className="section-heading">4. Postulez intelligemment, pas massivement</h2>
                  <p className="section-paragraph">Envoyer 100 candidatures génériques donne de moins bons résultats que 20 candidatures ultra-personnalisées.</p>
                  <p className="section-paragraph">Pour chaque offre, adaptez votre CV et votre lettre de motivation en reprenant les termes exacts de l'annonce. Montrez que vous avez compris les enjeux du poste et de l'entreprise.</p>
                </div>

                <div className="article-section">
                  <h2 className="section-heading">5. Développez vos compétences pendant votre recherche</h2>
                  <p className="section-paragraph">Une période de recherche d'emploi n'est pas un temps mort. C'est l'occasion de renforcer votre profil.</p>
                  <p className="section-paragraph">Suivez des formations en ligne (Coursera, LinkedIn Learning, OpenClassrooms), obtenez des certifications, ou lancez un projet personnel. Ces initiatives montrent votre proactivité et enrichissent votre CV.</p>
                </div>

                <div className="article-section">
                  <h2 className="section-heading">6. Élargissez vos critères sans compromis sur l'essentiel</h2>
                  <p className="section-paragraph">Si votre recherche stagne, il est peut-être temps de réviser certains critères : êtes-vous flexible sur la localisation ? Le type de contrat ? La taille de l'entreprise ?</p>
                  <p className="section-paragraph">Mais attention : ne faites pas de compromis sur vos valeurs fondamentales ou sur des aspects qui vous rendraient malheureux à long terme.</p>
                </div>

                <div className="article-section">
                  <h2 className="section-heading">7. Gardez une routine et restez positif</h2>
                  <p className="section-paragraph">La recherche d'emploi est un marathon, pas un sprint. Établissez une routine quotidienne : X candidatures par jour, X prises de contact réseau, du temps pour la formation.</p>
                  <p className="section-paragraph">Célébrez les petites victoires : un retour positif, un entretien obtenu, une nouvelle compétence acquise. Cette discipline et cet état d'esprit positif se ressentent lors des entretiens.</p>
                </div>
              </div>

              <div className="article-conclusion">
                <h2 className="section-heading">Conclusion</h2>
                <p className="section-paragraph">Trouver un travail dans un marché compliqué demande de la méthode, de la persévérance et une approche stratégique. En combinant ces 7 stratégies et en restant proactif, vous maximisez considérablement vos chances de succès. Rappelez-vous : ce n'est pas une question de chance, mais d'approche et de constance!</p>
              </div>

              <div className="article-tags">
                <Tag size={18} />
                <div className="tags-list">
                  <span className="tag-item">#recherche d'emploi</span>
                  <span className="tag-item">#stratégies</span>
                  <span className="tag-item">#conseils carrière</span>
                  <span className="tag-item">#marché du travail</span>
                  <span className="tag-item">#réseautage</span>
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
                      Consultante en stratégies de recherche d'emploi et reconversion professionnelle.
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
