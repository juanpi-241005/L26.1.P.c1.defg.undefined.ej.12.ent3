export default class Cl_mEmpleados {
    private  _nombre: string = " ";
    private  _sexo  : string = " ";
    private  _ingreso : number = 0;
    private _peso: number = 0;


    constructor(nombre: string, sexo: string, ingreso: number, peso: number) {
        this._nombre = nombre;
        this._sexo = sexo;
        this._ingreso = ingreso;
        this._peso = peso;
    }
    set nombre(nombre: string) {
        this._nombre = nombre;
    }
    get nombre(): string {
        return this._nombre;
    }
    set sexo(sexo: string) {
        this._sexo = sexo;
    }
    get sexo(): string {
        return this._sexo;
    }
    set ingreso(ingreso: number) {
        this._ingreso = ingreso;
    }
    get ingreso(): number {
        return this._ingreso;
    }
    set peso(peso: number) {
        this._peso = peso;
    }
    get peso(): number {
        return this._peso;
    }
}
