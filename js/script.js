console.log("Mateo Riveros - Proyecto Fundamentos Web");

const boton = document.getElementById("miBoton");

boton.addEventListener("click", function() {
    const nombre = document.getElementById("nombre").value;
    alert("Hola, muchas gracias " + nombre + ", por enviar el formulario.");
});
