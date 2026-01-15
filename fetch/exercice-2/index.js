// URL de l'API
let url = "https://corsproxy.io/?" + encodeURIComponent(
    "https://maridoucet.sites.3wa.io/user-api/users"
);

// Appel de l'API avec fetch
fetch(url)
    // La réponse du serveur est transformée en JSON
    .then(response => response.json())

    // Les données JSON récupérées sont disponibles ici
    .then(data => {
        // Affichage dans la console
        console.log(data);
    })

    // Gestion des erreurs
    .catch(error => {
        console.error("Erreur lors du fetch :", error);
    });
