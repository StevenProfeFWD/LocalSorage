const nombre = document.getElementById("nombre")
const correo = document.getElementById("correo")
const contra = document.getElementById("contra")
const btnEnviar = document.getElementById("btnEnviar")
const impresionNombres = document.getElementById("impresionNombres")

let listaPersonas = JSON.parse(localStorage.getItem("users")) || []

btnEnviar.addEventListener("click", function () {
    if(nombre.value.trim() === "" || correo.value.trim() === "" || contra.value.trim() === ""){
        alert("Datos incompletos, rellenalos")
    } else{
        let persona = {
            nombre: nombre.value,
            correo: correo.value,
            contra: contra.value
        }

        listaPersonas.push(persona)
        console.log(listaPersonas);

        // Localstorage se compone de 2 métodos: setItem() y getItem()

        localStorage.setItem("users", JSON.stringify(listaPersonas))
        
        nombre.value = ""
        correo.value = ""
        contra.value = ""

        visualizarInfo()

    }
})

function visualizarInfo() {
    impresionNombres.textContent = ""

    for (let index = 0; index < listaPersonas.length; index++) {
        const element = listaPersonas[index];
        console.log(element);
        let informacionPersonal = document.createElement("p")
        informacionPersonal.textContent = `Nombre usuario: ${listaPersonas[index].nombre} correo: ${listaPersonas[index].correo}`
        impresionNombres.appendChild(informacionPersonal)
    }
}