# Catalogue de produits - Gestion de stock et filtres interactifs
https://catalogue-produits.vercel.app/

## 📌 Description

Application web interactive de catalogue de produits permettant de gérer, filtrer, trier et analyser un ensemble de produits avec leurs caractéristiques (nom, prix, catégorie, stock). Développée dans le cadre de la Phase 2 du programme Full Stack d'Akieni Academy, ce projet combine JavaScript, HTML5 et CSS3 pour offrir une interface utilisateur complète et responsive. Tous les prix sont affichés en Francs CFA (FCFA) avec un formatage des nombres incluant des séparateurs de milliers pour une meilleure lisibilité.

##  Objectifs du projet

Ce projet a été conçu pour maîtriser les concepts fondamentaux de JavaScript à travers la manipulation de données structurées. Les objectifs pédagogiques incluent la création et la manipulation d'objets et de tableaux, l'utilisation des méthodes fonctionnelles comme map(), filter() et reduce(), l'implémentation de fonctions de tri avec sort(), la génération dynamique de contenu HTML à l'aide de template literals, la gestion d'état avec une variable de produits courants, et le formatage des nombres pour l'affichage. Le projet intègre également la manipulation du DOM pour créer une expérience utilisateur interactive.

## 🛠️ Technologies utilisées

- HTML5 pour la structure sémantique de la page
- CSS3 avec variables CSS, Grid responsive, Flexbox, transitions et animations
- JavaScript (ES6+) pour la logique métier incluant les objets, tableaux, méthodes fonctionnelles et manipulation du DOM
- Git pour le versionnement du code
- GitHub pour l'hébergement du code source

##  Fonctionnalités

Le catalogue propose un filtrage par catégorie permettant d'afficher les produits appartenant à une famille spécifique (Électronique, Vêtements, Alimentation, Maison) ou l'ensemble du catalogue. Un filtrage par prix maximum est disponible via un champ de saisie qui réagit en temps réel pour n'afficher que les produits dont le prix est inférieur ou égal au montant saisi. Une fonction d'application de réduction de 10% transforme les prix des produits en stock avec affichage du prix original barré et du nouveau prix en rouge, accompagné d'un badge "-10%". Les fonctionnalités de tri permettent d'organiser les produits par prix croissant ou décroissant. Un panneau de synthèse affiche en temps réel le nombre de produits visibles et la valeur totale du stock calculée en multipliant le prix par la quantité disponible. L'interface intègre des badges visuels pour signaler les produits en rupture de stock et ceux bénéficiant d'une réduction. Une fonction de réinitialisation permet de revenir à l'état initial du catalogue sans aucun filtre ni réduction.

## 📂 Structure du projet

Le projet est organisé en trois fichiers principaux. Le fichier index.html contient la structure sémantique complète de la page avec l'en-tête, la barre de filtres, les cartes de synthèse, la grille des produits et le pied de page. Le fichier style.css regroupe l'intégralité de la mise en forme avec des variables CSS pour les couleurs et les valeurs réutilisables, une grille responsive utilisant auto-fill et minmax, et des points de rupture pour les écrans de 480px, 768px, 1024px et 1440px. Le fichier script.js contient toute la logique JavaScript incluant les données des produits, les fonctions d'affichage, de filtrage, de tri, de calcul et la gestion des événements. Le fichier README.md fournit la documentation complète du projet.

## ⚙️ Installation et utilisation

Pour utiliser ce projet, commencez par cloner le repository sur votre machine locale en exécutant la commande git clone suivie de l'URL du repository. Ouvrez ensuite le dossier du projet dans Visual Studio Code ou votre éditeur préféré. Aucune installation de dépendances n'est requise car le projet utilise uniquement des technologies front-end natives. Lancez le projet en ouvrant le fichier index.html dans votre navigateur web. Vous pouvez également utiliser l'extension Live Server de VS Code pour bénéficier d'un rechargement automatique lors des modifications. Utilisez les boutons de filtrage par catégorie, le champ de saisie pour le prix maximum, les boutons d'action pour appliquer la réduction, trier les produits ou réinitialiser le catalogue.

##  Commandes utiles

Les commandes Git utilisées pour ce projet incluent l'initialisation du dépôt avec git init, l'ajout des fichiers avec git add ., la création des commits avec git commit -m "message descriptif", l'ajout du dépôt distant avec git remote add origin URL, et le push vers GitHub avec git push -u origin main. Pour cloner le projet, utilisez git clone URL. Pour les tests, ouvrez la console JavaScript du navigateur avec F12 et exécutez les fonctions comme filtrerParCategorie("electronique"), appliquerReduction(), trierParPrixCroissant() ou reinitialiserFiltres().

## 👀 Aperçu

La page présente un en-tête avec le titre du catalogue et la référence au projet. Une barre de filtres regroupe les boutons de catégorie avec un état actif pour la sélection en cours, un champ de saisie pour le prix maximum avec un placeholder indicatif, et des boutons d'action pour appliquer la réduction, trier les prix ou réinitialiser. Un panneau de synthèse affiche deux indicateurs : le nombre de produits actuellement affichés et la valeur totale du stock en FCFA. La grille des produits s'adapte automatiquement au nombre de colonnes selon la largeur de l'écran grâce à auto-fill et minmax. Chaque carte produit présente une image symbolique, le nom, la catégorie, le prix ou les prix si réduction appliquée, et l'état du stock. Les badges de rupture de stock et de réduction apparaissent en position absolue sur chaque carte. Le design est responsive avec des ajustements pour les écrans de 480px, 768px, 1024px et 1440px, garantissant une expérience optimale sur mobile, tablette et desktop. Les interactions incluent des effets de survol sur les cartes et les boutons, une mise à jour en temps réel des filtres et des synthèses, et une gestion propre des états vides lorsque aucun produit ne correspond aux critères de recherche.

## 🔧 Améliorations possibles

Plusieurs améliorations pourraient enrichir ce projet. L'ajout d'une fonctionnalité de recherche textuelle permettrait de trouver des produits par leur nom en complément des filtres existants. La persistance des données dans localStorage sauvegarderait les produits et les préférences utilisateur entre les sessions. L'ajout de produits en base de données via un formulaire d'administration rendrait le catalogue dynamique. Une pagination ou un système de chargement infini améliorerait les performances pour les catalogues volumineux. La possibilité d'ajouter des produits au panier et de gérer un système de commande élargirait les fonctionnalités. L'export des données en CSV ou PDF permettrait l'analyse hors ligne. L'implémentation de tests unitaires avec Jest ou Vitest assurerait la fiabilité du code. L'ajout d'un thème sombre améliorerait le confort visuel. La connexion à une API de produits réels comme l'API REST Countries ou une API de commerce électronique rendrait les données plus authentiques. Enfin, l'optimisation du SEO avec des balises meta appropriées améliorerait la visibilité sur les moteurs de recherche.

## 👨‍💻 Auteur

Ce projet a été réalisé par ISSOKO Thomas dans le cadre de la formation Développeur Full Stack à Akieni Academy.