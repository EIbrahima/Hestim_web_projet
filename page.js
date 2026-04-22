// Sélections des éléments
const authContainer = document.getElementById('auth-container');
const todoContainer = document.getElementById('todo-container');
const btnLogin = document.getElementById('btn-login');
const btnLogout = document.getElementById('btn-logout');
const welcomeMsg = document.getElementById('welcome-msg');
const themeBtn = document.getElementById('btn-theme');

// FONCTION : Se connecter
btnLogin.addEventListener('click', () => {
    const name = document.getElementById('username').value;
    
    if (name.trim() !== "") {
        // 1. Masquer l'auth, afficher la Todo
        authContainer.classList.add('hidden');
        todoContainer.classList.remove('hidden');
        
        // 2. Personnaliser le message
        welcomeMsg.innerText = `Tableau de : ${name}`;
        
        // 3. CHARGEMENT DES DONNÉES DE L'UTILISATEUR
        loadUserTasks(name);
        
        logAction(`Connexion de ${name}`);
    } else {
        alert("Veuillez entrer votre nom !");
    }
});

// FONCTION : Déconnexion
btnLogout.addEventListener('click', () => {
    authContainer.classList.remove('hidden');
    todoContainer.classList.add('hidden');
    
    // Réinitialisation de l'état local pour le prochain utilisateur
    tasks = [];
    currentUser = null;
    
    logAction("Déconnexion");
});

// FONCTION : Mode Sombre
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.innerText = document.body.classList.contains('dark-mode') ? "Mode Clair" : "Mode Sombre";
});

// Utilitaire pour l'historique (Note : assurez-vous d'avoir un élément 'last-action' dans le HTML si utilisé)
function logAction(action) {
    console.log("Action enregistrée : " + action);
}

// Fonction de recherche
function searchTasks() {
    const searchQuery = document.getElementById("searchInput").value.toLowerCase();
    const listElement = document.getElementById("taskList");
    
    const filteredTasks = tasks.filter(task => 
        task.name.toLowerCase().includes(searchQuery)
    );

    if (searchQuery === "") {
        Affichage();
        return;
    }

    listElement.innerHTML = ""; 
    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        if (task.done) li.classList.add("done");

        li.innerHTML = `
            <div>
                <strong>${task.name}</strong> <br>
                <small>Priorité: ${task.priority}</small>
            </div>
            <div>
                <button onclick="toggleStatus(${task.id})">Changer Statut</button>
            </div>
        `;
        listElement.appendChild(li);
    });
}