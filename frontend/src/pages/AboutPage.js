import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Target, Heart, Users, Mail } from 'lucide-react';
import AdPlacement from '../components/AdPlacement';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>À propos - TrouveTonJob</title>
        <meta name="description" content="Découvrez la mission de TrouveTonJob : aider les chercheurs d'emploi à naviguer efficacement dans un marché du travail complexe avec des conseils pratiques." />
        <meta property="og:title" content="À propos - TrouveTonJob" />
        <meta property="og:description" content="Découvrez notre mission et nos valeurs!" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="about-page">
        <section className="about-hero">
          <div className="about-hero-container">
            <h1 className="about-title">Notre mission : vous aider à trouver un emploi à votre hauteur rapidement</h1>
            <p className="about-subtitle">
              Dans un marché du travail souvent complexe, nous croyons que tout le monde mérite 
              d'avoir accès à des stratégies efficaces et des conseils concrets pour réussir sa recherche d'emploi.
            </p>
          </div>
        </section>

        <AdPlacement position="top" />

        <section className="about-content">
          <div className="about-container">
            <div className="about-story">
              <h2 className="content-heading">Qui sommes-nous ?</h2>
              <p className="content-text">
                TrouveTonJob est né d'un constat simple : la recherche d'emploi est devenue un véritable parcours 
                du combattant... Entre les candidatures sans réponse, les exigences qui augmentent et un marché 
                saturé, beaucoup de personnes compétentes (trop des fois!) peinent à décrocher le poste qu'elles méritent.
              </p>
              <p className="content-text">
                Face à ce défi, nous avons décidé de créer une ressource accessible à tous, proposant des 
                stratégies concrètes, testées et qui fonctionnent vraiment. Pas de promesses magiques, pas de 
                solutions miracles, mais des approches pragmatiques et actionnables!
              </p>
            </div>

            <div className="about-values">
              <h2 className="content-heading">Nos valeurs</h2>
              <div className="values-grid">
                <div className="value-card">
                  <div className="value-icon">
                    <Target size={32} />
                  </div>
                  <h3 className="value-title">Pragmatisme</h3>
                  <p className="value-description">
                    Nous ne perdons pas de temps avec de la théorie vague. Chaque conseil que nous partageons 
                    est actionnable et peut être appliqué simplement.
                  </p>
                </div>

                <div className="value-card">
                  <div className="value-icon">
                    <Heart size={32} />
                  </div>
                  <h3 className="value-title">Honnêteté</h3>
                  <p className="value-description">
                    Nous comprenons que la recherche d'emploi peut être frustrante. Nous adoptons un ton 
                    réaliste, sans faux espoirs, mais toujours constructif et encourageant.
                  </p>
                </div>

                <div className="value-card">
                  <div className="value-icon">
                    <Users size={32} />
                  </div>
                  <h3 className="value-title">Accessibilité</h3>
                  <p className="value-description">
                    Tout le monde devrait avoir accès à des stratégies de qualité. Nos ressources sont 
                    gratuites et conçues pour être comprises et appliquées par tous. Oui oui, même toi :).
                  </p>
                </div>
              </div>
            </div>

            <AdPlacement position="inline" />

            <div className="about-mission">
              <h2 className="content-heading">Notre approche</h2>
              <p className="content-text">
                Nous analysons les tendances du marché du travail, étudions les stratégies qui fonctionnent 
                vraiment et les transformons en conseils pratiques. Nos articles s'appuient sur :
              </p>
              <ul className="mission-list">
                <li>Des études et recherches dans le domaine du recrutement</li>
                <li>Les retours d'expérience de chercheurs d'emploi ayant réussi</li>
                <li>Les conseils de professionnels RH et recruteurs</li>
                <li>Les meilleures pratiques observées sur le terrain</li>
              </ul>
              <p className="content-text">
                Notre objectif n'est pas de vous promettre un emploi en 24h, mais de vous donner toutes les 
                clés pour maximiser vos chances et accélérer significativement votre recherche.
              </p>
            </div>

            <div className="about-contact">
              <h2 className="content-heading">Restons en contact</h2>
              <p className="content-text">
                Vous avez des questions ? Des suggestions d'articles ? Vous souhaitez partager votre 
                expérience ? N'hésitez pas à nous contacter!
              </p>
              <div className="contact-info">
                <Mail size={24} />
                <a href="mailto:contact@trouvetonjob.com" className="contact-email">
                  contact@trouvetonjob.com
                </a>
              </div>
            </div>
          </div>
        </section>

        <AdPlacement position="bottom" />
      </div>
    </>
  );
};

export default AboutPage;
