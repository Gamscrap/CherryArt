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
}