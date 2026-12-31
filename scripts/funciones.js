// @ts-check

/**
 * Agrega todos los libros aun array de objetos Libro
 * @param {Array<Libro>} Libros
 */
async function async_obtenerLibros(Libros) {
    //Funcion en desuso por ahora
    //La reemplaze por async_obtenerLibros_ISBN() que guarda solo los ISBN en lugar de los objetos perse
    //Lo hice para optimizar mejor el codigo, la memoria y eso
    //No la elimine porque todavía podria ser util.

    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("./test_data/test_libros.json");

        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        const libros = await response.json();

        const arrayLibros = Object.values(libros);

        for (let i = 0; i < arrayLibros.length; i++) {
            Libros.push(new Libro(arrayLibros.at(i).isbn, arrayLibros.at(i).Nombre));

            let Datos = Libros.at(i);
            if (Datos == undefined) {
                return;
            }

            Datos.set_img_id(arrayLibros.at(i).Img_Path);

            if (arrayLibros.at(i).Colegios.Estrada == true) {
                Datos.set_colegio(COLEGIOS.ESTRADA);
            }
            if (arrayLibros.at(i).Colegios.San_Marcelo == true) {
                Datos.set_colegio(COLEGIOS.SAN_MARCELO);
            }
            if (arrayLibros.at(i).Colegios.San_Lucas == true) {
                Datos.set_colegio(COLEGIOS.SAN_LUCAS);
            }
            if (arrayLibros.at(i).Colegios.Jose_Hernandez == true) {
                Datos.set_colegio(COLEGIOS.JOSE_HERNANDEZ);
            }

            if (Object.hasOwn(arrayLibros.at(i).Tags, "English_Code")) {
                if (arrayLibros.at(i).Tags.English_Code == true) {
                    Datos.set_tag(0);
                }
            }
            if (Object.hasOwn(arrayLibros.at(i).Tags, "A4")) {
                if (arrayLibros.at(i).Tags.A4 == true) {
                    Datos.set_tag(1);
                }
            }
            if (Object.hasOwn(arrayLibros.at(i).Tags, "Mini_book")) {
                if (arrayLibros.at(i).Tags.Mini_book == true) {
                    Datos.set_tag(2);
                }
            }
        }
        

        //console.log(Libros[0]);

    } catch (error) {
        console.error("No se pudo obtener el libro:", error);
    }
}

/**
 * Filtra todos los libros de un array y los guarda en otro
 * @param {Array<String>} LIBROS_FILTRADOS - ISBN de los libros filtrados.
 * @param {Array<String>} LIBROS - ISBN de los libros.
 * @param {*} FILTRO_COLEGIO - {
            search_type: tipo de busqueda (0, ninguno; 1, estricta), 
            ESTRADA: bool, 
            SAN_MARCELO: bool, 
            SAN_LUCAS: bool, 
            JOSE_HERNANDEZ: bool
        }
 * @param {*} FILTRO_TAGS - {
            search_type: tipo de busqueda (0, ninguno; 1, estricta),
            English_Code: bool,
            A4: bool,
            Mini_book: bool
        }
 */
async function async_FiltrarLibros(
        LIBROS_FILTRADOS, 
        LIBROS, 
        FILTRO_COLEGIO = {
            search_type: 0, 
            ESTRADA: false, 
            SAN_MARCELO: false, 
            SAN_LUCAS: false, 
            JOSE_HERNANDEZ: false
        }, 
        FILTRO_TAGS = {
            search_type: 0,
            English_Code: false,
            A4: false,
            Mini_book: false
        }
) {

    //Verificación de Colegios
    if (!Object.hasOwn(FILTRO_COLEGIO, "search_type")) {
        FILTRO_COLEGIO.search_type = 0;
    }
    if (!Object.hasOwn(FILTRO_COLEGIO, "ESTRADA")) {
        FILTRO_COLEGIO.ESTRADA = false;
    }
    if (!Object.hasOwn(FILTRO_COLEGIO, "SAN_MARCELO")) {
        FILTRO_COLEGIO.SAN_MARCELO = false;
    }
    if (!Object.hasOwn(FILTRO_COLEGIO, "SAN_LUCAS")) {
        FILTRO_COLEGIO.SAN_LUCAS = false;
    }
    if (!Object.hasOwn(FILTRO_COLEGIO, "JOSE_HERNANDEZ")) {
        FILTRO_COLEGIO.JOSE_HERNANDEZ = false;
    }

    //Verificación de Tags
    if (!Object.hasOwn(FILTRO_TAGS, "search_type")) {
        FILTRO_TAGS.search_type = 0;
    }
    if (!Object.hasOwn(FILTRO_TAGS, "English_Code")) {
        FILTRO_TAGS.English_Code = false;
    }
    if (!Object.hasOwn(FILTRO_TAGS, "A4")) {
        FILTRO_TAGS.A4 = false;
    }
    if (!Object.hasOwn(FILTRO_TAGS, "Mini_book")) {
        FILTRO_TAGS.Mini_book = false;
    }


    const COLEGIO = new enum_colegios;

    let num = 0;

    let  bool_1_Base = false;
    let  bool_2_Base = false;

    if (FILTRO_COLEGIO.search_type == 0) {
        bool_1_Base = true;
    }
    if (FILTRO_TAGS.search_type == 0) {
        bool_2_Base = true;
    }

    

    //Se me ocurria que si search type fuese 0 que no buscara nada,
    //Si era 1 buscaria cualquier coincidencia en el filtro que elegido (sin importar los falsos)
    //Y si fuese 2 buscaria cualquier coincidencia que tuviera el filtro que eligio y
    //excluyero los que no (buscaria que coincida con un true pero si tuviese otro tag lo excluiria).
    for (let i=0; i<LIBROS.length; i++) {
        const LIB = await async_BuscarLibro_ISBN(String(LIBROS.at(i)));

        let bool_1 = false;
        let bool_2 = false;

        bool_1 = bool_1_Base
        bool_2 = bool_2_Base;
        
        if (FILTRO_COLEGIO.ESTRADA == true) {
            if (LIB.is_available(COLEGIO.ESTRADA)) {
                bool_1 = true;
            }
        } 
        if (FILTRO_COLEGIO.SAN_MARCELO == true) {
            if (LIB.is_available(COLEGIO.SAN_MARCELO)) {
                bool_1 = true;
            }                
        }
        if (FILTRO_COLEGIO.SAN_LUCAS == true) {
            if (LIB.is_available(COLEGIO.SAN_LUCAS)) {
                bool_1 = true;
            }
        }
        if (FILTRO_COLEGIO.JOSE_HERNANDEZ == true) {
            if (LIB.is_available(COLEGIO.JOSE_HERNANDEZ)) {
                bool_1 = true;
            }
        }
        if (FILTRO_TAGS.English_Code == true) {
            if (LIB.is_tag(0)) {
                bool_2 = true;
            }
        }
        if (FILTRO_TAGS.A4 == true) {
            if (LIB.is_tag(1)) {
                bool_2 = true;
            }
        }
        if (FILTRO_TAGS.Mini_book == true) {
            if (LIB.is_tag(2)) {
                bool_2 = true;
            }
        }

        
        if (bool_1 == true && bool_2 == true) {
            LIBROS_FILTRADOS.push(String(LIB.get_isbn()));
            num++;
        }
    }
}

/**
 * Busca un Libro en base a su ISBN y devuelve un objeto Libro
 * @param {String} ISBN - ISBN.
 * @returns {Promise<Libro>}
 */
async function async_BuscarLibro_ISBN(ISBN){
    const ID = "I" + ISBN;
    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("./test_data/test_libros.json");

        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        const libros_json = await response.json();
        
        if (Object.hasOwn(libros_json, ID)) {
            const lib_J = libros_json[ID];

            const LIB = new Libro(lib_J.isbn, lib_J.Nombre);
            LIB.set_img_id(lib_J.Img_Path);

            if (lib_J.Colegios.Estrada == true) {
                LIB.set_colegio(COLEGIOS.ESTRADA);
            }
            if (lib_J.Colegios.San_Marcelo == true) {
                LIB.set_colegio(COLEGIOS.SAN_MARCELO);
            }
            if (lib_J.Colegios.San_Lucas == true) {
                LIB.set_colegio(COLEGIOS.SAN_LUCAS);
            }
            if (lib_J.Colegios.Jose_Hernandez == true) {
                LIB.set_colegio(COLEGIOS.JOSE_HERNANDEZ);
            }

            if (Object.hasOwn(lib_J.Tags, "English_Code")) {
                if (lib_J.Tags.English_Code == true) {
                    LIB.set_tag(0);
                }
            }
            if (Object.hasOwn(lib_J.Tags, "A4")) {
                if (lib_J.Tags.A4 == true) {
                    LIB.set_tag(1);
                }
            }
            if (Object.hasOwn(lib_J.Tags, "Mini_book")) {
                if (lib_J.Tags.Mini_book == true) {
                    LIB.set_tag(2);
                }
            }
            return LIB;
        } else {
            console.error("Algo salio mal al buscar el libro con el ISBN " + ISBN);
        }
    } catch (error) {
        console.error("No se pudo obtener el libro:", error);
    }
    throw new Error("No se encontró el libro solicitado");
}
/**
 * Agrega todos los libros aun array de string (solo guarda los ISBN)
 * @param {Array<String>} Libros
 */
async function async_obtenerLibros_ISBN(Libros) {
    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("./test_data/test_libros.json");

        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        const libros = await response.json();

        const arrayLibros = Object.values(libros);

        for (let i = 0; i < arrayLibros.length; i++) {
            Libros.push(arrayLibros.at(i).isbn);
        }

    } catch (error) {
        console.error("No se pudo obtener el libro:", error);
    }
}