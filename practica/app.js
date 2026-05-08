let distancia= Number (prompt("escribe la distancia en km?"));
let precioKilometro= 1200;
let clima= prompt("esta lloviendo si/no")
let hora = Number(prompt("¿Qué hora es? (Formato 0-23)"));

let total= (distancia * precioKilometro);
if (clima === "si" && hora >= 20) {
    total = total + 3000;
    alert("Se aplicó recargo nocturno por lluvia.");
}

if (total<5000){
    
    alert("el precio minimo es de $5000");
} else{

    alert("el precio es "+total);
}