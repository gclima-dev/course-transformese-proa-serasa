// Utilizando o método charAt()
let texto = "Abacate";
let exemploCharAt = texto.charAt(1);

console.log(exemploCharAt);

// Utilizando o método charCodeAt()
let exemploCharCodeAt = texto.charCodeAt(6);

console.log(exemploCharCodeAt);

// Utilizando o método codePointAt()
let exemploCodePointAt = texto.codePointAt(6);

console.log(exemploCodePointAt);

//Utilizando o método At()
let exemploAt = texto.at(-2);
let exemploAtComoArray = texto[2];
console.log(exemploAt);
console.log(exemploAtComoArray);

// Utilizando o método concat()
let texto2 = "Verde";
let texto3 = texto.concat(" ", texto);
console.log9texto03;

// Utilizando o método slide()
let frutas = "Banana, Maçã, Uva";
let exemploSlice = frutas.slice(2, 11);
console.log(exemploSlice);

// Utilizando o yoUpperCase() e yoLowerCase()
let carro = "Gol gti";
let carro2 = "IMPALA";

let exemploLowerCase = carro2.toLowerCase();
let exemploUpperCase = carro.toUpperCase();

console.log(exemploLowerCase);
console.log(exemploUpperCase);