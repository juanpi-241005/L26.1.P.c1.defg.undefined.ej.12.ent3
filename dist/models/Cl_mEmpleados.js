export default class Cl_mEmpleados {
    _nombre = " ";
    _sexo = " ";
    _ingreso = 0;
    _peso = 0;
    constructor(nombre, sexo, ingreso, peso) {
        this._nombre = nombre;
        this._sexo = sexo;
        this._ingreso = ingreso;
        this._peso = peso;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set sexo(sexo) {
        this._sexo = sexo;
    }
    get sexo() {
        return this._sexo;
    }
    set ingreso(ingreso) {
        this._ingreso = ingreso;
    }
    get ingreso() {
        return this._ingreso;
    }
    set peso(peso) {
        this._peso = peso;
    }
    get peso() {
        return this._peso;
    }
}
//# sourceMappingURL=Cl_mEmpleados.js.map