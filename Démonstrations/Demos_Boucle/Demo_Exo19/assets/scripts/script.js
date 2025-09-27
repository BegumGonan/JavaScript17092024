let justePrix = Math.floor((Math.random() * 10) + 1)
let proposition;
let tentative = 0;

do{
    proposition = parseInt(prompt("Veuillez soumettre votre proposition."));
    
    tentative = tentative + 1

    if((proposition < justePrix) || (proposition > justePrix)){
        if(proposition < justePrix){
            console.log("C'est plus.")
        } else if (proposition > justePrix){
            console.log("C'est moin.");
        }
    } else{
        console.log("C'est gagné!");
        console.log("Nombre de tentative(s);", tentative)
    }

} while (proposition !== justePrix);