alert("quando você for digitar uma cor, tem que ser em inglês, apenas nessa linguagem ou em HEX de 6 digitos, okay?")

function vermelho() {
    document.body.style.backgroundColor= "red";
}

function verde() {
    document.body.style.backgroundColor = "green";
}

function azul() {
    document.body.style.backgroundColor = "blue";
}

function amarelo() {
    document.body.style.backgroundColor = "yellow";
}

function aleatoria() {
    const cor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.body.style.backgroundColor = cor;
}

function aplicarCor() {
    const AplicarCor = document.querySelector('.AplicarCor').value;

    document.body.style.backgroundColor = AplicarCor;
}