import { Vehicle } from "./Vehicle";
import { VehicleType } from "./vehicleType";

export class Truck extends Vehicle {
    private static basePrice = 20;

    constructor(plate: string) {
        super(plate, VehicleType.TRUCK);
    }

    static setBasePricePerHour(v: number) {
        Truck.basePrice = v;
    }

    static getBasePricePerHourConfig(): number {
        return Truck.basePrice;
    }

    getBasePricePerHour(): number {
        return Truck.basePrice;
    }
}
