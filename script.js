let contador

function solicitarServicio() {

    contador++

    alert("Servicios solicitados: " + contador)

}

function registrar() {

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
  

    let regexNombre = /^[A-Za-zÑñ\s]{3,30}$/; //permite letras, ñ y espacios entre 3 y 30 caracteres

    let regex = /@/


   if(!regexNombre.test(nombre)){ //El texto que escribió el usuario cumple el patrón
        alert("mensaje error.Nombre inválido. Debe tener solo letras y mínimo 3 caracteres.");
    
    }

    if (regex.test = correo) {
        alert("Correo válido");
    }

}

document.getElementById("modoBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark")

})