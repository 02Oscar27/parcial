let contador

function solicitarServicio() {

    contador++

    alert("Servicios solicitados: " + contador)

}

function registrar() {

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let edad = document.getElementById("edad").value;
    let ciudad = document.getElementById("ciudad").value;
    let celular= document.getElementById("celular").value;
    let email = document.getElementById("email").value;
    

    let regexNombre = /^[A-Za-zÑñ\s]{3,30}$/; //permite letras, ñ y espacios entre 3 y 30 caracteres
    let regexApellido = /^[A-Za-zÑñ\s]{3,30}$/; //permite letras, ñ y espacios entre 3 y 30 caracteres
    let regexEdad = /^[0-9]{1,3}$/; // 1 o 3 digitos
    let regexCiudad = /^[A-Za-zÑñ\s]{3,20}$/; //permite letras, ñ y espacios entre 3 y 20 caracteres
    let regexCelular = /^[0-9]{10}$/; // solo números exactamente 10 dígitos
     let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //usuario@dominio.com


   if(!regexNombre.test(nombre)){ //El texto que escribió el usuario cumple el patrón
        alert("Nombre inválido. Debe tener solo letras y mínimo 3 caracteres.");
    return;
    }

     if(!regexApellido.test(apellido)){ //El texto que escribió el usuario cumple el patrón
        alert("Apellido inválido. Debe tener solo letras y mínimo 3 caracteres.");
    return;
    }

    if(!regexEdad.test(edad)){
    alert ("edad inválido. Debe tener números. ");
    return;   
    }

     if(!regexCiudad.test(ciudad)){ //El texto que escribió el usuario cumple el patrón
        alert("Ciudad inválido. Debe tener solo letras y mínimo 3 caracteres.");
    return;
    }

    if(!regexCelular.test(celular)){
    alert ("Celular inválido. Debe tener exactamente 10 números. ");
    return;    
    }

    if(!regexEmail.test(email)){
        alert ("Correo inválido. Ejemplo correcto: usuario@gmail.com ")
    return;
    }

alert( "Formulario válido. Todos los datos son correctos. ");

}

document.getElementById("modoBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark")

})