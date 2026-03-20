export default class Cl_mEmpresa {
    contHombres = 0;
    contMujeres = 0;
    totalEmpleados = 0;
    mayorIngreso = 0;
    auxNombreMayor = " ";
    acPeso = 0;
    procesarEmpleado(empleado) {
        const sexo = empleado.sexo.trim().toLowerCase();
        if (sexo === "m") {
            this.contHombres++;
        }
        else if (sexo === "f") {
            this.contMujeres++;
        }
        this.totalEmpleados++;
        if (empleado.ingreso > this.mayorIngreso) {
            this.auxNombreMayor = empleado.nombre;
            this.mayorIngreso = empleado.ingreso;
        }
        this.acPeso += empleado.peso;
    }
    cantHombres() {
        return this.contHombres;
    }
    porcentajeMujeres() {
        if (this.totalEmpleados === 0) {
            return 0; // Evitar división por cero
        }
        return (this.contMujeres * 100) / this.totalEmpleados;
    }
    obtenerMayorIngreso() {
        if (this.auxNombreMayor === '')
            return 0;
        return this.mayorIngreso;
    }
    sexoMasComun() {
        if (this.contHombres > this.contMujeres) {
            return "Masculino";
        }
        else if (this.contMujeres > this.contHombres) {
            return "Femenino";
        }
        else {
            return "Igual cantidad de hombres y mujeres";
        }
    }
    promedioPeso() {
        if (this.totalEmpleados === 0) {
            return 0; // Evitar división por cero
        }
        return this.acPeso / this.totalEmpleados;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map