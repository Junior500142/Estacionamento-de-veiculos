import { PricingStrategy } from "./PricingStrategy";
import { Vehicle } from "./Vehicle";

export class OvernightPricing implements PricingStrategy {
    constructor(
        private threshold: number = 6,
        private overnightRate: number = 50
    ) {}

    calculate(vehicle: Vehicle, hours: number): number {
        if (hours <= this.threshold) {
            return hours * vehicle.getBasePricePerHour();
        }

        return this.overnightRate; 
    }
}
