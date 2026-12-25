main();
async function main() {
    const desplegableLibros = document.getElementById('libro');
    const COLEGIOS = new enum_colegios;
    const desplegableColegios = document.getElementById('colegio');
    const labelColegios = document.getElementById('sel_colegio');

    const Libros = [];
    await obtenerLibros(Libros);

    const ESTRADA = [];
    FiltrarLibros(ESTRADA, Libros, {search_type: 1, ESTRADA: true});
    const SAN_MARCELO = [];
    FiltrarLibros(SAN_MARCELO, Libros, {search_type: 1, SAN_MARCELO: true});
    const SAN_LUCAS = [];
    FiltrarLibros(SAN_LUCAS, Libros, {search_type: 1, SAN_LUCAS: true});
    const JOSE_HERNANDEZ = [];
    FiltrarLibros(JOSE_HERNANDEZ, Libros, {search_type: 1, JOSE_HERNANDEZ: true});

    console.log(labelColegios);

    for (let i = 0; i < ESTRADA.length; i++) {
        desplegableLibros.appendChild(ESTRADA[i].ELEMENT);
    }
}

