
// ==========================================
// 1. MENU DE NAVIGATION
// ==========================================

// On récupère le bouton et la liste des liens
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

// Quand on clique sur le symbole tunisien
menuButton.addEventListener("click", function() {

    // On ajoute ou retire la classe active
    navLinks.classList.toggle("active");

    // On vérifie si le menu est ouvert
    if (navLinks.classList.contains("active")) {

        // Menu ouvert
        menuButton.textContent = "×";
        menuButton.setAttribute("aria-expanded", "true");

    } else {

        // Menu fermé
        menuButton.textContent = "✥";
        menuButton.setAttribute("aria-expanded", "false");

    }

});


// Fermer le menu après avoir cliqué sur un lien
const liens = navLinks.querySelectorAll("a");

liens.forEach(function(lien) {

    lien.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuButton.textContent = "✥";

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// 2. FORMULAIRE DE RESERVATION
// ==========================================

// On récupère le formulaire
const formulaire = document.getElementById("reservationForm");

// On récupère les champs
const nom = document.getElementById("nom");
const date = document.getElementById("date");
const personnes = document.getElementById("personnes");

// On récupère les messages d'erreur
const erreurNom = document.getElementById("erreurNom");
const erreurDate = document.getElementById("erreurDate");
const erreurPersonnes = document.getElementById("erreurPersonnes");

// Message de succès
const messageSucces = document.getElementById("messageSucces");


// ==========================================
// 3. VALIDATION DU FORMULAIRE
// ==========================================

formulaire.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // On supprime les anciens messages
    erreurNom.textContent = "";
    erreurDate.textContent = "";
    erreurPersonnes.textContent = "";
    messageSucces.textContent = "";

    // On enlève les anciennes couleurs
    nom.classList.remove("valide", "invalide");
    date.classList.remove("valide", "invalide");
    personnes.classList.remove("valide", "invalide");

    // Variable pour vérifier le formulaire
    let formulaireValide = true;


    // ----- Vérification du nom -----

    if (nom.value.trim() === "") {

        erreurNom.textContent = "Veuillez entrer votre nom.";

        nom.classList.add("invalide");

        formulaireValide = false;

    } else {

        nom.classList.add("valide");

    }


    // ----- Vérification de la date -----

    // On récupère la date d'aujourd'hui
    const aujourdHui = new Date();

    const annee = aujourdHui.getFullYear();
    const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
    const jour = String(aujourdHui.getDate()).padStart(2, "0");

    const dateMinimum = annee + "-" + mois + "-" + jour;

    if (date.value === "") {

        erreurDate.textContent = "Veuillez choisir une date.";

        date.classList.add("invalide");

        formulaireValide = false;

    } else if (date.value < dateMinimum) {

        erreurDate.textContent = "La date doit être aujourd'hui ou une date future.";

        date.classList.add("invalide");

        formulaireValide = false;

    } else {

        date.classList.add("valide");

    }


    // ----- Vérification du nombre de personnes -----

    const nombre = Number(personnes.value);

    if (
        personnes.value === "" ||
        !Number.isInteger(nombre) ||
        nombre < 1 ||
        nombre > 20
    ) {

        erreurPersonnes.textContent =
            "Choisissez un nombre entre 1 et 20 personnes.";

        personnes.classList.add("invalide");

        formulaireValide = false;

    } else {

        personnes.classList.add("valide");

    }


    // ==========================================
    // 4. RESULTAT DU FORMULAIRE
    // ==========================================

    if (formulaireValide === true) {

        messageSucces.textContent =
            "Merci " + nom.value.trim() +
            " ! Votre demande de réservation a été validée.";

        // Réinitialiser les champs
        formulaire.reset();

        // Enlever les couleurs vertes
        nom.classList.remove("valide");
        date.classList.remove("valide");
        personnes.classList.remove("valide");

    }

});
