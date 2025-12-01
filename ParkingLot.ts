import { VehicleType } from "./vehicles/vehicleType.js";
import type BillingStrategy from "./billingStrategies/billingStrategy.js";
import type ParkingLayout from "./parkingLayouts/parkingLayout.js";
import Bill from "./bill/bill.js";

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

