import { Propiedad } from './Propiedad';

export class Contrato {
    public propiedad: Propiedad;
    public mesesDuracion: number;

    constructor(propiedad: Propiedad, mesesDuracion: number) {
        this.propiedad = propiedad;
        this.mesesDuracion = mesesDuracion;
    }

    public calcularComisionInmobiliaria(): number {
        // La comisión es el 5% del valor total del contrato (precio base * meses)
        const valorTotal = this.propiedad.precioBase * this.mesesDuracion;
        return valorTotal * 0.05;
    }

    public esContratoValido(): boolean {
        // Es válido si la propiedad está disponible y dura más de 0 meses
        return this.propiedad.estaDisponible && this.mesesDuracion > 0;
    }
}