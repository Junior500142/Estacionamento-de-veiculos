import { Vehicle } from "./Vehicle";

export interface PricingStrategy {
    calculate(vehicle: Vehicle, hours: number): number;
}
