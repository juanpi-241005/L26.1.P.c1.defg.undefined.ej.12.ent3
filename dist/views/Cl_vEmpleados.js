// views/CL_vEmpleado.ts
export default class CL_vEmpleados {
    contenedor;
    nombreInput;
    sexoSelect;
    btAceptar;
    btCancelar;
    ingresoInput;
    pesoInput;
    constructor() {
        // Crear el formulario en memoria (luego se agrega al DOM)
        this.contenedor = document.createElement('div');
        this.contenedor.innerHTML = `
            <h3>Registrar Empleado</h3>
            <label>Nombre: <input type="text" id="nombreInput"></label><br>
            <label>Sexo: 
                <select id="sexoSelect">
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                </select>
            </label><br>
            <label>Ingreso: <input type="number" id="ingresoInput" step="0.01" min="0"></label><br>
            <label>Peso (kg): <input type="number" id="pesoInput" step="0.01" min="0"></label><br>
            <button id="btAceptar">Aceptar</button>
            <button id="btCancelar">Cancelar</button>
        `;
        this.nombreInput = this.contenedor.querySelector('#nombreInput');
        this.sexoSelect = this.contenedor.querySelector('#sexoSelect');
        this.ingresoInput = this.contenedor.querySelector('#ingresoInput');
        this.pesoInput = this.contenedor.querySelector('#pesoInput');
        this.btAceptar = this.contenedor.querySelector('#btAceptar');
        this.btCancelar = this.contenedor.querySelector('#btCancelar');
    }
    mostrar() {
        document.body.appendChild(this.contenedor);
    }
    ocultar() {
        this.contenedor.remove();
    }
    get nombre() {
        return this.nombreInput.value;
    }
    get sexo() {
        return this.sexoSelect.value;
    }
    get ingreso() {
        const valor = parseFloat(this.ingresoInput.value);
        return isNaN(valor) ? 0 : valor;
    }
    get peso() {
        const valor = parseFloat(this.pesoInput.value);
        return isNaN(valor) ? 0 : valor;
    }
}
//# sourceMappingURL=Cl_vEmpleados.js.map