// @ts-check

main();
async function main() { 

    const DOM_Label_pepe = document.getElementById('pepe');

    if (DOM_Label_pepe == undefined) {
        console.error("Error en la visualización de la pagina");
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

    DOM_Label_pepe.addEventListener('click', () => {
        console.log('Todos los libros:');
        console.log(Arr_Libro_Libros);
        console.log('');


        console.log('Estrada:');
        console.log(Arr_Libro_ESTRADA);
        console.log('San Marcelo:');
        console.log(Arr_Libro_SAN_MARCELO);
        console.log('San Lucas:');
        console.log(Arr_Libro_SAN_LUCAS);
        console.log('Jose Hernandez:');
        console.log(Arr_Libro_JOSE_HERNANDEZ);
    });

}