// Fonction testAge qui prend un paramètre age
function testAge(age) {
    // La fonction retourne une Promise
    return new Promise((resolve, reject) => {

        // Si l'âge est supérieur ou égal à 18
        if (age >= 18) {
            // La Promise est résolue (succès)
            resolve("Autorisation accordée.");
        } else {
            // Sinon, la Promise est rejetée (échec)
            reject("Autorisation refusée");
        }
    });
}

// Le code s'exécute une fois que le DOM est complètement chargé
window.addEventListener("DOMContentLoaded", () => {

    // Test de la fonction avec l'âge 42
    testAge(42)
        // Si la Promise est résolue
        .then(response => console.log("42 ans :", response))
        // Si la Promise est rejetée
        .catch(error => console.log("42 ans :", error));

    // Test de la fonction avec l'âge 16
    testAge(16)
        // Si la Promise est résolue
        .then(response => console.log("16 ans :", response))
        // Si la Promise est rejetée
        .catch(error => console.log("16 ans :", error));
});
