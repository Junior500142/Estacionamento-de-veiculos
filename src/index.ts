import { Car } from "./Car";
import { Motorcycle } from "./Motorcycle";
import { Truck } from "./Truck";

import { ParkingSpot } from "./ParkingSpot";
import { ParkingLot } from "./ParkingLot";

import { FlatRatePricing } from "./FlatRatePricing";
import { ProgressivePricing } from "./ProgressivePricing";
import { OvernightPricing } from "./OvernightPricing";


Car.setBasePricePerHour(12);
Motorcycle.setBasePricePerHour(6);
Truck.setBasePricePerHour(25);


const car = new Car("ABC-1234");
const moto = new Motorcycle("XYZ-9090");
const truck = new Truck("TRK-0001");

const lot = new ParkingLot();

lot.addSpot(new ParkingSpot("1", car.type));
lot.addSpot(new ParkingSpot("2", car.type));
lot.addSpot(new ParkingSpot("3", moto.type));
lot.addSpot(new ParkingSpot("4", truck.type));


console.log("Estacionando carro...");
const spotCar = lot.park(car);
console.log("vaga:", spotCar?.id);

console.log("Estacionando moto...");
const spotMoto = lot.park(moto);
console.log("vaga:", spotMoto?.id);

console.log("Estacionando caminhão...");
const spotTruck = lot.park(truck);
console.log("vaga:", spotTruck?.id);


const hours = 5;

console.log("\n--- Valores ---");
console.log("Flat car:", lot.calculateFee(car, hours, new FlatRatePricing()));
console.log("Progressive car:", lot.calculateFee(car, hours, new ProgressivePricing()));
console.log("Overnight car:", lot.calculateFee(car, hours, new OvernightPricing()));
