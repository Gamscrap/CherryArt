// @ts-check

/**
 * Carga el desplegable de Libros del Formulario
 * @param {Array<String>} LIBROS - ISBN.
 * @param {HTMLSelectElement} DESPLEGABLE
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
 * @param {HTMLSelectElement} DESPLEGABLE_COLEGIO
 * @param {HTMLSelectElement} DESPLEGABLE_LIBROS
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

/**
 * @param {HTMLTableElement} TABLE
 * @param {String} ERROR
 */
function Add_error_form(TABLE, ERROR) {
    const DOM_td_red = document.createElement('td');
    DOM_td_red.setAttribute('class', 'red');
    DOM_td_red.textContent = " *" + ERROR;
    if (TABLE.childNodes.item(0).childNodes.item(0).childNodes.length < 2) {
        TABLE.childNodes.item(0).childNodes.item(0).appendChild(DOM_td_red);
    }
}

/**
 * @param {HTMLTableElement} TABLE
 */
function Remove_error_form(TABLE) {
    if (TABLE.childNodes.item(0).childNodes.item(0).childNodes.length > 1) {
        TABLE.childNodes.item(0).childNodes.item(0).childNodes.item(1).remove();
    }    
}




/**
 * Exporta un pedido a un archivo CSV compatible con Excel.
 * @param {Pedido} pedido
 */
async function async_exportarPedido(pedido) {
    const filas = [
        ["Colegio","Cliente", "Nombre", "Telefono", "Libro", "ISBN", "Cantidad"]
    ];

    for (const libro of pedido.get_Libros()) {
        
        const Nombre_Libro = (await async_BuscarLibro_ISBN(libro.isbn)).get_nombre();
        if (Nombre_Libro == undefined) {
            throw console.error("error al buscar el nombre del libro, async_exportarPedido()");
        }


        filas.push([
            pedido.get_Colegio_Nombre(),
            pedido.get_Persona_String(),
            pedido.get_Nombre(),
            pedido.get_Telefono(),
            Nombre_Libro,
            String(libro.isbn),
            String(libro.cantidad),
        ]);
    }

    /**
     * Prepara un valor para escribirlo en una celda CSV.
     * @param {string | number | boolean | null | undefined} valor
     * @returns {string}
     */
    const escaparCSV = (valor) => {
        let texto = String(valor ?? "");

        // Evita que Excel interprete los datos como fórmulas.
        if (/^[\s]*[=+\-@]/.test(texto)) {
            texto = "'" + texto;
        }

        return '"' + texto.replace(/"/g, '""') + '"';
    };

    const contenido = filas
        .map(fila => fila.map(escaparCSV).join(";"))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF", contenido],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "pedido.csv";

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    URL.revokeObjectURL(url);
}