let nombre1 = parseInt(prompt("Entrer le nombre1"));
let operateur = prompt("Entrer l'operateur;");
let nombre2 = parseInt(prompt("Entrer le nombre2"));

if (operateur === "+"){
    console.log(`${nombre1} + ${nombre2} = ${nombre1+nombre2}`);
} else if(operateur === "*"){
    console.log(`${nombre1} * ${nombre2} = ${nombre1*nombre2}`);
} else if(operateur === "-"){
    console.log(`${nombre1} - ${nombre2} = ${nombre1-nombre2}`);
} else if(operateur === "/"){
    if((nombre1 === 0) && (nombre2 === 0))
    console.log("Division par 0");

    else{
    console.log(`${nombre1} / ${nombre2} = ${nombre1/nombre2}`);
    }
} else{
    console.log("Opérateur inconnue.");
}