function calcularMedia(notas) {
    let soma = 0;

    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }

    let media = soma / notas.length;

    return media;
}

let notas = [];

for (let i = 0; i < 5; i++) {
    let nota = Number(prompt("Digite a " + (i + 1) + "ª nota:"));

    notas.push(nota);
}

let resultado = calcularMedia(notas);

alert("Notas: " + notas.join(", ") + "\nMédia: " + resultado.toFixed(2));