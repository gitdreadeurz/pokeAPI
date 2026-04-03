# Pokédex React App

Une application web moderne et interactive pour explorer l'univers des Pokémon, construite avec React et l'API PokéAPI officielle.

## 🎯 Fonctionnalités

### 🏠 Page d'accueil
- **Navigation par pagination** : Explorez les Pokémon par lots de 20
- **Affichage en grille** : Présentation visuelle élégante avec des cartes interactives
- **Noms français** : Traduction automatique des noms de Pokémon en français
- **Images officielles** : Utilisation des sprites officiels de haute qualité

### 🔍 Recherche
- **Barre de recherche intuitive** : Recherchez des Pokémon par leur nom anglais
- **Résultats directs** : Accès immédiat aux détails du Pokémon recherché

### 📊 Détails des Pokémon
- **Informations complètes** : Statistiques, types, capacités, et plus encore
- **Chaîne d'évolution** : Visualisez l'évolution complète du Pokémon
- **Interface responsive** : Adaptée à tous les écrans

## 🛠️ Stack Technique

### Frontend
- **React 19.2.4** : Bibliothèque principale pour l'interface utilisateur
- **React Router DOM 7.13.2** : Gestion de la navigation et des routes
- **Vite 8.0.1** : Outil de build ultra-rapide

### UI & Design
- **Chakra UI 2.10.9** : Framework de composants modernes
- **Emotion** : Gestion du CSS-in-JS
- **Framer Motion 12.38.0** : Animations fluides et interactions
- **React Icons 5.6.0** : Icônes de haute qualité

### API & Communication
- **Axios 1.14.0** : Client HTTP pour les requêtes API
- **PokéAPI** : API officielle pour les données Pokémon

### Développement
- **ESLint** : Linting et qualité du code
- **JavaScript ES6+** : Syntaxe moderne et fonctionnalités avancées

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (version 18 ou supérieure)
- npm ou yarn

### Installation
```bash
# Cloner le repository
git clone [URL-du-repository]
cd PokeAPI

# Installer les dépendances
npm install
```

### Démarrage
```bash
# Démarrer le serveur de développement
npm run dev

# Lancer l'application en mode production
npm run build
npm run preview
```

### Scripts disponibles
- `npm run dev` : Serveur de développement avec hot-reload
- `npm run build` : Build de production optimisé
- `npm run lint` : Analyse du code avec ESLint
- `npm run preview` : Aperçu du build de production

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── NavBar.jsx      # Barre de navigation avec recherche
│   ├── PokeCard.jsx    # Carte Pokémon pour la grille
│   └── PokemonDetailCard.jsx  # Fiche détaillée du Pokémon
├── pages/              # Pages principales
│   ├── HomePage.jsx    # Page d'accueil avec pagination
│   ├── PokePage.jsx    # Page de détail d'un Pokémon
│   └── SearchResultPage.jsx  # Page de résultats de recherche
├── services/           # Services API
│   └── pokeAPI.js      # Client Axios et fonctions API
├── assets/             # Images et ressources statiques
├── App.jsx             # Composant principal avec routing
├── App.css             # Styles globaux
└── main.jsx            # Point d'entrée de l'application
```

## 🔧 Fonctionnalités Techniques

### Gestion des États
- **Hooks React** : useState, useEffect pour la gestion du cycle de vie
- **Routing dynamique** : Routes paramétrées pour les détails Pokémon
- **Gestion des erreurs** : Affichage élégant des erreurs API

### Optimisations
- **Appels API parallèles** : Promise.all pour optimiser les performances
- **Lazy loading** : Chargement progressif des données
- **Responsive design** : Adaptation mobile-first

### Internationalisation
- **Traduction française** : Récupération automatique des noms français
- **Fallback anglais** : Gestion des cas où la traduction n'existe pas

## 🎨 Design et UX

### Thème Visuel
- **Palette Pokémon** : Rouge, blanc, noir inspiré de l'univers Pokémon
- **Animations fluides** : Transitions et micro-interactions
- **Cartes interactives** : Effets hover et animations subtiles

### Accessibilité
- **Navigation clavier** : Support complet au clavier
- **ARIA labels** : Étiquettes sémantiques pour les lecteurs d'écran
- **Contraste élevé** : Interface lisible et accessible

## 🌐 API Utilisée

Ce projet utilise l'**API PokéAPI** (https://pokeapi.co/) :
- **Pokémon de base** : Informations générales et statistiques
- **Espèces** : Noms dans différentes langues
- **Chaînes d'évolution** : Relations d'évolution entre Pokémon
- **Sprites officiels** : Images haute qualité


## 📝 Auteur

Projet développé dans le cadre de la formation ForEach Academy.

## 📄 Licence

Ce projet est sous licence MIT.