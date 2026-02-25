//ex.1
let valorX = Number(prompt("Digite o primeiro numero: "))
let valorY = Number(prompt("Digite o segundo numero: "))

let soma = 0
let menor
let maior

if (valorX < valorY){
    menor = valorX
    maior = valorY
}else{
    menor = valorY
    maior = valorX
}

for (let i = menor + 1; i < maior; i++){

    if (i % 2 != 0){ 
        soma = soma + i
    }

}

alert(soma)

// ex.2
let N = Number(prompt("Digite a quantidade de valores: "))

let contador = 1

while (contador <= N) {

    let X = Number(prompt("Digite um valor: "))

    if (X === 0) {
        alert("NULL")
    } 
    else if (X % 2 === 0 && X > 0) {
        alert("EVEN POSITIVE")
    } 
    else if (X % 2 === 0 && X < 0) {
        alert("EVEN NEGATIVE")
    } 
    else if (X % 2 !== 0 && X > 0) {
        alert("ODD POSITIVE")
    } 
    else {
        alert("ODD NEGATIVE")
    }

    contador++   
}

//ex.3
let N = Number(prompt("Digite um numero: "))

let resultado = ""

for (let i = 1; i <= 10; i++) {
    resultado += i + " x " + N + " = " + (i * N) + "\n"
}

alert(resultado)
