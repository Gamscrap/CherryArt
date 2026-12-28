// @ts-check

main();
async function main() {
    const DOM_select_colegio_desplegable = document.getElementById('colegio'); 
    const DOM_select_libro_desplegable = document.getElementById('libro');    
    const DOM_button_Add = document.getElementById('Add');
    const DOM_div_LibrosSeleccionados = document.getElementById('libros_seleccionados');
    //DOM_[element_type]_[id]_[other]
    //DOM: indica que son elementos de html
    //element_type, que elemento es; id, su id; other, otra info util.

    const pepe = document.getElementById('pepe');
    //este es de prueba, cuando no lo necesite lo borrare, por ahora lo dejo asi

    if (
        DOM_select_colegio_desplegable === null ||
        DOM_select_libro_desplegable === null ||
        DOM_button_Add === null ||
        DOM_div_LibrosSeleccionados === null ||
        pepe === null
    ) {
        console.error("Error con la visualización de la página");
        return;
    }



    const Arr_Libro_Libros = Array(); //Arr_[tipo de dato o clase]_[nombre]
    await async_obtenerLibros_ISBN(Arr_Libro_Libros);

    const Arr_Libro_ESTRADA = Array();
    await async_FiltrarLibros(Arr_Libro_ESTRADA, Arr_Libro_Libros, {search_type: 1, ESTRADA: true});
    const Arr_Libro_SAN_MARCELO = Array();
    await async_FiltrarLibros(Arr_Libro_SAN_MARCELO, Arr_Libro_Libros, {search_type: 1, SAN_MARCELO: true});
    const Arr_Libro_SAN_LUCAS = Array();
    await async_FiltrarLibros(Arr_Libro_SAN_LUCAS, Arr_Libro_Libros, {search_type: 1, SAN_LUCAS: true});
    const Arr_Libro_JOSE_HERNANDEZ = Array();
    await async_FiltrarLibros(Arr_Libro_JOSE_HERNANDEZ, Arr_Libro_Libros, {search_type: 1, JOSE_HERNANDEZ: true});

    let Int_Colegio_Index = 0; //[tipo de dato o clase]_[nombre]...
    let Int_Lib_selected = 0;
    let Libro_Lib_info = new Libro("0","undefined");

    //Esto devuelve un evento para colegios, para que se carge el desplegable de libros dependiendo que colegio
    //esta seleccionado.
    Int_Colegio_Index = await async_CargarDesplegableLibros(
        DOM_select_colegio_desplegable,
        DOM_select_libro_desplegable,
        Arr_Libro_ESTRADA,
        Arr_Libro_SAN_MARCELO,
        Arr_Libro_SAN_LUCAS,
        Arr_Libro_JOSE_HERNANDEZ
    );

    
    DOM_select_libro_desplegable.addEventListener('change', (event) => {
        if (!(event.currentTarget instanceof HTMLSelectElement)) {
            throw new TypeError("Se esperaba un elemento SELECT");
        }
        Int_Lib_selected = Number(event.currentTarget.value);

        const isbnBuscado = String(Int_Lib_selected);

        Libro_Lib_info = new Libro("0","undefined");

        async_BuscarLibro_ISBN(isbnBuscado).then((libro) => {

            // Comprobamos que siga seleccionado el mismo libro
            if (String(Int_Lib_selected) === isbnBuscado) {
                Libro_Lib_info = libro;
            }

        }).catch((/** @type {any} */ error) => {
            console.error("Error al buscar el libro:", error);
        });
    });


    const Map_LIBROS_SELECCIONADOS = new Map(); //Map_[nombre]...

    
    DOM_button_Add.addEventListener('click', () => {
        if (Int_Lib_selected != 0 && Libro_Lib_info.get_nombre() != "undefined") {
            
            let Bool_Lib_exist = false;
            if (Map_LIBROS_SELECCIONADOS.has(Libro_Lib_info.get_isbn())) {
                let save = [];                
                save = Map_LIBROS_SELECCIONADOS.get(Libro_Lib_info.get_isbn());                
                save[1]++;
                save[0].childNodes.item(0).childNodes.item(1).textContent = "x" + save.at(1);
                Map_LIBROS_SELECCIONADOS.set(Libro_Lib_info.get_isbn(), save);
                Bool_Lib_exist = true;

            } else {
                let isbn = Libro_Lib_info.get_isbn();
                Map_LIBROS_SELECCIONADOS.set(Libro_Lib_info.get_isbn(), [Libro_Lib_info.TABLE, 1]); 
                //El primer valor es el elemento y el segundo la cantidad

                if (isbn == undefined){throw new Error("Error: DOM_button_Add")};

                Libro_Lib_info.buttons_event(0, Map_LIBROS_SELECCIONADOS, isbn, DOM_div_LibrosSeleccionados);
                Libro_Lib_info.buttons_event(1, Map_LIBROS_SELECCIONADOS, isbn, DOM_div_LibrosSeleccionados);
            }            

            let arr = [];
            arr = Map_LIBROS_SELECCIONADOS.get(Libro_Lib_info.get_isbn());

            if (!Bool_Lib_exist) {
                DOM_div_LibrosSeleccionados.appendChild(arr.at(0));
            }
        }
    });

    pepe.addEventListener('click', (ev) => {
        console.log(Map_LIBROS_SELECCIONADOS);
    });
}

