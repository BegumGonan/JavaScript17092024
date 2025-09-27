let nb1 = 5;
let nb2 = 7;
let nb3;

console.log("Avant: nb1=", nb1, "et nb2=", nb2)

nb3 = nb1;
nb1 = nb2;
nb2 = nb3;

console.log("Après: nb1=", nb1, "et nb2=", nb2)