import { VehicleType } from "./vehicleType";

export abstract class Vehicle {
    constructor(
        public plate: string,
        public type: VehicleType
    ) {}

    abstract getBasePricePerHour(): number;
}