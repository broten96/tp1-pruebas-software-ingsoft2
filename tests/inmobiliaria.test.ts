import { Propiedad } from '../src/Propiedad';
import { Contrato } from '../src/Contrato';

describe('Pruebas para el sistema inmobiliario', () => {

    test('Una propiedad nueva debe estar disponible por defecto', () => {
        const miPropiedad = new Propiedad(1, 'Av. Corrientes 123', 100000);
        expect(miPropiedad.estaDisponible).toBe(true);
    });

    test('marcarComoAlquilada debe cambiar la disponibilidad a false', () => {
        const miPropiedad = new Propiedad(2, 'Calle Falsa 123', 50000);
        miPropiedad.marcarComoAlquilada();
        expect(miPropiedad.estaDisponible).toBe(false);
    });

    test('calcularComisionInmobiliaria debe retornar el 5% del total del contrato', () => {
        const miPropiedad = new Propiedad(3, 'San Martin 456', 100000);
        const miContrato = new Contrato(miPropiedad, 12); // Contrato por 12 meses
        // Total = 100,000 * 12 = 1,200,000. El 5% de eso es 60,000.
        expect(miContrato.calcularComisionInmobiliaria()).toBe(60000);
    });

    test('esContratoValido debe ser falso si la propiedad ya está alquilada', () => {
        const miPropiedad = new Propiedad(4, 'Belgrano 789', 80000);
        miPropiedad.marcarComoAlquilada(); // Simulamos que ya se alquiló
        const miContrato = new Contrato(miPropiedad, 6);
        expect(miContrato.esContratoValido()).toBe(false);
    });

});