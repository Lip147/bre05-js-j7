function reductionJeunes(age) {
    return new Promise((resolve, reject) => {

        if (age < 25) {
            // Moins de 25 ans
            resolve("Réduction jeunes");
        } else if (age > 65) {
            // Plus de 65 ans
            resolve("Réduction Séniors");
        } else {
            // Entre 25 et 65 ans
            reject("Pas de réduction");
        }
    });
}

window.addEventListener("DOMContentLoaded", () => {

    // Test avec 15 ans
    reductionJeunes(15)
        .then(response => console.log("15 ans :", response))
        .catch(error => console.log("15 ans :", error));

    // Test avec 32 ans
    reductionJeunes(32)
        .then(response => console.log("32 ans :", response))
        .catch(error => console.log("32 ans :", error));

    // Test avec 70 ans
    reductionJeunes(70)
        .then(response => console.log("70 ans :", response))
        .catch(error => console.log("70 ans :", error));
});
