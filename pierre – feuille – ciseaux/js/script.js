
/* =====================================
   1. RECUPERATION DES ELEMENTS HTML
===================================== */

// Les scores
const scoreJoueurHTML = document.getElementById("scoreJoueur");
const scoreOrdinateurHTML = document.getElementById("scoreOrdinateur");

// Les choix des deux joueurs
const choixJoueurHTML = document.getElementById("choixJoueur");
const choixOrdinateurHTML = document.getElementById("choixOrdinateur");

// Les messages
const messageResultat = document.getElementById("messageResultat");
const messageDetail = document.getElementById("messageDetail");

// L'historique et le bouton reset
const historiqueListe = document.getElementById("historiqueListe");
const resetButton = document.getElementById("resetButton");

// Les trois boutons de choix
const boutonsChoix = document.querySelectorAll(".choix-button");


/* =====================================
   2. VARIABLES DU JEU
===================================== */

let scoreJoueur = 0;
let scoreOrdinateur = 0;
let numeroManche = 0;

// Les symboles correspondant aux choix
const symboles = {
    pierre: "✊",
    feuille: "✋",
    ciseaux: "✌️"
};

// Liste des choix possibles
const choixPossibles = ["pierre", "feuille", "ciseaux"];

// Nombre de points pour gagner
const scoreMaximum = 5;


/* =====================================
   3. CHOIX ALEATOIRE DE L'ORDINATEUR
===================================== */

function choixOrdinateur() {

    // L'ordinateur choisit au hasard
    const nombreAleatoire = Math.floor(Math.random() * 3);

    return choixPossibles[nombreAleatoire];
}


/* =====================================
   4. DETERMINER LE GAGNANT
===================================== */

function determinerResultat(joueur, ordinateur) {

    // Si les deux choix sont identiques
    if (joueur === ordinateur) {
        return "egalite";
    }

    // Les trois situations où le joueur gagne
    if (
        (joueur === "pierre" && ordinateur === "ciseaux") ||
        (joueur === "feuille" && ordinateur === "pierre") ||
        (joueur === "ciseaux" && ordinateur === "feuille")
    ) {
        return "gagne";
    }

    // Dans les autres cas, l'ordinateur gagne
    return "perdu";
}


/* =====================================
   5. MISE A JOUR DES SCORES
===================================== */

function mettreAJourScores() {

    scoreJoueurHTML.textContent = scoreJoueur;
    scoreOrdinateurHTML.textContent = scoreOrdinateur;

}


/* =====================================
   6. AFFICHER LES CHOIX
===================================== */

function afficherChoix(joueur, ordinateur) {

    choixJoueurHTML.textContent = symboles[joueur];
    choixOrdinateurHTML.textContent = symboles[ordinateur];

    // Ajouter une animation aux symboles
    choixJoueurHTML.classList.remove("animation");
    choixOrdinateurHTML.classList.remove("animation");

    void choixJoueurHTML.offsetWidth;
    void choixOrdinateurHTML.offsetWidth;

    choixJoueurHTML.classList.add("animation");
    choixOrdinateurHTML.classList.add("animation");
}


/* =====================================
   7. AFFICHER LE RESULTAT
===================================== */

function afficherResultat(resultat) {

    if (resultat === "gagne") {

        messageResultat.textContent = "Bravo ! Tu as gagné cette manche !";
        messageDetail.textContent = "Tu remportes un point.";

    } else if (resultat === "perdu") {

        messageResultat.textContent = "Dommage ! L'ordinateur a gagné.";
        messageDetail.textContent = "L'ordinateur remporte un point.";

    } else {

        messageResultat.textContent = "Égalité !";
        messageDetail.textContent = "Aucun point n'est attribué.";

    }
}


/* =====================================
   8. AJOUTER UNE MANCHE A L'HISTORIQUE
===================================== */

function ajouterHistorique(joueur, ordinateur, resultat) {

    // Supprimer le message initial
    if (numeroManche === 1) {
        historiqueListe.innerHTML = "";
    }

    // Créer un nouvel élément
    const nouvelleManche = document.createElement("li");

    let texteResultat = "";

    if (resultat === "gagne") {
        texteResultat = "Tu as gagné";
    } else if (resultat === "perdu") {
        texteResultat = "Ordinateur gagnant";
    } else {
        texteResultat = "Égalité";
    }

    nouvelleManche.textContent =
        "Manche " + numeroManche +
        " : " + joueur +
        " contre " + ordinateur +
        " - " + texteResultat;

    // Ajouter la manche dans la liste
    historiqueListe.prepend(nouvelleManche);
}


/* =====================================
   9. VERIFIER SI LA PARTIE EST TERMINEE
===================================== */

function verifierFinPartie() {

    if (scoreJoueur === scoreMaximum) {

        messageResultat.textContent = "Félicitations ! Tu as gagné la partie !";
        messageDetail.textContent = "Tu as atteint 5 points.";

    } else if (scoreOrdinateur === scoreMaximum) {

        messageResultat.textContent = "Partie terminée !";
        messageDetail.textContent = "L'ordinateur a gagné la partie.";

    } else {

        return false;
    }

    // Désactiver les boutons de choix
    boutonsChoix.forEach(function(bouton) {
        bouton.disabled = true;
    });

    return true;
}


/* =====================================
   10. FONCTION PRINCIPALE DU JEU
===================================== */

function jouer(choixJoueur) {

    // Ne plus jouer si la partie est terminée
    if (scoreJoueur === scoreMaximum ||
        scoreOrdinateur === scoreMaximum) {
        return;
    }

    // L'ordinateur choisit son coup
    const choixOrdi = choixOrdinateur();

    // Déterminer le résultat
    const resultat = determinerResultat(choixJoueur, choixOrdi);

    // Augmenter le numéro de la manche
    numeroManche++;

    // Mettre à jour les scores
    if (resultat === "gagne") {
        scoreJoueur++;
    } else if (resultat === "perdu") {
        scoreOrdinateur++;
    }

    // Afficher les choix
    afficherChoix(choixJoueur, choixOrdi);

    // Afficher le résultat
    afficherResultat(resultat);

    // Mettre à jour les scores à l'écran
    mettreAJourScores();

    // Ajouter la manche dans l'historique
    ajouterHistorique(choixJoueur, choixOrdi, resultat);

    // Vérifier si la partie est terminée
    verifierFinPartie();
}


/* =====================================
   11. EVENEMENTS DES BOUTONS
===================================== */

// Quand le joueur clique sur un choix
boutonsChoix.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        const choix = bouton.dataset.choix;

        jouer(choix);

    });

});


/* =====================================
   12. REINITIALISER LE JEU
===================================== */

function reinitialiserJeu() {

    // Remettre les scores à zéro
    scoreJoueur = 0;
    scoreOrdinateur = 0;
    numeroManche = 0;

    // Mettre à jour les scores affichés
    mettreAJourScores();

    // Remettre les symboles initiaux
    choixJoueurHTML.textContent = "❔";
    choixOrdinateurHTML.textContent = "❔";

    // Remettre les messages initiaux
    messageResultat.textContent = "Prêt à jouer ?";
    messageDetail.textContent = "Choisis pierre, feuille ou ciseaux.";

    // Effacer l'historique
    historiqueListe.innerHTML =
        "<li>Aucune manche jouée pour le moment.</li>";

    // Réactiver les boutons
    boutonsChoix.forEach(function(bouton) {
        bouton.disabled = false;
    });

}


// Quand le joueur clique sur le bouton reset
resetButton.addEventListener("click", reinitialiserJeu);
