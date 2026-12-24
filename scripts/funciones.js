async function obtenerLibros(Libros) {
    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("http://127.0.0.1:5500/test_data/test_libros.json");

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
    if (!Object.hasOwn(FILTRO_COLEGIO, "English_Code")) {
        FILTRO_COLEGIO.English_Code = false;
    }
    if (!Object.hasOwn(FILTRO_COLEGIO, "A4")) {
        FILTRO_COLEGIO.A4 = false;
    }
    if (!Object.hasOwn(FILTRO_COLEGIO, "Mini_book")) {
        FILTRO_COLEGIO.Mini_book = false;
    }

    const COLEGIOS = new enum_colegios;
    const PRIMER_FILTRO = [];
    const SEGUNDO_FILTRO = [];


    //En progreso...

    if (FILTRO_COLEGIO.search_type == 1) {
        for (let i=0; i<LIBROS.length; i++) {
            if (LIBROS.at(i).is_available(COLEGIOS.ESTRADA)) {
                PRIMER_FILTRO.push(LIBROS.at(i));
            }
        }
    }

    if (FILTRO_TAGS.search_type == 1) {
        for (let i=0; i<LIBROS.length; i++) {
            if (LIBROS.at(i).is_available(COLEGIOS.ESTRADA)) {
                PRIMER_FILTRO.push(LIBROS.at(i));
            }
        }
    }
}