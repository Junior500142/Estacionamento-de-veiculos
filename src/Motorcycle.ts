import { Vehicle } from "./Vehicle";
import { VehicleType } from "./vehicleType";

export class Motorcycle extends Vehicle {
    private static basePrice = 5;

    constructor(plate: string) {
        super(plate, VehicleType.MOTORCYCLE);
    }

    static setBasePricePerHour(v: number){
        Motorcycle.basePrice = v;
    }

    static getBasePricePerHourConfig(): number {
        return Motorcycle.basePrice;
    }

    getBasePricePerHour(): number {
        return Motorcycle.basePrice;
    }
}