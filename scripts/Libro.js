class Libro {
    //private
    #_isbn = 0;
    #_unico = false;
    #_nombre = "";
    #_img_id = "";
    #_Tags = new Book_Tags;
    #_Colegios = new enum_colegios_bool;

    #_HTML_document = document.createElement('option');

    //public
    set_isbn(isbn){
        if (isbn > 999999999999 & isbn < 10000000000000) {
            this._isbn = isbn;
            this.#_HTML_document.value = this._isbn;
        }
        if (isbn <= 0) {
            this._isbn = isbn;
            this._unico = true;
            //Para especificar que estamos vendiendo un libro que no tiene isbn
        }
    }
    set_nombre(nombre){
        this._nombre = nombre;
        this.#_HTML_document.textContent = nombre;
    }
    set_img_id(path) {
        this._img_id = path;
        //Esto tengo la idea de que tenga la ruta donde esta la imagen más que la imagen perse.
    }

    get_isbn(){
        return this._isbn;
    }
    get_nombre(){
        return this._nombre;
    }
    get_img_path(){
        return this._img_id;
    }
    get_ELEMENT() {
        return this.#_HTML_document;
    }
    ELEMENT = this.get_ELEMENT();

    is_unique(){
        return this._unico;
    }
    
    set_tag(swit){
        switch (swit) {
            case 0:
                this.#_Tags.English_Code = true;
            break;
            case 1:
                this.#_Tags.A4 = true;
            break;
            case 2:
                this.#_Tags.Mini_book = true;
            break;

            default:
                console.error("Error al setear colegio");
            break;
        }
    }    
    is_tag(swit){
        switch (swit) {
            case 0:
                return this.#_Tags.English_Code;
            break;
            case 1:
                return this.#_Tags.A4;
            break;
            case 2:
                return this.#_Tags.Mini_book;
            break;

            default:
                console.error("Error al comprobar colegio");
            break;
        }
    }



    set_colegio(swit){
        switch (swit) {
            case 0:
                this.#_Colegios.ESTRADA = true;
            break;
            case 1:
                this.#_Colegios.SAN_MARCELO = true;
            break;
            case 2:
                this.#_Colegios.SAN_LUCAS = true;
            break;
            case 3:
                this.#_Colegios.JOSE_HERNANDEZ = true;
            break;

            default:
                console.error("Error al setear colegio");
            break;
        }
    }    

    is_available(swit){
        switch (swit) {
            case 0:
                return this.#_Colegios.ESTRADA;
            break;
            case 1:
                return this.#_Colegios.SAN_MARCELO;
            break;
            case 2:
                return this.#_Colegios.SAN_LUCAS;
            break;
            case 3:
                return this.#_Colegios.JOSE_HERNANDEZ
            break;

            default:
                console.error("Error al comprobar colegio");
            break;
        }
    }

}