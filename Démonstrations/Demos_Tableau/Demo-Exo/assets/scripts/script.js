let noms = ["Bob", "Charlie", "Alice", "David", "Emma"];
let stock1, stock2;
console.log(noms);

noms.push("Fanny");
noms.unshift("Zach");
console.log(noms);

stock1 = noms[0];
stock2 = noms[6];
noms.pop();
noms.shift();
console.log(noms);
console.log(stock1, ",", stock2);

noms.splice(1, 1, "Carlos");
console.log(noms);

noms.splice(2, 0, "George", "Hannah");
console.log(noms);

noms = noms.filter(nom => nom !== "Emma");
console.log(noms);

const nomsEnMajuscules = noms.map(nom => nom.toUpperCase());
console.log(nomsEnMajuscules);

const nomsAvecE = noms.filter(nom => nom.startsWith("E"));
console.log(nomsAvecE);

const sousTableau = noms.slice(0, 3);
console.log(sousTableau);

let indexDavid = noms.indexOf("David");
console.log(indexDavid);

const chaineNoms = noms.join(", ");
console.log(chaineNoms);

