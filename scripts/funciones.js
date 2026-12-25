async function obtenerLibros(Libros) {
    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("./test_data/test_libros.json");

        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        const libros = await response.json();

        const arrayLibros = Object.values(libros);

        for (let i = 0; i < arrayLibros.length; i++) {
            Libros.push(new Libro);
            Libros.at(i).set_nombre(arrayLibros.at(i).Nombre);
            Libros.at(i).set_isbn(arrayLibros.at(i).isbn);
            Libros.at(i).set_img_id(arrayLibros.at(i).Img_Path);

            if (arrayLibros.at(i).Colegios.Estrada == true) {
                Libros.at(i).set_colegio(COLEGIOS.ESTRADA);
            }
            if (arrayLibros.at(i).Colegios.San_Marcelo == true) {
                Libros.at(i).set_colegio(COLEGIOS.SAN_MARCELO);
            }
            if (arrayLibros.at(i).Colegios.San_Lucas == true) {
                Libros.at(i).set_colegio(COLEGIOS.SAN_LUCAS);
            }
            if (arrayLibros.at(i).Colegios.Jose_Hernandez == true) {
                Libros.at(i).set_colegio(COLEGIOS.JOSE_HERNANDEZ);
            }

            if (Object.hasOwn(arrayLibros.at(i).Tags, "English_Code")) {
                if (arrayLibros.at(i).Tags.English_Code == true) {
                    Libros.at(i).set_tag(0);
                }
            }
            if (Object.hasOwn(arrayLibros.at(i).Tags, "A4")) {
                if (arrayLibros.at(i).Tags.A4 == true) {
                    Libros.at(i).set_tag(1);
                }
            }
            if (Object.hasOwn(arrayLibros.at(i).Tags, "Mini_book")) {
                if (arrayLibros.at(i).Tags.Mini_book == true) {
                    Libros.at(i).set_tag(2);
                }
            }
        }
        

        //console.log(Libros[0]);

    } catch (error) {
        console.error("No se pudo obtener el libro:", error);
    }
}

function FiltrarLibros(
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
        bool_1 = true;
    }
    if (FILTRO_TAGS.search_type == 0) {
        bool_2 = true;
    }

    //En progreso...

    //Se me ocurria que si search type fuese 0 que no buscara nada,
    //Si era 1 buscaria cualquier coincidencia en el filtro que elegido (sin importar los falsos)
    //Y si fuese 2 buscaria cualquier coincidencia que tuviera el filtro que eligio y
    //excluyero los que no (buscaria que coincida con un true pero si tuviese otro tag lo excluiria).
    for (let i=0; i<LIBROS.length; i++) {
        
        let bool_1 = false;
        let bool_2 = false;

        bool_1 = bool_1_Base
        bool_2 = bool_2_Base;
        
        if (FILTRO_COLEGIO.ESTRADA == true) {
            if (LIBROS.at(i).is_available(COLEGIO.ESTRADA)) {
                bool_1 = true;
            }
        } 
        if (FILTRO_COLEGIO.SAN_MARCELO == true) {
            if (LIBROS.at(i).is_available(COLEGIO.SAN_MARCELO)) {
                bool_1 = true;
            }                
        }
        if (FILTRO_COLEGIO.SAN_LUCAS == true) {
            if (LIBROS.at(i).is_available(COLEGIO.SAN_LUCAS)) {
                bool_1 = true;
            }
        }
        if (FILTRO_COLEGIO.JOSE_HERNANDEZ == true) {
            if (LIBROS.at(i).is_available(COLEGIO.JOSE_HERNANDEZ)) {
                bool_1 = true;
            }
        }
        if (FILTRO_TAGS.English_Code == true) {
            if (LIBROS.at(i).is_tag(0)) {
                bool_2 = true;
            }
        }
        if (FILTRO_TAGS.A4 == true) {
            if (LIBROS.at(i).is_tag(1)) {
                bool_2 = true;
            }
        }
        if (FILTRO_TAGS.Mini_book == true) {
            if (LIBROS.at(i).is_tag(2)) {
                bool_2 = true;
            }
        }

        if (bool_1 == true && bool_2 == true) {
            let LIB = LIBROS.at(i);
            LIBROS_FILTRADOS.push(LIB);
            num++;
        }
    }


}