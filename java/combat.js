// le texte qui dit ce qui se passe
let message = document.getElementById("message");

// le bouton pour lancer le combat
let boutonCombat = document.getElementById("btn_combat");

// le premier personnage, c'est un objet avec ses infos
let personnage1 = {
    nom: "Arthur",
    vie: 100,
    attaque: 20,
    precision: 0.8,
    corps: document.getElementById("corps1"),
    barre: document.getElementById("vie1"),
    texte: document.getElementById("pv1"),
    degats: document.getElementById("degats1")
};

// le deuxieme personnage pareil
let personnage2 = {
    nom: "Hector",
    vie: 100,
    attaque: 15,
    precision: 0.7,
    corps: document.getElementById("corps2"),
    barre: document.getElementById("vie2"),
    texte: document.getElementById("pv2"),
    degats: document.getElementById("degats2")
};

// 1 c'est le tour d'Arthur et 2 c'est le tour d'Hector
let tour = 1;

// ca sert a arreter le combat a la fin
let minuteur;


// cette fonction change la barre verte et le texte des PV
function afficherVie(perso) {
    // la largeur de la barre c'est la vie en pourcentage
    perso.barre.style.width = perso.vie + "%";
    perso.texte.textContent = perso.vie + " PV";
}


// une attaque, la meme fonction pour les deux personnages
function attaquer(attaquant, adversaire) {

    // l'attaquant avance (le css fait le mouvement)
    attaquant.corps.classList.add("avance");

    // au bout de 400 millisecondes il revient
    setTimeout(function () {
        attaquant.corps.classList.remove("avance");
    }, 400);

    // math.random donne un nombre entre 0 et 1, si c'est plus petit que la precision ca touche
    if (Math.random() < attaquant.precision) {

        // l'adversaire perd de la vie
        adversaire.vie = adversaire.vie - attaquant.attaque;

        // pour pas avoir une vie negative
        if (adversaire.vie < 0) {
            adversaire.vie = 0;
        }

        afficherVie(adversaire);
        adversaire.degats.textContent = "-" + attaquant.attaque;
        message.textContent = attaquant.nom + " touche " + adversaire.nom + " !";

        // l'adversaire penche
        adversaire.corps.classList.add("touche");
        setTimeout(function () {
            adversaire.corps.classList.remove("touche");
        }, 400);

    } else {
        // sinon c'est rate
        adversaire.degats.textContent = "Raté !";
        message.textContent = attaquant.nom + " rate son attaque...";
    }

    // le texte des degats disparait apres 1 seconde
    setTimeout(function () {
        adversaire.degats.textContent = "";
    }, 1000);
}


// un tour de jeu, il est appelé toutes les 1,5 secondes
function jouerTour() {

    // si c'est le tour 1 Arthur attaque, sinon c'est Hector
    if (tour == 1) {
        attaquer(personnage1, personnage2);
        tour = 2;
    } else {
        attaquer(personnage2, personnage1);
        tour = 1;
    }

    // si quelqu'un n'a plus de vie le combat est fini
    if (personnage1.vie <= 0 || personnage2.vie <= 0) {

        // on arrete la repetition
        clearInterval(minuteur);

        // celui qui a encore de la vie gagne
        if (personnage1.vie > 0) {
            message.textContent = "Le vainqueur est " + personnage1.nom + " !";
        } else {
            message.textContent = "Le vainqueur est " + personnage2.nom + " !";
        }

        // on peut rejouer
        boutonCombat.disabled = false;
        boutonCombat.textContent = "Rejouer";
    }
}


// clic sur le bouton, on lance le combat
boutonCombat.addEventListener("click", function () {

    // on remet la vie a 100
    personnage1.vie = 100;
    personnage2.vie = 100;
    afficherVie(personnage1);
    afficherVie(personnage2);

    // Arthur commence
    tour = 1;
    message.textContent = "Le combat commence !";

    // on bloque le bouton pendant le combat
    boutonCombat.disabled = true;

    // setInterval repete jouerTour toutes les 1500 millisecondes
    minuteur = setInterval(jouerTour, 1500);
});
