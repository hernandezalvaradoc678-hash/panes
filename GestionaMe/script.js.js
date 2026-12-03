let vainilla = 0;
let chocolate = 0;
let azucar = 0;
let donachocolate = 0;
let cuernito = 0;
let crema = 0;
let oreja = 0;
let canastilla = 0;
let mantecada = 0;

function agregar(producto) {

    if (producto == "vainilla") vainilla++;
    if (producto == "chocolate") chocolate++;
    if (producto == "azucar") azucar++;
    if (producto == "donachocolate") donachocolate++;
    if (producto == "cuernito") cuernito++;
    if (producto == "crema") crema++;
    if (producto == "oreja") oreja++;
    if (producto == "canastilla") canastilla++;
    if (producto == "mantecada") mantecada++;
}

function ticket() {

    let precio1 = vainilla * 10;
    let precio2 = chocolate * 10;
    let precio3 = azucar * 12;
    let precio4 = donachocolate * 12;
    let precio5 = cuernito * 12;
    let precio6 = crema * 15;
    let precio7 = oreja * 8;
    let precio8 = canastilla * 17;
    let precio9 = mantecada * 8;

    let suma = precio1 + precio2 + precio3 +
               precio4 + precio5 + precio6 +
               precio7 + precio8 + precio9;

    alert(
    "PANADERIA PORCHE\n" +
    "       TICKET DE COMPRA\n" +
    "--------------------------\n" +
    "Concha de Vainilla: " + vainilla + "\n" +
    "Precio: $" + precio1 + "\n\n" +

    "Concha de Chocolate: " + chocolate + "\n" +
    "Precio: $" + precio2 + "\n\n" +

    "Dona de Azúcar: " + azucar + "\n" +
    "Precio: $" + precio3 + "\n\n" +

    "Dona de Chocolate: " + donachocolate + "\n" +
    "Precio: $" + precio4 + "\n\n" +

    "Cuernito con Chocolate: " + cuernito + "\n" +
    "Precio: $" + precio5 + "\n\n" +

    "Bigotes Rellenos de Crema: " + crema + "\n" +
    "Precio: $" + precio6 + "\n\n" +

    "Oreja de Chocolate:" + oreja + "\n" +
    "Precio: $" + precio7 + "\n\n" +

    "Canastilla:" + canastilla + "\n" +
    "Precio: $" + precio8 + "\n\n" +

    "Mantecada:" + mantecada + "\n" +
    "Precio: $" + precio9 + "\n\n" +
    
    "--------------------------\n" +
    "TOTAL A PAGAR: $" + suma + "\n" +
    "¡GRACIAS POR SU PREFERENCIA!"
    );
}