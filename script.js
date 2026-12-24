
// ==========================================
// 1. Recuperer les elements HTML
// ==========================================

const formulaire = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

// ==========================================
// 2. Tableau des taches
// ==========================================

// Recuperer les anciennes taches sauvegardees
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ==========================================
// 3. Sauvegarder les taches
// ==========================================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ==========================================
// 4. Afficher les taches
// ==========================================

function displayTasks() {

    // Vider la liste avant de la reafficher
    taskList.textContent = "";

    // Parcourir toutes les taches
    for (let i = 0; i < tasks.length; i++) {

        // Creer un element li
        const li = document.createElement("li");
        li.className = "task-item";

        // Creer le texte de la tache
        const span = document.createElement("span");
        span.textContent = tasks[i].text;
        span.className = "task-text";

        // Si la tache est terminee
        if (tasks[i].completed === true) {
            span.classList.add("terminee");
        }

        // Creer le bouton Terminer
        const completeButton = document.createElement("button");
        completeButton.textContent = tasks[i].completed ? "Annuler" : "Terminer";
        completeButton.type = "button";
        completeButton.className = "complete-button";

        // Creer le bouton Supprimer
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.type = "button";
        deleteButton.className = "delete-button";

        // Ajouter les boutons dans un conteneur
        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        // Ajouter le texte et les boutons dans li
        li.appendChild(span);
        li.appendChild(actions);

        // Ajouter li dans la liste ul
        taskList.appendChild(li);


        // ==================================
        // 5. Terminer une tache
        // ==================================

        completeButton.addEventListener("click", function() {

            tasks[i].completed = !tasks[i].completed;

            saveTasks();
            displayTasks();

        });


        // ==================================
        // 6. Supprimer une tache
        // ==================================

        deleteButton.addEventListener("click", function() {

            tasks.splice(i, 1);

            saveTasks();
            displayTasks();

        });

    }

    // ======================================
    // 7. Actualiser le compteur
    // ======================================

    let remaining = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === false) {
            remaining++;
        }

    }

    taskCounter.textContent = "Taches restantes : " + remaining;

}


// ==========================================
// 8. Ajouter une nouvelle tache
// ==========================================

formulaire.addEventListener("submit", function(event) {

    // Empecher le rechargement de la page
    event.preventDefault();

    // Recuperer le texte
    const taskText = taskInput.value.trim();

    // Verifier si le champ est vide
    if (taskText === "") {

        alert("Veuillez ecrire une tache !");
        return;

    }

    // Ajouter la tache dans le tableau
    tasks.push({
        text: taskText,
        completed: false
    });

    // Sauvegarder les taches
    saveTasks();

    // Afficher les taches
    displayTasks();

    // Vider le champ
    taskInput.value = "";

});


// ==========================================
// 9. Afficher les anciennes taches au demarrage
// ==========================================

displayTasks();