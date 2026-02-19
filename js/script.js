console.log("Mateo Riveros - Proyecto Fundamentos Web");

const boton = document.getElementById("miBoton");

boton.addEventListener("click", function() {
    const nombre = document.getElementById("nombre").value;
    alert("Hola " + nombre + ", gracias por enviar el formulario.");
});
