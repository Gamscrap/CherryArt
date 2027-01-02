// @ts-check

import {
    async_DesplegableLibros,
    async_CargarDesplegableLibros,
    Add_error_form,
    Remove_error_form,
    async_exportarPedido
} from './funciones_formulario.js';


main();
async function main() {
    const DOM_form_pedido = document.getElementById('pedido');
    const DOM_select_colegio_desplegable = document.getElementById('colegio');
    const DOM_label_ValorPersona = document.getElementById('valor_persona');
    const DOM_input_persona_tutor = document.getElementById('tutor');
    const DOM_input_persona_alumno = document.getElementById('alumno');   
    const DOM_input_nombre = document.getElementById('nombre'); 
    const DOM_input_telefono = document.getElementById('telefono');
    const DOM_select_libro_desplegable = document.getElementById('libro');    
    const DOM_button_Add = document.getElementById('Add');
    const DOM_div_LibrosSeleccionados = document.getElementById('libros_seleccionados');
    const DOM_button_enviar = document.getElementById('END');
    const DOM_estado_pedido = document.getElementById('pedido_estado');

    const DOM_table_Secciones_Colegio = document.getElementById('seccion_Colegio');
    const DOM_table_Secciones_Persona = document.getElementById('seccion_Persona');
    const DOM_table_Secciones_Nombre  = document.getElementById('seccion_Nombre');
    const DOM_table_Secciones_Numero  = document.getElementById('seccion_Numero');
    const DOM_table_Secciones_Libros  = document.getElementById('Seccion_Libros');
    
    //DOM_[element_type]_[id]_[other]
    //DOM: indica que son elementos de html
    //element_type, que elemento es; id, su id; other, otra info util.

    if (
        !(DOM_form_pedido instanceof HTMLFormElement) ||
        !(DOM_select_colegio_desplegable instanceof HTMLSelectElement) ||
        !(DOM_label_ValorPersona instanceof HTMLLabelElement) ||
        !(DOM_input_persona_tutor instanceof HTMLInputElement) ||
        !(DOM_input_persona_alumno instanceof HTMLInputElement) ||
        !(DOM_input_nombre instanceof HTMLInputElement) ||
        !(DOM_input_telefono instanceof HTMLInputElement) ||
        !(DOM_select_libro_desplegable instanceof HTMLSelectElement) ||
        !(DOM_button_Add instanceof HTMLLabelElement) || //Si este tecnicamente no es un boton pero lo uso como si fuera uno
        !(DOM_button_enviar instanceof HTMLButtonElement) ||
        !(DOM_estado_pedido instanceof HTMLParagraphElement) ||
        !(DOM_div_LibrosSeleccionados instanceof HTMLDivElement) ||
        !(DOM_table_Secciones_Colegio instanceof HTMLTableElement) ||
        !(DOM_table_Secciones_Persona instanceof HTMLTableElement) ||
        !(DOM_table_Secciones_Nombre instanceof HTMLTableElement) ||
        !(DOM_table_Secciones_Numero instanceof HTMLTableElement) ||
        !(DOM_table_Secciones_Libros instanceof HTMLTableElement)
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


    let Pedido_Formulario = null;
    let pedidoEnviando = false;
    DOM_form_pedido.addEventListener('submit', async (event) =>{
        event.preventDefault();        
        if (pedidoEnviando) {
            return;
        }

        if (DOM_input_telefono.value.length != 10) {
            Add_error_form(DOM_table_Secciones_Numero, "Numero Invalido");
            console.log(DOM_table_Secciones_Numero);
            console.log("numero invalido");
            return;
        } else {
            Remove_error_form(DOM_table_Secciones_Numero);           
        }

        if (DOM_select_colegio_desplegable.value == "0") {
            Add_error_form(DOM_table_Secciones_Colegio, "Seleccione un Colegio");
            console.log('Seleccione un colegio')
            return;
        } else {
            Remove_error_form(DOM_table_Secciones_Colegio);
        }

        if (DOM_div_LibrosSeleccionados.childNodes.length < 4) {
            Add_error_form(DOM_table_Secciones_Libros, "Seleccione un libro")
            console.log('no seleccionaste ningún libro');
            return;
        } else {
            Remove_error_form(DOM_table_Secciones_Libros); 
        }


        let Person = 0;
        if (DOM_input_persona_tutor.checked == false && DOM_input_persona_alumno.checked == false) {
            Add_error_form(DOM_table_Secciones_Persona, "Seleccione una opción")
            console.log('no especifacaste quien eras');
            return;
        } else {
            Remove_error_form(DOM_table_Secciones_Persona);
            if (DOM_input_persona_tutor.checked == true) {
                Person = 0;
            } else {
                Person = 1;
            }
        }

        console.log("Datos obtenidos correctamente");

        const cole_bool = new enum_colegios_bool;
        cole_bool.set_value(Number(DOM_select_colegio_desplegable.value)-1);
        
        

        Pedido_Formulario = new Pedido(cole_bool, Person, DOM_input_nombre.value, DOM_input_telefono.value, Map_LIBROS_SELECCIONADOS);
        console.log(Pedido_Formulario);

        pedidoEnviando = true;
        DOM_button_enviar.disabled = true;
        DOM_estado_pedido.textContent = "Guardando pedido en OneDrive...";
        try {
            await async_exportarPedido(Pedido_Formulario);
            DOM_estado_pedido.textContent = "Pedido guardado en OneDrive (pedido.xlsx).";
        } catch (error) {
            console.error("Error al exportar el pedido a Excel:", error);
            DOM_estado_pedido.textContent = error instanceof Error
                ? `No se pudo guardar el pedido: ${error.message}`
                : "No se pudo guardar el pedido en OneDrive.";
        } finally {
            pedidoEnviando = false;
            DOM_button_enviar.disabled = false;
        }
    });
}

