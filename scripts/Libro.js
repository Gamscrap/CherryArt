// @ts-check

class Libro {
    //private
    #_isbn = 0;
    #_unico = false;
    #_nombre = "";
    #_img_id = "";
    #_Tags = new Book_Tags;
    #_Colegios = new enum_colegios_bool;

    #_HTML_Option = document.createElement('option');
    #_HTML_Table = document.createElement('table');

    /**
    * @param {String} isbn
    * @param {String} nombre
    */
    constructor(isbn, nombre) {
        this.#init_table(this.#_HTML_Table);
        this.#init_isbn(isbn);
        this.#init_nombre(nombre);
    }
    /**
    * @param {HTMLElement} table
    */
    #init_table(table){
        //table.setAttribute("border", "1");
        table.appendChild(document.createElement('tr'));
        table.childNodes.item(0).appendChild(document.createElement('td'));
        table.childNodes.item(0).childNodes.item(0).appendChild(document.createElement('option'));
        table.childNodes.item(0).appendChild(document.createElement('td'));
        table.childNodes.item(0).childNodes.item(1).textContent = "x1";
        table.childNodes.item(0).appendChild(document.createElement('td'));
        table.childNodes.item(0).childNodes.item(2).appendChild(document.createElement('label'));
        // @ts-ignore
        table.childNodes.item(0).childNodes.item(2).childNodes.item(0).setAttribute('class', "plus");
        table.childNodes.item(0).childNodes.item(2).childNodes.item(0).textContent = "+";
        table.childNodes.item(0).appendChild(document.createElement('td'));
        table.childNodes.item(0).childNodes.item(3).appendChild(document.createElement('label'));
        // @ts-ignore
        table.childNodes.item(0).childNodes.item(3).childNodes.item(0).setAttribute('class', "less")
        table.childNodes.item(0).childNodes.item(3).childNodes.item(0).textContent = "-";
    }
    /**
    * @param {String} isbn
    */
    #init_isbn(isbn){
    if (isbn.length == 13) {
            this._isbn = isbn;
            this.#_HTML_Option.value =  String(this._isbn);
            this.UpdateTable(this.#_HTML_Table);

            //Probalemente en un futuro haga que isbn sea un string.
        } else {
            this._isbn = isbn;
            this._unico = true;
            //Para especificar que estamos vendiendo un libro que no tiene isbn
        }
    }
    /**
    * @param {String} nombre
    */
    #init_nombre(nombre){
        this._nombre = nombre;
        this.#_HTML_Option.textContent = nombre;
        this.UpdateTable(this.#_HTML_Table);
    }


     /**
    * @param {String} path
    */
    //public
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
    get_ELEMENT(){
        return this.#_HTML_Option;
    }
    TABLE = this.#_HTML_Table;

    is_unique(){
        return this._unico;
    }
    
    /**
    * @param {number} swit
    */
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
    /**
    * @param {number} swit
    */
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


    /**
    * @param {number} swit
    */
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
    /**
    * @param {number} swit
    */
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

    /**
    * @param {number} button
    * @param {Map<String,[HTMLTableElement, number]>} map
    * @param {String} isbn
    * @param {HTMLDivElement} LibrosList
    */
    buttons_event(button = 0, map, isbn, LibrosList) {
        if (button != 0) {
            if (button != 1) {
                console.error("error al cargar el evento boton");
                return;
            }
        }

        let id = button + 2;
        let operacion = 0;
        if (id == 2) {operacion = 1};
        if (id == 3) {operacion = -1};

        this.#_HTML_Table.childNodes.item(0).childNodes.item(id).childNodes.item(0).addEventListener('click', (event) => {
            const SAVED_ISBN = isbn;

            const arr = map.get(SAVED_ISBN);
            if (arr == undefined) {
                throw new Error("Error: buttons_event(): arr");
            }
            const arr_table = arr.at(0);
            if (!(arr_table instanceof HTMLTableElement)) {
                throw new Error("Error: buttons_event(): arr");
            }
            let arr_cant = Number(arr.at(1));            
            
            let cant = arr_cant + operacion;
            arr.splice(1,1);
            arr.splice(0,1);            

            arr_table.childNodes.item(0).childNodes.item(1).textContent = "x" + cant;
            arr.push(arr_table);
            arr.push(cant);

            arr_cant = Number(arr.at(1));
                    
            if (arr_cant <= 0) {
                map.delete(SAVED_ISBN);
                for(let i=3; i<=LibrosList.children.length+1; i++) {
                    // @ts-ignore
                    if (LibrosList.childNodes.item(i).childNodes.item(0).childNodes.item(0).childNodes.item(0).value == isbn) {
                        const tab = LibrosList.childNodes.item(i);
                        console.log(LibrosList.childNodes.item(i));
                        LibrosList.removeChild(tab);
                        this.#ResetTable();
                        break;
                    }                    
                }
            }
        });
    }


    /**
    * @param {HTMLTableElement} TABLE
    */
    UpdateTable(TABLE) {
        // @ts-ignore
        TABLE.childNodes.item(0).childNodes.item(0).childNodes.item(0).textContent = this._nombre;
        // @ts-ignore
        TABLE.childNodes.item(0).childNodes.item(0).childNodes.item(0).value = this._isbn;
    }

    #ResetTable() {
        this.#_HTML_Table.deleteRow(0);
        this.#init_table(this.#_HTML_Table);
        this.UpdateTable(this.#_HTML_Table);
    }

}