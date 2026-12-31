class enum_colegios {
    #ES = 0;
    #SAN_MAR = 1;
    #SAN_LUC = 2;
    #JOSE_HER = 3;
    #_NONE = -1;

    ESTRADA = this.#ES;
    SAN_MARCELO = this.#SAN_MAR;
    SAN_LUCAS = this.#SAN_LUC;
    JOSE_HERNANDEZ = this.#JOSE_HER;
    NONE = this.#_NONE;

    constructor() {
        Object.freeze(this);
    }
}

class enum_colegios_var {
    //private
    #num = 0;

    Public
    set(enume){
        let test = 2;
        if (typeof(enume) != typeof(test)) {
            console.log("error al cargar un enumerador");
            return;
            //verifica si es un numero
        }
        this.num = enume;
    }
    get(){
        return this.num;
    }
}

class enum_colegios_bool {
    //Public
    ESTRADA = false;
    SAN_MARCELO = false;
    SAN_LUCAS = false;
    JOSE_HERNANDEZ = false;


    /**
     * @param {Number} iterator
     */
    set_value(iterator) {
        switch(iterator) {
            case 0:
                this.ESTRADA = true;
            break;
            case 1:
                this.SAN_MARCELO = true;
            break;
            case 2:
                this.SAN_LUCAS = true;
            break;
            case 3:
                this.JOSE_HERNANDEZ = true;
            break;
        }
    }

    /**
     * @param {Number} iterator
     */
    get_value(iterator) {
        switch(iterator) {
            case 0:
                return this.ESTRADA;
            break;
            case 1:
                return this.SAN_MARCELO;
            break;
            case 2:
                return this.SAN_LUCAS;
            break;
            case 3:
                return this.JOSE_HERNANDEZ;
            break;
        }
    }

    /**
     * @param {Number} iterator
     */
    get_Name(iterator) {
        switch(iterator) {
            case 0:
                return "ESTRADA"
            break;
            case 1:
                return "SAN MARCELO"
            break;
            case 2:
                return "SAN LUCAS";
            break;
            case 3:
                return "JOSE HERNANDEZ;"
            break;
        }
        return "error";
    }
}