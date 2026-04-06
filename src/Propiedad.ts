export class Propiedad {
    public id: number;
    public direccion: string;
    public precioBase: number;
    public estaDisponible: boolean;

    constructor(id: number, direccion: string, precioBase: number) {
        this.id = id;
        this.direccion = direccion;
        this.precioBase = precioBase;
        this.estaDisponible = true; // Cuando se crea, por defecto está disponible
    }

    public marcarComoAlquilada(): void {
        this.estaDisponible = false;
    }

    public calcularPrecioConAjuste(porcentaje: number): number {
        return this.precioBase + (this.precioBase * (porcentaje / 100));
    }
}