import { VehicleType } from "./vehicleType";
import { Vehicle } from "./Vehicle";

export class ParkingSpot {
    private vehicle: Vehicle | null = null;

    constructor(
        public id: string,
        public allowedType: VehicleType
    ) {}

    isFree(): boolean {
        return this.vehicle === null;
    }

    park(vehicle: Vehicle): boolean {
        if (!this.isFree()) return false;
        if (vehicle.type !== this.allowedType) return false;

        this.vehicle = vehicle;
        return true;
    }

    leave(): Vehicle | null {
        const v = this.vehicle;
        this.vehicle = null;
        return v;
    }
}
