/* 
    Elias Júnior — RGA: 202426610011
    Guilherme Machado — RGA: 202426610008
*/

enum VehicleType {
    CAR = "CAR",
    MOTORCYCLE = "MOTORCYCLE",
    TRUCK = "TRUCK"
}

abstract class Vehicle {
    constructor(
        public plate: string,
        public type: VehicleType
    ) {}

    abstract getBasePricePerHour(): number;
}

class Car extends Vehicle {
    private static basePrice = 10;

    constructor(plate: string) {
        super(plate, VehicleType.CAR);
    }

    static setBasePricePerHour(v: number) {
        Car.basePrice = v;
    }

    static getBasePricePerHourConfig(): number {
        return Car.basePrice;
    }

    getBasePricePerHour(): number {
        return Car.basePrice;
    }
}

class Motorcycle extends Vehicle {
    private static basePrice = 5;

    constructor(plate: string) {
        super(plate, VehicleType.MOTORCYCLE);
    }

    static setBasePricePerHour(v: number) {
        Motorcycle.basePrice = v;
    }

    static getBasePricePerHourConfig(): number {
        return Motorcycle.basePrice;
    }

    getBasePricePerHour(): number {
        return Motorcycle.basePrice;
    }
}

class Truck extends Vehicle {
    private static basePrice = 20;

    constructor(plate: string) {
        super(plate, VehicleType.TRUCK);
    }

    static setBasePricePerHour(v: number) {
        Truck.basePrice = v;
    }

    static getBasePricePerHourConfig(): number {
        return Truck.basePrice;
    }

    getBasePricePerHour(): number {
        return Truck.basePrice;
    }
}

interface PricingStrategy {
    calculate(vehicle: Vehicle, hours: number): number;
}

class FlatRatePricing implements PricingStrategy {
    calculate(vehicle: Vehicle, hours: number): number {
        return hours * vehicle.getBasePricePerHour();
    }
}

class ProgressivePricing implements PricingStrategy {

    private normalHours = 3;
    private multiplier = 1.5;

    calculate(vehicle: Vehicle, hours: number): number {
        const base = vehicle.getBasePricePerHour();

        if (hours <= this.normalHours) {
            return hours * base;
        }

        const normalPart = this.normalHours * base;
        const extraPart = (hours - this.normalHours) * base * this.multiplier;

        return normalPart + extraPart;
    }
}

class OvernightPricing implements PricingStrategy {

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

class ParkingSpot {
    public vehicle: Vehicle | null = null;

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

class ParkingLot {
    private spots: ParkingSpot[] = [];

    addSpot(spot: ParkingSpot): void {
        this.spots.push(spot);
    }

    findFreeSpotFor(vehicle: Vehicle): ParkingSpot | undefined {
        return this.spots.find(s => s.isFree() && s.allowedType === vehicle.type);
    }

    park(vehicle: Vehicle): ParkingSpot | undefined {
        const freeSpot = this.findFreeSpotFor(vehicle);
        if (freeSpot) freeSpot.park(vehicle);
        return freeSpot;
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

Car.setBasePricePerHour(12);
Motorcycle.setBasePricePerHour(6);
Truck.setBasePricePerHour(25);

const car = new Car("ABC-1234");
const moto = new Motorcycle("XYZ-9090");
const truck = new Truck("TRK-0001");

const lot = new ParkingLot();

lot.addSpot(new ParkingSpot("1", VehicleType.CAR));
lot.addSpot(new ParkingSpot("2", VehicleType.CAR));
lot.addSpot(new ParkingSpot("3", VehicleType.MOTORCYCLE));
lot.addSpot(new ParkingSpot("4", VehicleType.TRUCK));

lot.park(car);
lot.park(moto);
lot.park(truck);

const hours = 5;

console.log("Flat Rate:", lot.calculateFee(car, hours, new FlatRatePricing()));
console.log("Progressive:", lot.calculateFee(car, hours, new ProgressivePricing()));
console.log("Overnight:", lot.calculateFee(car, hours, new OvernightPricing()));
