// 03-modularizacao.js
// Organizar para não repetir código
// Organizar para ter responsabilidades bem definidas

// function
function foo(a, b, op) {
    if (op === "soma") {
        return a + b;
    }
    if (op === "subtracao") {
        return a - b;
    }
    if (op === "multiplicacao") {
        return a * b;
    }
    if (op === "divisao") {
        return a / b;
    }
}

function soma(a, b) {
    return a + b;
}

function subtracao(a, b) {
    return a - b;
}

function multiplicacao(a, b) {
    return a * b;
}

function divisao(a, b) {
    return a / b;
}

function bar(a, b, op) {
    if (op === "soma") {
        return soma(a, b);
    }
    if (op === "subtracao") {
        return subtracao(a, b);
    }
    if (op === "multiplicacao") {
        return multiplicacao(a, b);
    }
    if (op === "divisao") {
        return divisao(a, b);
    }
}

const calculadora = {
    soma: soma,
    subtracao: subtracao,
    multiplicacao: multiplicacao,
    divisao: divisao,
}

function baz(a, b, op) {
    return calculadora[op](a, b);
}

// class
class Calculadora {
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }

    soma() {
        return this.a + this.b;
    }

    subtracao() {
        return this.a - this.b;
    }

    multiplicacao() {
        return this.a * this.b;
    }

    divisao() {
        return this.a / this.b;
    }
}