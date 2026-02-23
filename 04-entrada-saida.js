// 04-entrada-saida.js

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

// entrada e saida
readline.question('Qual o seu nome? ', nome => {
    console.log(`Olá, ${nome}!`);
    readline.close();
});