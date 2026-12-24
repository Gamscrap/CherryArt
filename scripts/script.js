main();
async function main() {
    const desplegableLibros = document.getElementById('libro');
    const nuevoLibro = document.createElement('option');
    const COLEGIOS = new enum_colegios;

    const Libros = [];
    await obtenerLibros(Libros);

    const ESTRADA = [];
    

    for (let i = 0; i < Libros.length; i++) {
        desplegableLibros.appendChild(Libros[i].ELEMENT);
    }
}

