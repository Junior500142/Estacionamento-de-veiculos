import { PricingStrategy } from "./PricingStrategy";
import { Vehicle } from "./Vehicle";

export class ProgressivePricing implements PricingStrategy {
    constructor(
        private normalHours: number = 2,
        private multiplier: number = 1.5
    ) {}

    calculate(vehicle: Vehicle, hours: number): number {
        if (hours <= this.normalHours) {
            return hours * vehicle.getBasePricePerHour();
        }

        const extraHours = hours - this.normalHours;
        const normal = this.normalHours * vehicle.getBasePricePerHour();
        const extra = extraHours * vehicle.getBasePricePerHour() * this.multiplier;

        return normal + extra;
    }
}
