// lista de materias para el autocompletado
const todasLasMaterias = [
    "Matemáticas", "Física", "Química", "Biología", "Historia",
    "Inglés", "Programación", "Base de Datos", "Redes",
    "Contabilidad", "Economía", "Arte", "Educación Física"
];

// ciudades de cada estado
const ciudades = {
    "Jalisco": ["Guadalajara", "Zapopan", "Puerto Vallarta"],
    "Nuevo León": ["Monterrey", "San Pedro", "Apodaca"],
    "Ciudad de México": ["Coyoacán", "Tlalpan", "Iztapalapa"],
    "Yucatán": ["Mérida", "Valladolid", "Progreso"],
    "Puebla": ["Puebla", "Cholula", "Atlixco"]
};

let materiasSeleccionadas = [];

const inputMaterias = document.getElementById("materias");
const listaSugerencias = document.getElementById("sugerencias");
const contenedorEtiquetas = document.getElementById("listaMaterias");

// ---------- AUTOCOMPLETADO ----------
inputMaterias.addEventListener("input", function () {
    const texto = inputMaterias.value.toLowerCase();
    listaSugerencias.innerHTML = "";

    if (texto === "") {
        listaSugerencias.style.display = "none";
        return;
    }

    const filtradas = todasLasMaterias.filter(function (m) {
        return m.toLowerCase().includes(texto) && !materiasSeleccionadas.includes(m);
    });

    filtradas.forEach(function (materia) {
        const li = document.createElement("li");
        li.textContent = materia;
        li.addEventListener("click", function () {
            agregarMateria(materia);
        });
        listaSugerencias.appendChild(li);
    });

    listaSugerencias.style.display = filtradas.length > 0 ? "block" : "none";
});

// si le da enter agarra la primera sugerencia
inputMaterias.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        const primera = listaSugerencias.querySelector("li");
        if (primera) {
            agregarMateria(primera.textContent);
        }
    }
});

function agregarMateria(materia) {
    materiasSeleccionadas.push(materia);
    inputMaterias.value = "";
    listaSugerencias.style.display = "none";
    pintarEtiquetas();
}

function pintarEtiquetas() {
    contenedorEtiquetas.innerHTML = "";
    materiasSeleccionadas.forEach(function (materia, i) {
        const etiqueta = document.createElement("div");
        etiqueta.className = "etiqueta";
        etiqueta.innerHTML = materia + "<span>x</span>";
        // para quitar la materia
        etiqueta.querySelector("span").addEventListener("click", function () {
            materiasSeleccionadas.splice(i, 1);
            pintarEtiquetas();
        });
        contenedorEtiquetas.appendChild(etiqueta);
    });
}

// ---------- ESTADO / CIUDAD ----------
const selectEstado = document.getElementById("estado");
const selectCiudad = document.getElementById("ciudad");

selectEstado.addEventListener("change", function () {
    selectCiudad.innerHTML = '<option value="">-- Selecciona --</option>';

    if (selectEstado.value === "") {
        selectCiudad.disabled = true;
        return;
    }

    ciudades[selectEstado.value].forEach(function (c) {
        const opcion = document.createElement("option");
        opcion.value = c;
        opcion.textContent = c;
        selectCiudad.appendChild(opcion);
    });
    selectCiudad.disabled = false;
});

// ---------- VISTA PREVIA DE LA IMAGEN ----------
const inputImagen = document.getElementById("imagen");
const vistaPrevia = document.getElementById("vistaPrevia");

inputImagen.addEventListener("change", function () {
    const archivo = inputImagen.files[0];
    if (archivo) {
        vistaPrevia.src = URL.createObjectURL(archivo);
        vistaPrevia.style.display = "block";
    }
});

// ---------- ENVIAR ----------
const formulario = document.getElementById("formRegistro");
const mensajeError = document.getElementById("mensajeError");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const genero = document.querySelector('input[name="genero"]:checked');
    const telefono = document.getElementById("telefono").value;
    const fecha = document.getElementById("fechaNacimiento").value;

    // validaciones basicas
    if (nombre === "" || apellido === "" || correo === "" || !genero || telefono === "" || fecha === "") {
        mensajeError.textContent = "Por favor llena todos los campos obligatorios (*)";
        return;
    }
    if (!correo.includes("@") || !correo.includes(".")) {
        mensajeError.textContent = "El correo no es válido";
        return;
    }
    if (telefono.length !== 10) {
        mensajeError.textContent = "El teléfono debe tener 10 dígitos";
        return;
    }
    mensajeError.textContent = "";

    const hobbies = [];
    document.querySelectorAll('input[name="hobby"]:checked').forEach(function (h) {
        hobbies.push(h.value);
    });

    const imagen = inputImagen.files[0] ? inputImagen.files[0].name : "Sin imagen";

    const datos = [
        ["Nombre completo", nombre + " " + apellido],
        ["Correo", correo],
        ["Género", genero.value],
        ["Teléfono", telefono],
        ["Fecha de nacimiento", fecha],
        ["Materias", materiasSeleccionadas.join(", ")],
        ["Hobbies", hobbies.join(", ")],
        ["Imagen", imagen],
        ["Dirección", document.getElementById("direccion").value],
        ["Estado / Ciudad", selectEstado.value + " / " + selectCiudad.value]
    ];

    let filas = "";
    datos.forEach(function (d) {
        filas += "<tr><td>" + d[0] + "</td><td>" + d[1] + "</td></tr>";
    });
    document.getElementById("tablaResultado").innerHTML = filas;

    document.getElementById("modal").style.display = "flex";
});

document.getElementById("btnCerrar").addEventListener("click", function () {
    document.getElementById("modal").style.display = "none";
});
