
let tasks = [];
let currentUser = null; // Pour Stocker le nom de l'utilisateur connecté

// partie de sauvegarde 

function saveToLocalStorage() {
    // Sauvegarde par utilisateur (Clé unique)
    if (currentUser) {
        localStorage.setItem(`tasks_${currentUser}`, JSON.stringify(tasks));
    }
    // Sauvegarde globale (Historique de l'ensemble du navigateur)
    localStorage.setItem('global_tasks_backup', JSON.stringify(tasks));
}

function loadUserTasks(username) {
    currentUser = username;
    const savedData = localStorage.getItem(`tasks_${currentUser}`);
    
    if (savedData) {
        tasks = JSON.parse(savedData);
    } else {
        tasks = []; 
    }
    Affichage();
}


function addTask() {
    const input = document.getElementById("taskInput");
    const priorityInput = document.getElementById("priorityInput");

    if (input.value.trim() === "") {
        alert("Veuillez saisir un nom de tâche !");
        return;
    }

    const newTask = {
        id: Date.now(), 
        name: input.value,
        priority: priorityInput.value,
        done: false
    };

    tasks.push(newTask);
    saveToLocalStorage(); // Sauvegarde après ajout
    Affichage();
    input.value = ""; // Vider l'input
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveToLocalStorage(); // Sauvegarde après suppression
    Affichage();
}

function toggleStatus(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    saveToLocalStorage(); // Sauvegarde après changement de statut
    Affichage();
}

function modifyTask(id) {
    const task = tasks.find(t => t.id === id);
    const newName = prompt("Modifier le nom de la tâche :", task.name);
    
    if (newName !== null && newName.trim() !== "") {
        task.name = newName;
        saveToLocalStorage(); // Sauvegarde après modification
        Affichage();
    }
}

function Affichage() {
    const liste = document.getElementById("taskList");
    const zoneInfo = document.getElementById("taskCount");
    
    if (!zoneInfo || !liste) return;

    const total = tasks.length;
    const terminees = tasks.filter(t => t.done).length;
    const restantes = total - terminees;

    zoneInfo.innerHTML = `
        <span>Total : <strong>${total}</strong></span> | 
        <span>Faites : <b style="color:green">${terminees}</b></span> | 
        <span>Restantes : <b style="color:red">${restantes}</b></span>
    `;

    const tachesTriees = [...tasks].sort((a, b) => {
        const aUrgent = a.name.toLowerCase().includes("urgent");
        const bUrgent = b.name.toLowerCase().includes("urgent");
        return bUrgent - aUrgent; 
    });

    liste.innerHTML = ""; 

    tachesTriees.forEach(task => {
        const li = document.createElement("li");
        if (task.done) li.classList.add("done");

        let indicateurUrgent = "";
        if (task.name.toLowerCase().includes("urgent")) {
            li.style.border = "2px dashed red";
            li.style.backgroundColor = "gold";
            indicateurUrgent = "<span style='color:red'>⚠️ [URGENT]</span> ";
        }

        li.innerHTML = `
            <div>
                ${indicateurUrgent} 
                <strong>${task.name}</strong> <br>
                <small>Priorité: ${task.priority} | Statut: ${task.done ? 'Faite' : 'À faire'}</small>
            </div>
            <div>
                <button class="btn-edit" onclick="modifyTask(${task.id})">Modifier</button>
                <button onclick="toggleStatus(${task.id})">${task.done ? 'Rétablir' : 'Terminer'}</button>
                <button class="btn-delete" onclick="deleteTask(${task.id})">Supprimer</button>
            </div>
        `;
        liste.appendChild(li);
    });
}