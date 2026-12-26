main();
async function main() {
    const desplegableLibros = document.getElementById('libro');
    const desplegableColegios = document.getElementById('colegio');
    const COLEGIOS = new enum_colegios;
    const doc_ENVIAR = document.getElementById('END');
    const Button_Add = document.getElementById('Add');
    const LibrosSeleccionados = document.getElementById('libros_seleccionados');
    const Test = document.createElement('p');
    Test.textContent = "test";

    const Libros = [];
    await async_obtenerLibros_ISBN(Libros);
    //Obtiene todos los ISBN de todos los libros cargados hasta el momento (en json)

    const ESTRADA = [];
    await async_FiltrarLibros(ESTRADA, Libros, {search_type: 1, ESTRADA: true});
    const SAN_MARCELO = [];
    await async_FiltrarLibros(SAN_MARCELO, Libros, {search_type: 1, SAN_MARCELO: true});
    const SAN_LUCAS = [];
    await async_FiltrarLibros(SAN_LUCAS, Libros, {search_type: 1, SAN_LUCAS: true});
    const JOSE_HERNANDEZ = [];
    await async_FiltrarLibros(JOSE_HERNANDEZ, Libros, {search_type: 1, JOSE_HERNANDEZ: true});

    let Colegio_Index = 0;
    let Lib_selected = 0;

    Colegio_Index = await async_CargarDesplegableLibros(
        desplegableColegios,
        desplegableLibros,
        ESTRADA,
        SAN_MARCELO,
        SAN_LUCAS,
        JOSE_HERNANDEZ
    );

    desplegableLibros.addEventListener('change', (event) => {
        Lib_selected = event.currentTarget.value;
        console.log(Colegio_Index);
        console.log(Lib_selected);
    });

    Button_Add.addEventListener('click', (event) => {
        if (Lib_selected != 0) {
            LibrosSeleccionados.appendChild(Test);
            console.log("aqui");
        }
    });
}

