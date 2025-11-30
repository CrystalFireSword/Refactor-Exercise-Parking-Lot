import { VehicleType } from "./vehicles/vehicleType.js";
import type BillingStrategy from "./billingStrategies/billingStrategy.js";
import type ParkingLayout from "./parkingLayouts/parkingLayout.js";
import Bill from "./bill/bill.js";
import MallBillingStrategy from "./billingStrategies/mallBilling/mallBillingStrategy.js";
import MallParkingLayout from "./parkingLayouts/mallLayout.js";

export default class ParkingLotSystem {
    private parkingLayout: ParkingLayout;
    private billingStrategy: BillingStrategy;
    constructor(parkingLayout: ParkingLayout, billingStrategy: BillingStrategy) {
        this.billingStrategy = billingStrategy;
        this.parkingLayout = parkingLayout;
    }

    public setBillingStrategy(billingStrategy: any) {
        this.billingStrategy = billingStrategy;
    }
    public parkVehicle(vin: any, type: string) {
        const parkingTicket = this.parkingLayout.parkVehicle(vin, type);
        return parkingTicket;
    }
    public unparkVehicle(vin: any, type: VehicleType) {
        const { vehicle, unparkTime } = this.parkingLayout.unparkVehicle(vin, type);
        const bill: Bill = new Bill(vehicle, unparkTime, this.billingStrategy);
        return bill.generateBill()
    }
}

const mallPark = new ParkingLotSystem(new MallParkingLayout(), new MallBillingStrategy())
// console.log(mallPark.parkVehicle("Vehicle 1", "Motorcycle"))
// console.log(mallPark.parkVehicle("Vehicle 2", "Scooter"))
// console.log(mallPark.parkVehicle("Vehicle 3", "Car"))
// console.log(mallPark.parkVehicle("Vehicle 4", "Truck"))


const sleep = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

async function unpark() {
    await sleep(5000);
    // console.log(mallPark.unparkVehicle("Vehicle 1", VehicleType.MOTORCYCLE));
    // console.log(mallPark.unparkVehicle("Vehicle 2", VehicleType.SCOOTER))
    // console.log(mallPark.unparkVehicle("Vehicle 3", VehicleType.CAR))
    // console.log(mallPark.unparkVehicle("Vehicle 4", VehicleType.TRUCK))
}

unpark();
