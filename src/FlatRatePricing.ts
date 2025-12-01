import { PricingStrategy } from "./PricingStrategy";
import { Vehicle } from "./Vehicle";

export class FlatRatePricing implements PricingStrategy {
    calculate(vehicle: Vehicle, hours: number): number {
        const h = Math.ceil(hours);
        return h * vehicle.getBasePricePerHour();
    }
}
