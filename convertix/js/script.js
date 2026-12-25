
// ==========================================
// 1. RECUPERATION DES ELEMENTS HTML
// ==========================================

const categorie = document.getElementById("categorie");
const valeur = document.getElementById("valeur");

const uniteDepart = document.getElementById("uniteDepart");
const uniteArrivee = document.getElementById("uniteArrivee");

const inverserButton = document.getElementById("inverserButton");
const resetButton = document.getElementById("resetButton");

const resultat = document.getElementById("resultat");
const messageErreur = document.getElementById("messageErreur");


// ==========================================
// 2. OBJET CONTENANT LES UNITES
// ==========================================

// Pour la longueur et la masse,
// chaque facteur permet de convertir vers une unité de référence.

const unites = {

    longueur: {
        km: { nom: "Kilomètre (km)", facteur: 1000 },
        m: { nom: "Mètre (m)", facteur: 1 },
        cm: { nom: "Centimètre (cm)", facteur: 0.01 },
        mm: { nom: "Millimètre (mm)", facteur: 0.001 }
    },

    masse: {
        tonne: { nom: "Tonne (t)", facteur: 1000000 },
        kg: { nom: "Kilogramme (kg)", facteur: 1000 },
        g: { nom: "Gramme (g)", facteur: 1 },
        mg: { nom: "Milligramme (mg)", facteur: 0.001 }
    },

    temperature: {
        celsius: { nom: "Celsius (°C)" },
        fahrenheit: { nom: "Fahrenheit (°F)" },
        kelvin: { nom: "Kelvin (K)" }
    }

};


// ==========================================
// 3. REMPLIR LES MENUS DES UNITES
// ==========================================

function remplirUnites() {

    // On récupère la catégorie choisie
    const choix = categorie.value;

    // On récupère les unités correspondantes
    const listeUnites = unites[choix];

    // On vide les anciens menus
    uniteDepart.innerHTML = "";
    uniteArrivee.innerHTML = "";

    // On ajoute les nouvelles unités
    for (let unite in listeUnites) {

        const optionDepart = document.createElement("option");
        const optionArrivee = document.createElement("option");

        optionDepart.value = unite;
        optionDepart.textContent = listeUnites[unite].nom;

        optionArrivee.value = unite;
        optionArrivee.textContent = listeUnites[unite].nom;

        uniteDepart.appendChild(optionDepart);
        uniteArrivee.appendChild(optionArrivee);

    }

    // Choix des unités par défaut
    uniteDepart.selectedIndex = 0;
    uniteArrivee.selectedIndex = 1;

    convertir();

}


// ==========================================
// 4. CONVERSION DE LA TEMPERATURE
// ==========================================

function convertirTemperature(nombre, depart, arrivee) {

    let temperatureCelsius;

    // Première étape : convertir en Celsius

    if (depart === "celsius") {

        temperatureCelsius = nombre;

    } else if (depart === "fahrenheit") {

        temperatureCelsius = (nombre - 32) * 5 / 9;

    } else {

        temperatureCelsius = nombre - 273.15;

    }


    // Deuxième étape : convertir vers l'unité choisie

    if (arrivee === "celsius") {

        return temperatureCelsius;

    } else if (arrivee === "fahrenheit") {

        return (temperatureCelsius * 9 / 5) + 32;

    } else {

        return temperatureCelsius + 273.15;

    }

}


// ==========================================
// 5. FONCTION PRINCIPALE DE CONVERSION
// ==========================================

function convertir() {

    // On récupère la valeur saisie
    const nombre = valeur.value;

    // On récupère les unités choisies
    const depart = uniteDepart.value;
    const arrivee = uniteArrivee.value;

    // On efface l'ancien message d'erreur
    messageErreur.textContent = "";


    // Vérifier si le champ est vide
    if (nombre.trim() === "") {

        resultat.textContent = "—";

        return;

    }


    // Transformer la valeur en nombre
    const nombreConverti = Number(nombre);


    // Vérifier si la valeur est numérique
    if (!Number.isFinite(nombreConverti)) {

        messageErreur.textContent =
            "Veuillez entrer une valeur numérique.";

        resultat.textContent = "—";

        return;

    }


    let resultatFinal;


    // Cas 1 : conversion de longueur ou de masse

    if (
        categorie.value === "longueur" ||
        categorie.value === "masse"
    ) {

        const facteurDepart =
            unites[categorie.value][depart].facteur;

        const facteurArrivee =
            unites[categorie.value][arrivee].facteur;

        // Conversion vers l'unité de référence,
        // puis vers l'unité d'arrivée.

        resultatFinal =
            nombreConverti * facteurDepart / facteurArrivee;

    }


    // Cas 2 : conversion de température

    else {

        resultatFinal = convertirTemperature(
            nombreConverti,
            depart,
            arrivee
        );

        // Vérifier que la température ne descend pas
        // sous le zéro absolu.

        if (resultatFinal < -273.15) {

            messageErreur.textContent =
                "Cette température est inférieure au zéro absolu.";

            resultat.textContent = "—";

            return;

        }

    }


    // ==========================================
    // 6. AFFICHAGE DU RESULTAT
    // ==========================================

    // Arrondir à 6 chiffres après la virgule
    const resultatArrondi = Number(resultatFinal.toFixed(6));

    // Afficher le résultat avec un format français
    const resultatFormate = resultatArrondi.toLocaleString("fr-FR", {
        maximumFractionDigits: 6
    });

    // Afficher le résultat avec le nom de l'unité
    const nomUnite = unites[categorie.value][arrivee].nom;

    resultat.textContent = resultatFormate + " " + nomUnite;

}


// ==========================================
// 7. BOUTON POUR INVERSER LES UNITES
// ==========================================

inverserButton.addEventListener("click", function() {

    // On sauvegarde l'unité de départ
    const ancienneUnite = uniteDepart.value;

    // On échange les deux unités
    uniteDepart.value = uniteArrivee.value;

    uniteArrivee.value = ancienneUnite;

    // On effectue la nouvelle conversion
    convertir();

});


// ==========================================
// 8. BOUTON REINITIALISER
// ==========================================

resetButton.addEventListener("click", function() {

    // Remettre la première catégorie
    categorie.value = "longueur";

    // Vider la valeur saisie
    valeur.value = "";

    // Effacer les messages
    messageErreur.textContent = "";

    // Recharger les unités
    remplirUnites();

    // Remettre le résultat initial
    resultat.textContent = "—";

});


// ==========================================
// 9. EVENEMENTS
// ==========================================

// Quand on change de catégorie
categorie.addEventListener("change", remplirUnites);

// Quand on modifie la valeur
valeur.addEventListener("input", convertir);

// Quand on change l'unité de départ
uniteDepart.addEventListener("change", convertir);

// Quand on change l'unité d'arrivée
uniteArrivee.addEventListener("change", convertir);


// ==========================================
// 10. INITIALISATION
// ==========================================

// Charger les unités au démarrage
remplirUnites();
