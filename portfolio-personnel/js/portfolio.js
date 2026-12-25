
// ==========================================
// 1. MODE SOMBRE ET MODE CLAIR
// ==========================================

// On recupere le bouton
const themeButton = document.getElementById("themeButton");

// On verifie si le bouton existe
if (themeButton) {

  themeButton.addEventListener("click", function() {

    // On change le mode de la page
    document.body.classList.toggle("dark-mode");

    // On change le texte du bouton
    if (document.body.classList.contains("dark-mode")) {

      themeButton.textContent = "Mode clair";

    } else {

      themeButton.textContent = "Mode sombre";

    }

  });

}


// ==========================================
// 2. BOUTON RETOUR EN HAUT
// ==========================================

// On recupere le bouton
const topButton = document.getElementById("topButton");

// On detecte le defilement de la page
window.addEventListener("scroll", function() {

  if (topButton) {

    // Si on descend de plus de 300 pixels
    if (window.scrollY > 300) {

      topButton.style.display = "block";

    } else {

      topButton.style.display = "none";

    }

  }

});

// Action du bouton
if (topButton) {

  topButton.addEventListener("click", function() {

    // Retourner au debut de la page
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


// ==========================================
// 3. VALIDATION DU FORMULAIRE
// ==========================================

// On recupere le formulaire
const formulaire = document.getElementById("contactForm");

// On recupere les champs
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const message = document.getElementById("message");

// On recupere les messages d'erreur
const erreurNom = document.getElementById("erreurNom");
const erreurEmail = document.getElementById("erreurEmail");
const erreurMessage = document.getElementById("erreurMessage");

// On recupere le message de succes
const messageSucces = document.getElementById("messageSucces");


if (formulaire) {

  formulaire.addEventListener("submit", function(event) {

    // Empecher l'envoi automatique du formulaire
    event.preventDefault();

    // Effacer les anciens messages
    erreurNom.textContent = "";
    erreurEmail.textContent = "";
    erreurMessage.textContent = "";
    messageSucces.textContent = "";

    // Supprimer les anciennes couleurs
    nom.classList.remove("valide", "invalide");
    email.classList.remove("valide", "invalide");
    message.classList.remove("valide", "invalide");

    // Variable pour verifier le formulaire
    let formulaireValide = true;


    // ----- Verification du nom -----

    if (nom.value.trim() === "") {

      erreurNom.textContent = "Veuillez saisir votre nom.";
      nom.classList.add("invalide");

      formulaireValide = false;

    } else {

      nom.classList.add("valide");

    }


    // ----- Verification de l'email -----

    if (
      email.value.trim() === "" ||
      !email.value.includes("@") ||
      !email.value.includes(".")
    ) {

      erreurEmail.textContent = "Veuillez saisir un email valide.";
      email.classList.add("invalide");

      formulaireValide = false;

    } else {

      email.classList.add("valide");

    }


    // ----- Verification du message -----

    if (message.value.trim() === "") {

      erreurMessage.textContent = "Veuillez saisir votre message.";
      message.classList.add("invalide");

      formulaireValide = false;

    } else {

      message.classList.add("valide");

    }


    // ----- Resultat de la validation -----

    if (formulaireValide === true) {

      messageSucces.textContent =
        "Votre formulaire a ete valide avec succes !";

      // Vider le formulaire
      formulaire.reset();

      // Retirer les couleurs vertes
      nom.classList.remove("valide");
      email.classList.remove("valide");
      message.classList.remove("valide");

    }

  });

}
