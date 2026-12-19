// je prend le bouton du dark mode avec son id
const bouton = document.getElementById("btn_mode");

// je prend tous les elements qui doivent changer de couleur
const elements = document.querySelectorAll("#titre_head, #titre_dlc, .pres, .actu, .dlc, .wiki, .perso, .reseau_s, .menu, .arene");

// quand on clique sur le bouton ca fait ce qu'il y a dedans
bouton.addEventListener("click", function () {

    // ca met la classe light sur le body si elle y est pas, et ca l'enleve si elle y est deja
    document.body.classList.toggle("light");

    // le foreach fait pareil pour chaque element de la liste
    elements.forEach(function (element) {
        element.classList.toggle("light");
    });

    // si le body a la classe light on est en mode clair
    if (document.body.classList.contains("light")) {
        bouton.textContent = "🌙 Dark Mode";
    } else {
        bouton.textContent = "☀️ Light Mode";
    }
});


// je prend le bouton burger
const burger = document.getElementById("btn_burger");

// je prend le menu
const menu = document.getElementById("menu");

// je prend le fond sombre
const fond = document.getElementById("fond");

// cette fonction ouvre ou ferme le menu
function basculerMenu() {
    // ca ajoute ou ca enleve la classe ouvert, et le css fait les animations
    burger.classList.toggle("ouvert");
    menu.classList.toggle("ouvert");
    fond.classList.toggle("ouvert");
}

// clic sur le burger
burger.addEventListener("click", basculerMenu);

// clic sur le fond sombre ca ferme aussi
fond.addEventListener("click", basculerMenu);
