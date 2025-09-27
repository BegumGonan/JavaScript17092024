//Boucle while pour validation d'entrée
let nombre = Number(prompt("Entrez une valeur entre 1 et 10"));

//Tant que l'entrée n'est pas valide, continuer à demander
while(isNaN(nombre) || (nombre < 1) || (nombre > 10)){
    console.log("Valeur invalide. Essayer de nouveau.");
    nombre = Number(prompt("Entrez une valeur entre 1 et 10"));
}

//Boucle de while pour validation de fake mot de passe
const motDePasseCorrect = "Javascript";
let tentativeMotDePasse;

do{
    tentativeMotDePasse = prompt("Entrez votre mot de passe;");

    if(tentativeMotDePasse !== motDePasseCorrect){
        console.log("Mot de passe incorect. Essayer de nouveau.");
    } else{
        console.log("Mot de passe trouvé, bienvenue!");
    }

} while (tentativeMotDePasse !== motDePasseCorrect);

// Tableau + Boucle

let arrayFruit = ["Pomme", "Poire", "Banane"];
let arrayNote = new Array();
arrayFruit.push("Abricot");

arrayFruit.pop();
console.log(arrayFruit);

for (let i = 0; i < arrayFruit.length; i++){
    console.log(`Fruits ${i+1} : ${arrayFruit[i]}`)
}

let nombres = []
for (let i = 1; i <= 10; i++){
    nombres.push(i)
}

console.log(nombres);