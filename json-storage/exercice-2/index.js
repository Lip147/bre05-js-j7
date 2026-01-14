let user = {
    firstName: "Harry",
    lastName: "Bow",
    motto: "C'est beau la vie !"
};

document.addEventListener("DOMContentLoaded", function () {

    let storedUser = sessionStorage.getItem("user");

    if (storedUser === null) {
        let userString = JSON.stringify(user);
        sessionStorage.setItem("user", userString);
        
    } else {
        let userObject = JSON.parse(storedUser);
        console.log(userObject);
    }
});