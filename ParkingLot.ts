import { VehicleType } from "./vehicles/vehicleType.js";
import type BillingStrategy from "./billingStrategies/billingStrategy.js";
import type LayoutStrategy from "./layoutStrategies/layoutStrategy.js";
import Bill from "./bill/bill.js";
import MallBillingStrategy from "./billingStrategies/mallBillingStrategy.js";
import MallLayoutStrategy from "./layoutStrategies/mallLayoutStrategy.js";

class ParkingLotSystem {
    private layoutStrategy: LayoutStrategy;
    private billingStrategy: BillingStrategy;
    constructor(layoutStrategy: LayoutStrategy, billingStrategy: BillingStrategy) {
        this.billingStrategy = billingStrategy;
        this.layoutStrategy = layoutStrategy;
    }
    public setLayoutStrategy(layoutStrategy: any) {
        this.layoutStrategy = layoutStrategy;
    }
    public setBillingStrategy(billingStrategy: any) {
        this.billingStrategy = billingStrategy;
    }
    public parkVehicle(vin: any, type: string) {
        const parkingTicket = this.layoutStrategy.parkVehicle(vin, type);
        return parkingTicket;
    }
    public unparkVehicle(vin: any, type: VehicleType) {
        const { vehicle, unparkTime } = this.layoutStrategy.unparkVehicle(vin, type);
        const bill: Bill = new Bill(vehicle, unparkTime, this.billingStrategy);
        return bill.generateBill()
    }
}

const mallPark = new ParkingLotSystem(new MallLayoutStrategy(), new MallBillingStrategy())
console.log(mallPark.parkVehicle("Vehicle 1", "Motorcycle"))
console.log(mallPark.parkVehicle("Vehicle 2", "Scooter"))
console.log(mallPark.parkVehicle("Vehicle 3", "Car"))
console.log(mallPark.parkVehicle("Vehicle 4", "Truck"))


const sleep = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

async function unpark() {
    await sleep(9000);
    console.log(mallPark.unparkVehicle("Vehicle 1", VehicleType.MOTORCYCLE));
    console.log(mallPark.unparkVehicle("Vehicle 2", VehicleType.SCOOTER))
    console.log(mallPark.unparkVehicle("Vehicle 3", VehicleType.CAR))
    console.log(mallPark.unparkVehicle("Vehicle 4", VehicleType.TRUCK))
}

unpark();
// TO DO;
/*
1. Add tests
2. Throw errors properly while writing tests, write error enums or obj 
3. Add different layouts and billing
4. Try to optimize parking loot logic
5. Remove the multiple parking tickets logic, may not even show up repetitively, waste of space and logic. And a vehicle can only be parked at a place for sometime, remaining parking tickets will just be dumped somewhere, and not used for any calculation yet.
6. Check and change billing logic to take the upper bound fee
7. Add ids for bill and pticket
8. Adjust parking lot logic
*/

/*
Current flow : Start here, set strategy, calculate internally
*/