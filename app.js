// Clave de los ejercicios de edición y eliminación
const claveNombre = "localstorage_explicacion_nombre";

const nombreGuardar = document.getElementById("nombreGuardar");
const resultadoGuardar = document.getElementById("resultadoGuardar");

// ---------------------------------------------------------
// Ejercicio 1: guardar un campo
// Agrega cada nombre a una lista JSON bajo la clave "Nombre"
// ---------------------------------------------------------
function guardarNombre() {
    let nombre = document.getElementById("nombreGuardar").value.trim();

    if (nombre === "") {
        alert("Por favor ingrese el nombre");
        return;
    } else {
        let listaNombres = JSON.parse(localStorage.getItem("Nombre")) || [];
        listaNombres.push(nombre);
        localStorage.setItem("Nombre", JSON.stringify(listaNombres));

        document.getElementById("nombreGuardar").value = "";
        document.getElementById("resultadoGuardar").innerText = `Nombre guardado: ${nombre}`;
    }
}

// ---------------------------------------------------------
// Ejercicio 2: mostrar los nombres guardados
// ---------------------------------------------------------
function mostrarNombre() {
    let resultado = document.getElementById("resultadoMostrar");
    resultado.textContent = "";

    let listaNombres = JSON.parse(localStorage.getItem("Nombre")) || [];

    if (listaNombres.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No hay nombres guardados";
        resultado.appendChild(item);
    } else {
        listaNombres.forEach(function (nombre) {
            const item = document.createElement("li");
            item.textContent = nombre;
            resultado.appendChild(item);
        });
    }
}

// ---------------------------------------------------------
// Ejercicio 3: editar el campo guardado
// Guardar con la misma clave actualiza el valor anterior
// ---------------------------------------------------------
const formEditar = document.getElementById("formEditar");
const nombreEditar = document.getElementById("nombreEditar");
const resultadoEditar = document.getElementById("resultadoEditar");

formEditar.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nuevoNombre = nombreEditar.value.trim();

    if (nuevoNombre === "") {
        resultadoEditar.textContent = "Escribe el nuevo nombre.";
        return;
    }

    localStorage.setItem(claveNombre, nuevoNombre);
    resultadoEditar.textContent = "Nombre actualizado correctamente.";
    formEditar.reset();
});

// ---------------------------------------------------------
// Ejercicio 4: eliminar el campo guardado
// removeItem() elimina únicamente la clave usada en estos ejercicios
// ---------------------------------------------------------
const formEliminar = document.getElementById("formEliminar");
const resultadoEliminar = document.getElementById("resultadoEliminar");

formEliminar.addEventListener("submit", function (evento) {
    evento.preventDefault();

    localStorage.removeItem(claveNombre);
    resultadoEliminar.textContent = "Nombre eliminado.";
});

// ---------------------------------------------------------
// 3.8 Probar con un objeto
// LocalStorage solo almacena texto: se usa JSON.stringify() al guardar
// y JSON.parse() al leer
// ---------------------------------------------------------
const formMascota = document.getElementById("formMascota");
const resultadoMascota = document.getElementById("resultadoMascota");

formMascota.addEventListener("submit", (event) => {
    event.preventDefault();

    const mascota = {
        nombre: document.getElementById("mascota").value,
        raza: document.getElementById("raza").value,
        edad: Number(document.getElementById("edad").value)
    };

    localStorage.setItem("mascota", JSON.stringify(mascota));
    resultadoMascota.textContent = "Mascota guardada. Revísala en F12 > Application > Local Storage.";
    formMascota.reset();
});
