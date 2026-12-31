// @ts-check

class Pedido {
    #Colegio = new enum_colegios_bool;
    #Persona = 0;
    #Nombre = "";
    #Telefono = "";
    #Libros = new Array();

    /**
     * @returns {number}
     */
    get_Colegio() {
        for (let i = 0; i < 4; i++) {
            if (this.#Colegio.get_value(i) == true) {
                return i;
            }
        }
        return -1;
    }

    /**
     * @returns {String}
     */
    get_Colegio_Nombre() {
        for (let i = 0; i < 4; i++) {
            if (this.#Colegio.get_value(i) == true) {
                return this.#Colegio.get_Name(i);
            }
        }
        return "error";
    }

    /**
     * @returns {number}
     */
    get_Persona() {
        return this.#Persona;
    }

     /**
     * @returns {String}
     */
    get_Persona_String() {
        switch (this.#Persona) {
            case 0:
                return "Tutor/Padre/Madre";
            break;
            case 1:
                return "Alumno";
            break;
        }
        
        return "Error";
    }

    /**
     * @returns {String}
     */
    get_Nombre() {
        return this.#Nombre;
    }

    /**
     * @returns {String}
     */
    get_Telefono() {
        return this.#Telefono;
    }

    /**
     * @returns {Array<{isbn: string, cantidad: number}>}
     */
    get_Libros() {
        return this.#Libros;
    }

    /**
     * @param {enum_colegios_bool} COLEGIO
     * @param {Number} PERSONA
     * @param {String} NOMBRE
     * @param {String} TELEFONO  
     * @param {Map<String, [HTMLElement, Number]>} LIBROS 
     */
    constructor(COLEGIO, PERSONA, NOMBRE, TELEFONO, LIBROS) {
        this.#Colegio  = COLEGIO;
        this.#Persona  = PERSONA;
        this.#Nombre   = NOMBRE;
        this.#Telefono = TELEFONO;
        this.#Libros   = Array.from(LIBROS).map(
            ([isbn, [, cantidad]]) => ({
                isbn,
                cantidad
            })
        );
    }
}