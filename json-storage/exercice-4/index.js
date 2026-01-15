let user = {
    firstName: "Harry",
    lastName: "Bow",
    motto: "C'est beau la vie !"
};

document.addEventListener("DOMContentLoaded", function () {

    // Vérifie si la donnée "user" existe dans le sessionStorage
    let storedUser = sessionStorage.getItem("user");

    // Si elle n'existe pas
    if (storedUser === null) {
        // Transformer l'objet en JSON
        let userJSON = JSON.stringify(user);

        // Stocker dans le sessionStorage
        sessionStorage.setItem("user", userJSON);
    } else {
        // Si elle existe : transformer la string JSON en objet JavaScript
        let userObject = JSON.parse(storedUser);

        // Afficher l'objet dans la console
        console.log(userObject);
    }
});
