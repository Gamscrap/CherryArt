main();
async function main() {
    const desplegableLibros = document.getElementById('libro');
    const desplegableColegios = document.getElementById('colegio');
    const COLEGIOS = new enum_colegios;
    const doc_ENVIAR = document.getElementById('END');
    const Button_Add = document.getElementById('Add');
    const LibrosSeleccionados = document.getElementById('libros_seleccionados');
    const pepe = document.getElementById('pepe');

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
    let Lib_info = new Libro;

    //Esto devuelve un evento para colegios, para que se carge el desplegable de libros dependiendo que colegio
    //esta seleccionado.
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
        const isbnBuscado = Lib_selected;

        Lib_info = null;

        async_BuscarLibro_ISBN(isbnBuscado).then((libro) => {

            // Comprobamos que siga seleccionado el mismo libro
            if (Lib_selected === isbnBuscado) {
                Lib_info = libro;
            }

        }).catch((error) => {
            console.error("Error al buscar el libro:", error);
        });
    });


    const LIBROS_SELECCIONADOS = new Map();

    Button_Add.addEventListener('click', () => {
        if (Lib_selected != 0 && Lib_info != null) {
            
            let Lib_exist = false;
            if (LIBROS_SELECCIONADOS.has(Lib_info.get_isbn())) {
                let save = [];                
                save = LIBROS_SELECCIONADOS.get(Lib_info.get_isbn());                
                save[1]++;
                save[0].childNodes.item(0).childNodes.item(1).textContent = "x" + save.at(1);
                LIBROS_SELECCIONADOS.set(Lib_info.get_isbn(), save);
                Lib_exist = true;

            } else {
                let isbn = Lib_info.get_isbn();
                LIBROS_SELECCIONADOS.set(Lib_info.get_isbn(), [Lib_info.TABLE, 1]); 
                //El primer valor es el elemento y el segundo la cantidad

                Lib_info.buttons_event(0, LIBROS_SELECCIONADOS, isbn, LibrosSeleccionados);
                Lib_info.buttons_event(1, LIBROS_SELECCIONADOS, isbn, LibrosSeleccionados);
            }            

            let arr = [];
            arr = LIBROS_SELECCIONADOS.get(Lib_info.get_isbn());

            if (!Lib_exist) {
                LibrosSeleccionados.appendChild(arr.at(0));
            }
        }
    });

    pepe.addEventListener('click', (ev) => {
        console.log(LIBROS_SELECCIONADOS);
    });
}

