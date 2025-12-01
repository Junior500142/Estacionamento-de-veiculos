import { ParkingSpot } from "./ParkingSpot";
import { Vehicle } from "./Vehicle";
import { PricingStrategy } from "./PricingStrategy";

export class ParkingLot {
    private spots: ParkingSpot[] = [];

    addSpot(spot: ParkingSpot) {
        this.spots.push(spot);
    }

    findFreeSpotFor(vehicle: Vehicle): ParkingSpot | undefined {
        return this.spots.find(
            s => s.allowedType === vehicle.type && s.isFree()
        );
    }

    park(vehicle: Vehicle): ParkingSpot | undefined {
        const free = this.findFreeSpotFor(vehicle);
        if (!free) return undefined;
        free.park(vehicle);
        return free;
    }

    leaveFromSpot(id: string): Vehicle | null {
        const spot = this.spots.find(s => s.id === id);
        if (!spot) return null;
        return spot.leave();
    }

    calculateFee(vehicle: Vehicle, hours: number, strategy: PricingStrategy): number {
        return strategy.calculate(vehicle, hours);
    }
}
