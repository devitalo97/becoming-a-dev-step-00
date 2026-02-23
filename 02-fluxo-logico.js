// 02-fluxo-logico.js

// condicionais
// if/else/else if
let a = 10;

if (a === 10) {
    a = 11;
} else if (a === 11) {
    a = 12;
} else {
    a = 10;
}

// operadores lógicos
// AND (&&)
// if (true && true) {
if (a === 10 && typeof a === "number") {
    a = 11;
}

// OR (||)
// if (true || false) {
if (a === 10 || typeof a === "number") {
    a = 12;
}

// NOT (!)
if (!(a === 10)) {
    a = 9;
}

// loops
// for
// for (let i = 0; i < 10; i++)
// for (let i = 1; i < 10; i++)
// for (let i = 2; i < 10; i++)
// ...
// for (let i = 10; i < 10; i++)
for (let i = 0; i < 10; i++) {
    // faça alguma coisa
}

// while
let i = 0;
while (i < 10) {
    // faça alguma coisa
    i++;
}

// do/while
let j = 0;
do {
    // faça alguma coisa
    j++;
} while (j < 10);



