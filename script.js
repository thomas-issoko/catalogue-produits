// ===== PONT JS -> PAGE (Semaines 7 a 9) =====
const sortie = document.querySelector("#sortie");

function afficher(html) {
    sortie.innerHTML = html;
}

// ===== DONNEES PRODUITS =====
const produits = [
    { id: 1, nom: "Smartphone Galaxy S22", prix: 799000, categorie: "electronique", stock: 15 },
    { id: 2, nom: "Casque Bluetooth Sony", prix: 149000, categorie: "electronique", stock: 8 },
    { id: 3, nom: "T-shirt coton bio", prix: 29000, categorie: "vetements", stock: 25 },
    { id: 4, nom: "Jean slim noir", prix: 69000, categorie: "vetements", stock: 12 },
    { id: 5, nom: "Pates italiennes 500g", prix: 4000, categorie: "alimentation", stock: 50 },
    { id: 6, nom: "Huile d'olive vierge 1L", prix: 12000, categorie: "alimentation", stock: 20 },
    { id: 7, nom: "Lampe de bureau LED", prix: 45000, categorie: "maison", stock: 0 },
    { id: 8, nom: "Coffret a epices", prix: 18000, categorie: "maison", stock: 7 },
    { id: 9, nom: "Montre connectee FitPro", prix: 249000, categorie: "electronique", stock: 5 },
    { id: 10, nom: "Robinetterie cuisine", prix: 89000, categorie: "maison", stock: 3 }
];

let produitsCourants = [...produits];

// ===== FONCTIONS DE RENDU =====

function afficherProduits(listeProduits) {
    if (listeProduits.length === 0) {
        afficher(`
            <div class="aucun-produit">
                <p>Aucun produit ne correspond a votre recherche</p>
            </div>
        `);
        mettreAJourSynthese(listeProduits);
        return;
    }

    let html = "";
    for (let i = 0; i < listeProduits.length; i++) {
        const produit = listeProduits[i];
        html += genererCarteProduit(produit);
    }
    afficher(html);
    mettreAJourSynthese(listeProduits);
}

function genererCarteProduit(produit) {
    const estEpuise = produit.stock === 0;
    const badgeEpuise = estEpuise ? '<span class="badge badge-epuise">Rupture de stock</span>' : "";
    const badgeReduction = produit.prixReduit ? '<span class="badge badge-reduction">-10%</span>' : "";
    const badge = badgeEpuise || badgeReduction || "";

    const prixAffiche = produit.prixReduit
        ? `
            <span class="produit-prix ancien-prix">${formaterPrix(produit.prix)} FCFA</span>
            <span class="produit-prix prix-reduit">${formaterPrix(produit.prixReduit)} FCFA</span>
        `
        : `<span class="produit-prix">${formaterPrix(produit.prix)} FCFA</span>`;

    const stockAffiche = estEpuise
        ? `<span class="produit-stock epuise">Rupture de stock</span>`
        : `<span class="produit-stock">Stock : ${produit.stock} unites</span>`;

    const emoji = obtenirEmoji(produit.categorie);

    return `
        <article class="carte-produit">
            ${badge}
            <div class="produit-image">${emoji}</div>
            <h3 class="produit-nom">${produit.nom}</h3>
            <p class="produit-categorie">${produit.categorie}</p>
            <div>${prixAffiche}</div>
            ${stockAffiche}
        </article>
    `;
}

function obtenirEmoji(categorie) {
    const emojis = {
        "electronique": "📱",
        "vetements": "👕",
        "alimentation": "🍝",
        "maison": "🏠"
    };
    return emojis[categorie] || "📦";
}

function formaterPrix(montant) {
    return montant.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function mettreAJourSynthese(listeProduits) {
    const nombreProduits = listeProduits.length;
    const valeurStock = calculerValeurStock(listeProduits);
    document.querySelector("#nb-produits").textContent = nombreProduits;
    document.querySelector("#valeur-stock").textContent = formaterPrix(valeurStock) + " FCFA";
}

function calculerValeurStock(listeProduits) {
    const total = listeProduits.reduce(function(accumulateur, produit) {
        const prix = produit.prixReduit || produit.prix;
        return accumulateur + (prix * produit.stock);
    }, 0);
    return total;
}

// ===== FONCTIONS DE FILTRAGE =====

function filtrerParCategorie(categorie) {
    if (categorie === "tous") {
        produitsCourants = [...produits];
    } else {
        produitsCourants = produits.filter(function(produit) {
            return produit.categorie === categorie;
        });
    }
    afficherProduits(produitsCourants);
    mettreAJourBoutonsFiltres(categorie);
}

function filtrerParPrixMax(prixMax) {
    if (prixMax === "" || prixMax === null || prixMax === undefined) {
        produitsCourants = [...produits];
    } else {
        const prix = Number(prixMax);
        if (isNaN(prix) || prix < 0) {
            alert("Veuillez entrer un prix valide (nombre positif)");
            return;
        }
        produitsCourants = produits.filter(function(produit) {
            return produit.prix <= prix;
        });
    }
    afficherProduits(produitsCourants);
}

function appliquerReduction() {
    produitsCourants = produitsCourants.map(function(produit) {
        const nouveauProduit = {
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            categorie: produit.categorie,
            stock: produit.stock
        };
        if (produit.stock > 0) {
            nouveauProduit.prixReduit = Math.round((produit.prix * 0.9) * 100) / 100;
        }
        return nouveauProduit;
    });
    afficherProduits(produitsCourants);
}

function reinitialiserFiltres() {
    produitsCourants = [...produits];
    document.querySelector("#prix-max").value = "";
    afficherProduits(produitsCourants);
    mettreAJourBoutonsFiltres("tous");
}

// ===== FONCTIONS DE TRI =====

function trierParPrixCroissant() {
    produitsCourants.sort(function(a, b) {
        return a.prix - b.prix;
    });
    afficherProduits(produitsCourants);
}

function trierParPrixDecroissant() {
    produitsCourants.sort(function(a, b) {
        return b.prix - a.prix;
    });
    afficherProduits(produitsCourants);
}

// ===== FONCTION D'AIDE =====

function mettreAJourBoutonsFiltres(categorieActive) {
    const boutons = document.querySelectorAll(".btn-filtre");
    for (let i = 0; i < boutons.length; i++) {
        const bouton = boutons[i];
        const categorie = bouton.getAttribute("data-categorie");
        if (categorie === categorieActive) {
            bouton.classList.add("actif");
        } else {
            bouton.classList.remove("actif");
        }
    }
}

// ===== GESTION DES EVENEMENTS (Semaine 10 - DOM complet) =====

document.addEventListener("DOMContentLoaded", function() {
    // Affichage initial
    afficherProduits(produits);
    mettreAJourBoutonsFiltres("tous");

    // Filtrage par categorie
    const boutonsCategorie = document.querySelectorAll(".btn-filtre");
    boutonsCategorie.forEach(function(bouton) {
        bouton.addEventListener("click", function() {
            const categorie = this.getAttribute("data-categorie");
            filtrerParCategorie(categorie);
        });
    });

    // Filtrage par prix
    const inputPrix = document.querySelector("#prix-max");
    inputPrix.addEventListener("input", function() {
        filtrerParPrixMax(this.value);
    });

    // Application reduction
    document.querySelector("#btn-reduction").addEventListener("click", function() {
        appliquerReduction();
    });

    // Tri croissant
    document.querySelector("#btn-tri-croissant").addEventListener("click", function() {
        trierParPrixCroissant();
    });

    // Tri decroissant
    document.querySelector("#btn-tri-decroissant").addEventListener("click", function() {
        trierParPrixDecroissant();
    });

    // Reinitialisation
    document.querySelector("#btn-reinitialiser").addEventListener("click", function() {
        reinitialiserFiltres();
    });
});