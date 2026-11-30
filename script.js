const formulaire = document.querySelector("form");

formulaire.addEventListener("submit", function (event) {
    // Empêche l'envoi réel vers "/inscription" (évite une erreur de page introuvable)
    event.preventDefault();

    // Récupération des valeurs des champs
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const mdp = document.getElementById("mdp").value;

    // Vérification simple de la longueur du mot de passe
    if (mdp.length < 6) {
        alert("Le mot de passe doit contenir au moins 6 caractères.");
        return;
    }

    // Affichage dans la console du navigateur (F12)
    console.log("Données du formulaire :", { nom, prenom, email });

    alert(`Inscription réussie pour ${prenom} ${nom} (${email}) !`);

    // Réinitialise les champs du formulaire
    formulaire.reset();
});
