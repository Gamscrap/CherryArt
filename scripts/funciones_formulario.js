// @ts-check

/**
 * Carga el desplegable de Libros del Formulario
 * @param {Array<String>} LIBROS - ISBN.
 * @param {HTMLElement} DESPLEGABLE
 */
async function async_DesplegableLibros(LIBROS, DESPLEGABLE) {
    for (let i = 0; i < LIBROS.length; i++) {
        let pos = LIBROS.at(i);
        if (pos == undefined) {
            throw new Error("error en async_Desplegable_Libros()");
        }

        let LIB = await async_BuscarLibro_ISBN(pos);
        DESPLEGABLE.appendChild(LIB.get_ELEMENT());                    
    }    
}

/**
 * Agrega el evento Change al desplegable Colegio del formulario
 * Esto permite saber que libros cargar
 * @param {HTMLElement} DESPLEGABLE_COLEGIO
 * @param {HTMLElement} DESPLEGABLE_LIBROS
 * @param {Array<String>} ESTRADA 
 * @param {Array<String>} SAN_MARCELO 
 * @param {Array<String>} SAN_LUCAS 
 * @param {Array<String>} JOSE_HERNANDEZ 
 */
async function async_CargarDesplegableLibros(
    DESPLEGABLE_COLEGIO,
    DESPLEGABLE_LIBROS,
    ESTRADA,
    SAN_MARCELO,
    SAN_LUCAS,
    JOSE_HERNANDEZ

) {
    const COLEGIOS = new enum_colegios;
    const opt = document.createElement('option');
    opt.textContent = "           ㅤ                ";
    opt.value = "none";
    let Colegio_Index = 0;

    DESPLEGABLE_COLEGIO.addEventListener('change', (event) => {
        DESPLEGABLE_LIBROS.replaceChildren(opt);
        if (event.currentTarget == null) {
            throw new Error("Error async_CargarDesplegableLibros()");
        }

        if (!(event.currentTarget instanceof HTMLSelectElement)) {
            throw new TypeError("Se esperaba un elemento SELECT");
        }

        Colegio_Index = Number(event.currentTarget.value) -1;

        switch (Colegio_Index) {
            case 0:
                async_DesplegableLibros(ESTRADA, DESPLEGABLE_LIBROS);
            break;
            case COLEGIOS.SAN_MARCELO:
                async_DesplegableLibros(SAN_MARCELO, DESPLEGABLE_LIBROS);
            break;
            case COLEGIOS.SAN_LUCAS:
                async_DesplegableLibros(SAN_LUCAS, DESPLEGABLE_LIBROS);
            break;
            case COLEGIOS.JOSE_HERNANDEZ:
                async_DesplegableLibros(JOSE_HERNANDEZ, DESPLEGABLE_LIBROS);
            break;
        }
    });

    return Colegio_Index;
    //Originalmente esto estaba en srcript.js,
    //Lo tuve que mover aca para ponerle un await, debido a que queria asegurarme de obtener correctamente un valor especifico
    
    //La nota de arriba es vieja, pero te lo dejo como un fan fact
}