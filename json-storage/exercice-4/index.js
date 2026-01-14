window.addEventListener("DOMContentLoaded", function () {
    let username = sessionStorage.getItem("username");

    if (username === null) {
        username = window.prompt("Veuillez saisir votre nom :");

        if (username !== null && username !== "") {
            sessionStorage.setItem("username", username);
        }
    } else {
        window.alert("Bonjour " + username + " !");
    }
});
