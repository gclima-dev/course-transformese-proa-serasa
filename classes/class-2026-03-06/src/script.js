// Utilizando o método padStart()
let text01 = "5";
let text02 = "4";

text01 = text01.padStart(10, '9');
text02 = text02.padStart(4, '0');

console.log(text01);
console.log(text02);

// Utilizando o método padEnd()
let  text03 = '7';
let text04 = '4';

text03 = text03.padEnd(3, '0');
text04 = text04.padEnd(4, '1');

console.log(text03);
console.log(text04);

// Utilizando o método repeat()
let fruta01 = 'Laranja';
let fruta02 = 'Maçã ';

let repeticao01 = fruta01.repeat(4);
let repeticao02 = fruta02.repeat(6);

console.log(repeticao01);
console.log(repeticao02);

// Utilizando o método replace()
let text05 = 'Please visit Microsoft!';
let text06 = 'Please visit Microsoft and Microsoft!';
let text07 = 'Code cOde CoDe CodE CODE';
let car = 'Impala';

let newText05 = text05.replace('Microsoft', 'W3Schools');
let newText06 = text06.replace('Microsoft', 'FreeCodeCamp');
let newText07 = text07.replace(/code/gi, 'VsCode');
let newCar = car.replace('Impala', 'Supra');

console.log(text05);
console.log(newText05);
console.log(text06);
console.log(newText06);
console.log(text07);
console.log(newText07);
console.log(car);
console.log(newCar);

// Utilizando o método replaceAll()
let phrase = 'I love cars. Cars are very cool. Racing cars enchant me!';

phrase = phrase.replaceAll('cars', 'motorcycles');
phrase = phrase.replaceAll('Cars', 'Motorcycles');

console.log(phrase);

// Utilizando método split()
let saudacao = 'Olá, seja bem-vindo!';
let exSplit = saudacao.split(' ')

console.log(exSplit);

// Utilizando método indexOf() e lastIndexOf()
let example = 'Please, find where "find" occurs';
let exIndexof = example.indexOf('find');
let exLastIndexOf = example.lastIndexOf('find');

console.log(exIndexof);
console.log(exLastIndexOf);

//utilizando método includes()
let helloWorld = 'Hello World!! Welcome to the universe!!!';
let exIncludes = helloWorld.includes('World', 'universe');

console.log(exIncludes);

// Utilizando método startsWith()
let helloWorld02 = 'Hello World!!';
let exStartsWith01 = helloWorld02.startsWith('Hello');
let exStartsWith02 = helloWorld02.startsWith('World');

console.log(exStartsWith01);
console.log(exStartsWith02);

// Utilizando o método endsWith()
let nome = 'Guilherme Caetano';
let exEndsWith = nome.endsWith('Caetano');

console.log(exEndsWith);