Substance Graphique

Site vitrine multipage d’un studio de création graphique. Il présente son univers visuel, ses compétences, ses réalisations et ses offres en impression et en communication, puis oriente les visiteurs vers un formulaire de contact.

Le projet met l’accent sur l’intégration d’une identité graphique expressive et sur les interactions : animations au défilement, transitions entre les pages, navigation plein écran et éléments réagissant au survol.

Technologies utilisées

Versions résolues dans package-lock.json :

- Next.js 15.5.31 avec l’App Router.
- React et React DOM 19.0.9.
- TypeScript 5.7.3 avec le mode strict activé.
- Tailwind CSS 3.4.17.
- Framer Motion 12.0.0.
- Zustand 5.0.7 pour l’état partagé des transitions.
- React Slick 0.30.3 pour les carrousels.
- React Fast Marquee 1.6.5 pour les bandeaux défilants.
- React Intersection Observer 9.16.0 pour la détection des éléments visibles.
- ESLint 9.18.0 et eslint-config-next 15.5.31.

Le dépôt utilise npm et un fichier package-lock.json pour verrouiller les dépendances.

Parcours multipage

- Accueil : présentation du studio, univers graphique, témoignages et références.
- /aptitudes : présentation des compétences et prestations.
- /echantillions : galerie de réalisations et portfolio.
- /impression : présentation des supports imprimés et téléchargement d’un guide PDF.
- /processus : présentation des étapes de collaboration et accès à un document explicatif.
- /qrCodes : présentation de l’offre de QR codes personnalisés et réponses aux questions fréquentes.
- /formation : page d’annonce indiquant une offre à venir.
- /contact : coordonnées et formulaire relié à Formspree.
- /mentions-legales : informations légales.

Une page 404 personnalisée et une route /parallaxe consacrée à une expérimentation de défilement complètent le projet. La page QR codes présente une prestation : elle ne contient pas de générateur de codes intégré.

Animations et transitions

Framer Motion pilote les apparitions, les transformations, les effets de survol et les animations d’entrée et de sortie avec AnimatePresence. Des composants utilisent useInView ou Intersection Observer pour déclencher leurs effets lors du défilement.

Le composant BannerMain associe des fonds image ou vidéo, une typographie animée et un texte dont la position évolue avec le défilement grâce à useScroll et useTransform. D’autres bandeaux animent du texte en continu.

La navigation utilise un rideau animé coordonné entre AnimatedLink, PageTransition et un store Zustand. Le clic sur un lien concerné déclenche le rideau avant le changement de route ; le changement de chemin commande ensuite sa fermeture.

Interfaces interactives

- Menu plein écran avec apparition progressive des liens et fermeture animée.
- Carrousels réutilisables pour les images et les témoignages.
- Accordéons avec ouverture et fermeture du contenu.
- Curseur personnalisé sur grand écran, adapté aux liens et à certains visuels survolés.
- Bouton de retour en haut de page.
- Formulaire contrôlé avec choix du sujet, envoi par fetch et affichage d’un message de succès ou d’erreur.

Le formulaire est relié à un point d’envoi Formspree existant. Aucun envoi de test ne doit être effectué sans accord du propriétaire du service.

Responsive design et composants réutilisables

Les classes responsive de Tailwind CSS adaptent les grilles, l’alignement, les dimensions et la typographie aux différentes largeurs d’écran. Certains bandeaux disposent de visuels distincts pour mobile et ordinateur. Le curseur personnalisé est réservé aux grands écrans.

Les boutons, champs, titres, bannières et carrousels sont paramétrés par des propriétés pour être réutilisés dans plusieurs pages. Les textes, liens et références aux médias sont regroupés dans app/data/datas.js. Les images sont affichées avec next/image et la police Montserrat est intégrée avec next/font.

Architecture

```text
app/                        Pages et layout de l’App Router
app/components/atoms/       Boutons, champs et titres
app/components/molecules/   Bannières, navigation et sections de présentation
app/components/organisms/   Formulaire de contact
app/features/               Animations, curseur, transitions et carrousels
app/contexts/               Contexte React du curseur personnalisé
app/lib/                    Store Zustand des transitions
app/hooks/                  Logique du formulaire et animations au défilement
app/data/                   Contenus et références aux médias
app/types/                  Types et déclarations TypeScript
app/layout/                 En-tête et pied de page
public/                     Images, vidéos, polices et documents
```

Le layout commun compose l’en-tête, les transitions, le pied de page et le contexte du curseur. Les composants nécessitant les événements du navigateur ou un état interactif utilisent la directive use client. Les appels du formulaire sont isolés dans un hook et une fonction de soumission distincts de son interface.

Installation et développement

Prérequis : Node.js compatible avec les dépendances verrouillées et npm. Les contraintes de Next.js sont disponibles dans package-lock.json.

```bash
npm ci
npm run dev
```

Le script de développement démarre Next.js avec Turbopack. Le site est accessible sur http://localhost:3000.

Vérifications et production

```bash
npm run lint
npm exec -- tsc --noEmit --incremental false
npm run build
```

- npm run lint exécute le script next lint déclaré dans package.json.
- La commande TypeScript vérifie les types sans générer de fichiers.
- npm run build compile l’application pour la production.

Après un build réussi, lancer le serveur de production :

```bash
npm run start
```

Configuration et périmètre

Aucune variable d’environnement n’est actuellement lue par le code applicatif. La configuration des images distantes conserve une URL de déploiement Vercel et le formulaire conserve son service Formspree.

Les documents éditoriaux, témoignages et médias clients présents dans public/ nécessitent une validation de leurs droits de diffusion avant réutilisation ou redistribution. La présence du code ne certifie pas la livraison des messages, la conformité d’accessibilité ou la réussite des vérifications techniques.
