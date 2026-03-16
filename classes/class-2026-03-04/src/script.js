// Exemplo de Loop For
const cars = ["BMW", "Volvo", "Saab", "Ford"];
let tamanho = cars.length

let text1 = "";
for (let contadora = 0; contadora < tamanho; contadora++) {
    text1 = text1 + cars[contadora] + "<br>";
    //console.log(cars[contadora])

    //document.getElementById("demo").innerHTML = text1;
}

for (let i = 0; i <= 5; i++) {
    //console.log(i);
}

// Exemplo de Loop While
let countNumber = 0;

//while (countNumber < 10) {
    //console.log(countNumber + 1);
//}

// Exemplo de Loop Do While
text2 = "";
let = a = 0;

do {
    text2 = text2 + "<br>The number is " + a;
    a++;
    //document.getElementById("demo").innerHTML = text2;
}
while (a < 10);

// Exemplo de Break
let text3 = "";

for (let b = 0; b < 10; b++){
    if (b === 3) {break;}
    text3 += "The number is " + b + "<br>";
    //document.getElementById("demo").innerHTML = text3;
    
}

// Exemplo de Break em Switch
switch (new Date().getDay()) {
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
        break;
}

