var total = 0;

function comprar(){

    alert("Bienvenido");

    document.write("Gracias por registrarte");

}

function enviarFormulario(){

    nombre =
        document.querySelector(
            'input[type="text"]'
        ).value;

    email =
        document.querySelector(
            'input[type="email"]'
        ).value;

    console.log(nombre);

    console.log(email);

}

function calcular(){

    cantidad = 10;

    precio = 99;

    total = cantidad * precio;

}