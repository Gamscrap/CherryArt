async function async_obtenerLibros(Libros) {
    //Funcion en desuso por ahora
    //La reemplaze por async_obtenerLibros_ISBN() que guarda solo los ISBN en lugar de los objetos perse
    //Lo hice para optimizar mejor el codigo, la memoria y eso
    //No la elimine porque todavía podria ser util.

    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("/test_data/test_libros.json");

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
        const LIB = await async_BuscarLibro_ISBN(LIBROS.at(i));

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
            LIBROS_FILTRADOS.push(LIB.get_isbn());
            num++;
        }
    }

}

async function async_BuscarLibro_ISBN(ISBN){
    const LIB = new Libro;
    const ID = "I" + String(ISBN);
    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("/test_data/test_libros.json");

        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        const libros_json = await response.json();
        
        if (Object.hasOwn(libros_json, ID)) {
            const lib_J = libros_json[ID];
        
            LIB.set_nombre(lib_J.Nombre);
            LIB.set_isbn(lib_J.isbn);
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
        } else {
            console.error("Algo salio mal al buscar el libro con el ISBN " + ISBN);
        }
    } catch (error) {
        console.error("No se pudo obtener el libro:", error);
    }

    return LIB;
}

async function async_DesplegableLibros(LIBROS, DESPLEGABLE) {
    for (let i = 0; i < LIBROS.length; i++) {
        let LIB = await async_BuscarLibro_ISBN(LIBROS.at(i));
        DESPLEGABLE.appendChild(LIB.ELEMENT);                    
    }    
}

async function async_obtenerLibros_ISBN(Libros) {
    const COLEGIOS = new enum_colegios;

    try {
        const response = await fetch("/test_data/test_libros.json");

        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        const libros = await response.json();

        const arrayLibros = Object.values(libros);

        for (let i = 0; i < arrayLibros.length; i++) {
            Libros.push(arrayLibros.at(i).isbn);
        }
        

        //console.log(Libros[0]);

    } catch (error) {
        console.error("No se pudo obtener el libro:", error);
    }
}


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
        Colegio_Index = event.currentTarget.value -1;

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
}