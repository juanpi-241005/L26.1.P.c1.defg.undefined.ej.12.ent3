// controllers/CL_cEmpleado.ts
import CL_mEmpleado from '../models/Cl_mEmpleados.js';
import CL_vEmpleado from '../views/Cl_vEmpleados.js';

export default class CL_cEmpleado {
    private vista: CL_vEmpleado;
    private callback: (empleado: CL_mEmpleado | null) => void;

    constructor({ callback }: { callback: (empleado: CL_mEmpleado | null) => void }) {
        this.callback = callback;
        this.vista = new CL_vEmpleado();

        // Asignar eventos
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();

        this.vista.mostrar();
    }

    btAceptarOnClick(): void {
        const nombre = this.vista.nombre;
        const sexo = this.vista.sexo;
        const ingreso = this.vista.ingreso;
        const peso = this.vista.peso;


        if (!nombre || isNaN(ingreso) || ingreso <= 0 || isNaN(peso) || peso <= 0) {
            alert('Complete todos los campos correctamente e ingrese ingreso y peso válidos');
            return;
        }

        const empleado = new CL_mEmpleado(nombre, sexo, ingreso, peso);
        this.callback(empleado);
        this.vista.ocultar();
    }

    btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }
}