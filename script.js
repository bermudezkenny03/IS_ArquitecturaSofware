/**
 * Clase base abstracta que representa un Ratón (Mouse).
 * No puede ser instanciada directamente.
 */
class Raton {
    #marca;
    #color;
    #inalambrico;
    #precio;

    /**
     * @param {string} marca - Marca del ratón.
     * @param {string} color - Color del ratón.
     * @param {boolean} inalambrico - Si es inalámbrico o no.
     * @param {number} precio - Precio en USD.
     */
    constructor(marca, color, inalambrico, precio) {
        if (new.target === Raton) {
            throw new Error("No se puede instanciar la clase abstracta Raton.");
        }
        this.#setMarca(marca);
        this.#setColor(color);
        this.#setInalambrico(inalambrico);
        this.#setPrecio(precio);
    }

    // ====================
    // Encapsulación
    // ====================
    #setMarca(marca) {
        if (typeof marca !== "string" || marca.trim() === "") {
            throw new Error("La marca debe ser un texto válido.");
        }
        this.#marca = marca;
    }

    #setColor(color) {
        if (typeof color !== "string" || color.trim() === "") {
            throw new Error("El color debe ser un texto válido.");
        }
        this.#color = color;
    }

    #setInalambrico(inalambrico) {
        if (typeof inalambrico !== "boolean") {
            throw new Error("El valor de inalambrico debe ser booleano.");
        }
        this.#inalambrico = inalambrico;
    }

    #setPrecio(precio) {
        if (typeof precio !== "number" || precio <= 0) {
            throw new Error("El precio debe ser un número mayor que 0.");
        }
        this.#precio = precio;
    }

    // ====================
    // Getters públicos
    // ====================
    getMarca() {
        return this.#marca;
    }

    getColor() {
        return this.#color;
    }

    esInalambrico() {
        return this.#inalambrico;
    }

    getPrecio() {
        return this.#precio;
    }

    // ====================
    // Métodos abstractos (simulados)
    // ====================
    click() {
        throw new Error("El método 'click()' debe ser implementado en la subclase.");
    }

    mover() {
        throw new Error("El método 'mover()' debe ser implementado en la subclase.");
    }

    // Método común que heredan todos
    mostrarInfo() {
        console.log(`Raton ${this.getMarca()} - Color: ${this.getColor()} - ${this.esInalambrico() ? "Inalámbrico" : "Con cable"} - Precio: $${this.getPrecio()}`);
    }
}

/**
 * Clase que representa un ratón gamer.
 */
class RatonGamer extends Raton {
    constructor(marca, color, inalambrico, precio, dpi) {
        super(marca, color, inalambrico, precio);
        this.dpi = dpi;
    }

    click() {
        console.log(`💥 Click rápido en modo Gamer con ${this.dpi} DPI`);
    }

    mover() {
        console.log("🏎 Moviendo rápido para gaming...");
    }
}

/**
 * Clase que representa un ratón de oficina.
 */
class RatonOficina extends Raton {
    constructor(marca, color, inalambrico, precio, ergonomico = true) {
        super(marca, color, inalambrico, precio);
        this.ergonomico = ergonomico;
    }

    click() {
        console.log("🖱 Click suave para tareas de oficina.");
    }

    mover() {
        console.log("📄 Moviendo de forma precisa para trabajos de oficina...");
    }
}

/**
 * Clase que representa un ratón multimedia.
 */
class RatonMultimedia extends Raton {
    constructor(marca, color, inalambrico, precio) {
        super(marca, color, inalambrico, precio);
    }

    click() {
        console.log("🎵 Click para controlar multimedia.");
    }

    mover() {
        console.log("📺 Moviendo para control en presentaciones...");
    }
}

// ====================
// Uso y Polimorfismo
// ====================
const ratones = [
    new RatonGamer("Logitech", "Negro", true, 80, 16000),
    new RatonOficina("HP", "Gris", false, 25),
    new RatonMultimedia("Microsoft", "Blanco", true, 40)
];

ratones.forEach(raton => {
    raton.mostrarInfo();
    raton.click();
    raton.mover();
    console.log("---");
});
