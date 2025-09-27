// Déclaration d'un variable
let age = 18;

// let age = prompt("Veuillez saisir votre àge:")
// let age = parseInt(promp("Veuillez saisir votre àge:")) -> number

// Vérifier l'àge et afficher des message différrents
if((age < 0) && (age > 120)){
    console.log("Vous n'êtes pas sencé remplir ce formulaire...");
}
else{
    if(age < 13){
        console.log("Vous ëtes enfant.");
    } else if((age >= 13) && (age < 18)){
        console.log("Vous ëtes un adolescent.");
    } else if((age >= 18) && (age < 65)){
        console.log("Vous ëtes un adulte.");
    }
    else{
        console.log("Vous ëtes un senior.");
    }
}

if (age %2 === 0){
    console.log("L'àge est un nombre pair.");
} else{
    console.log("L'àge est un nombre impair.");
}

//Utilisation de la condition ternaire ex: pour un message rapide
let autorisation = (age >= 18) ? "Autorisé à conduire" : "T'est piéton!"

console.log(`Autorisation : ${autorisation}`);