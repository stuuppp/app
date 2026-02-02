# TrouveTonJob - Document de Référence du Produit (PRD)

## Problématique Originale
Créer un site web statique (HTML, CSS, JavaScript basé sur React) optimisé pour le référencement naturel (SEO) et la monétisation par la publicité. Le site est un blog informatif sur le thème : trouver un travail rapidement, même dans un marché du travail compliqué.

## Choix Utilisateur
1. **Architecture**: Site React moderne (génère des fichiers statiques pour Netlify)
2. **Palette de couleurs**: Orange (#FF6B35) et Bleu marine (#003D5C)
3. **Contenu**: 1 article de démonstration
4. **Réseau publicitaire**: Google AdSense (emplacements prévus)
5. **Fonctionnalités**: Partage sur réseaux sociaux

## Architecture Technique

### Frontend
- **Framework**: React 19 avec React Router
- **Styling**: CSS custom avec variables CSS
- **SEO**: react-helmet-async pour meta tags
- **UI Components**: Lucide React pour les icônes
- **Notifications**: Sonner (toasts)

### Structure des Pages
1. **HomePage** (`/`) - Page d'accueil avec hero, features, articles récents
2. **BlogPage** (`/blog`) - Liste de tous les articles
3. **BlogArticle** (`/article/:slug`) - Page article individuel
4. **AboutPage** (`/a-propos`) - Page à propos

### Composants Réutilisables
- **Header**: Navigation sticky avec menu responsive
- **Footer**: Footer avec liens, réseaux sociaux, contact
- **AdPlacement**: Zones publicitaires configurables (top, bottom, sidebar, inline)
- **SocialShare**: Boutons de partage (Facebook, Twitter, LinkedIn, copie de lien)

## Fonctionnalités Implémentées ✅

### SEO Optimization
- ✅ Meta tags dynamiques (title, description, OG tags)
- ✅ Structure sémantique HTML (h1, h2, h3 hiérarchisés)
- ✅ URLs friendly (slugs)
- ✅ Balises Open Graph pour réseaux sociaux

### Monétisation Publicitaire
- ✅ Emplacements Google AdSense prêts à l'emploi
- ✅ 4 types de placements: top (728x90), sidebar (300x250), inline (336x280), bottom (728x90)
- ✅ Labels "Publicité" clairs pour l'UX
- ✅ Design non-intrusif

### Design & UX
- ✅ Palette orange/bleu marine
- ✅ Design moderne et sobre
- ✅ Responsive (mobile, tablette, desktop)
- ✅ Typographie lisible
- ✅ Espacement généreux (whitespace)
- ✅ Animations et transitions micro-interactions
- ✅ Hover states sur tous les éléments interactifs

### Contenu
- ✅ 1 article complet: "Comment trouver un travail rapidement quand le marché est compliqué"
- ✅ 7 sections de contenu structurées
- ✅ Informations auteur
- ✅ Tags et catégories
- ✅ Temps de lecture estimé

### Partage Social
- ✅ Boutons Facebook, Twitter, LinkedIn
- ✅ Fonction "Copier le lien"
- ✅ Toast de confirmation

## Structure des Fichiers

```
/app/frontend/src/
├── App.js                    # Configuration routing
├── App.css                   # Styles principaux
├── mock.js                   # Données de démonstration
├── components/
│   ├── Header.js            # Navigation
│   ├── Footer.js            # Footer
│   ├── AdPlacement.js       # Zones publicitaires
│   └── SocialShare.js       # Partage réseaux sociaux
└── pages/
    ├── HomePage.js          # Page d'accueil
    ├── BlogPage.js          # Liste articles
    ├── BlogArticle.js       # Article individuel
    └── AboutPage.js         # À propos
```

## Données Mock (mock.js)
- Article avec métadonnées complètes
- Informations du site (siteInfo)
- Structure extensible pour ajouter plus d'articles

## Optimisations Appliquées

### Performance
- Lazy loading potentiel pour images
- CSS optimisé avec variables
- Transitions hardware-accelerated
- Images Unsplash optimisées (query params)

### SEO
- Sitemap-ready structure
- Schema markup potential
- Canonical URLs
- Meta descriptions uniques

## Prochaines Étapes / Backlog

### P0 (Critique - Avant Production)
- [ ] Ajouter le code Google AdSense réel (remplacer placeholders)
- [ ] Configurer Google Analytics
- [ ] Ajouter sitemap.xml
- [ ] Ajouter robots.txt
- [ ] Build et test de production
- [ ] Configuration Netlify (_redirects, _headers)

### P1 (Important)
- [ ] Ajouter 4-10 articles supplémentaires
- [ ] Système de catégories fonctionnel
- [ ] Système de tags fonctionnel
- [ ] Page de recherche/filtrage articles
- [ ] Formulaire de contact
- [ ] Newsletter signup
- [ ] Page mentions légales
- [ ] Page politique de confidentialité

### P2 (Améliorations)
- [ ] Dark mode
- [ ] Système de commentaires
- [ ] Articles similaires/recommandés
- [ ] Optimisation images (WebP, lazy load)
- [ ] Progressive Web App (PWA)
- [ ] Partage natif (Web Share API)
- [ ] Impression-friendly styles
- [ ] RSS Feed

## Déploiement Netlify

### Commandes de Build
```bash
cd /app/frontend
yarn build
```

### Configuration Netlify
- **Build command**: `yarn build`
- **Publish directory**: `build`
- **Node version**: 18.x

### Variables d'Environnement
```
REACT_APP_BACKEND_URL=https://votresite.com
```

## Notes Techniques

### Problèmes Résolus
1. **Maximum call stack size exceeded**: Résolu en simplifiant la structure de données dans mock.js et en évitant les boucles complexes dans BlogArticle.js
2. **Babel plugin**: Problème avec babel-metadata-plugin et l'analyse des tableaux - contourné en réduisant la complexité des maps

### Compatibilité
- React 19
- Navigateurs modernes (ES6+)
- Mobile-first responsive design

## Contact & Support
- Email: contact@trouvetonjob.com (placeholder)
- Site optimisé pour Netlify deployment
