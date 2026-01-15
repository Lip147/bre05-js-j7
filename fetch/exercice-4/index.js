// URL de l'API (avec proxy CORS)
let url = "https://corsproxy.io/?" + encodeURIComponent(
    "https://maridoucet.sites.3wa.io/user-api/create-user"
);

// Création de l'objet FormData
let formData = new FormData();
formData.append('username', "JonasV");
formData.append('firstName', "Jonas");
formData.append('lastName', "VIVIER");
formData.append('email', "jonasvivier@3wa.io");

// Configuration de la requête POST
let body = {
    method: 'POST',
    body: formData
};

// Envoi des données avec fetch
fetch(url, body)
    .then(response => response.json()) // conversion de la réponse en JSON
    .then(data => {
        console.log("Utilisateur créé :", data);
    })
    .catch(error => {
        console.error("Erreur lors de l'envoi :", error);
    });
