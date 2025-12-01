import { Vehicle } from "./Vehicle";
import { VehicleType } from "./vehicleType";

export class Car extends Vehicle {
    private static basePrice = 10;

    constructor(plate: string){
        super(plate, VehicleType.CAR);
    }

    static setBasePricePerHour(v: number){
        Car.basePrice = v;
    }

    static getBasePricePerHourConfig(): number {
        return Car.basePrice;
    }

    getBasePricePerHour(): number{
        return Car.basePrice;
    }
}